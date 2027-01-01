// Arquivo que a Shard Cloud executa (node index.js).
// O app já vem montado em .output/ (npm run build antes do commit). Aqui:
//   1. login (GoTrue oficial) e dados (PostgREST oficial) sobem como processos filhos, só em 127.0.0.1;
//   2. migrações db/*.sql e o Admin Master;
//   3. as variáveis SUPABASE_* apontam para eles (nunca para o Supabase de verdade) e o Nitro sobe.
// Ver docs/projetos/banco-shard.md.
import { spawn } from "node:child_process";
import { accessSync, constants, copyFileSync, chmodSync, existsSync, mkdirSync, readFileSync, renameSync } from "node:fs";
import http from "node:http";
import { assinar, segredoJwt } from "./server/jwt.mjs";
import { garantirMaster, migrar } from "./server/banco.mjs";

process.env.HOST ??= "0.0.0.0";
process.env.PORT ??= "80";
const versao = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf-8")).version;
const montada = readFileSync(new URL("./.output/versao.txt", import.meta.url), "utf-8").trim();
if (montada !== versao) console.warn(`[start] .output é da v${montada}, package.json diz v${versao}: rode npm run build`);

const env = (k) => String(process.env[k] ?? "").trim();
const faltam = ["DATABASE_URL", "POSTGREST_DB_URL", "APP_SECRET", "APP_URL"].filter((k) => !env(k));
if (faltam.length) { console.error(`[start] faltam variáveis: ${faltam.join(", ")}`); process.exit(1); }
if (env("APP_SECRET").length < 32) { console.error("[start] APP_SECRET precisa de 32+ caracteres"); process.exit(1); }

const APP_URL = env("APP_URL").replace(/\/+$/, "");
const JWT = segredoJwt(env("APP_SECRET"));
const PORTA_AUTH = 9999, PORTA_REST = 3001, PORTA_INTERNA = 54321;
const agora = () => Math.floor(Date.now() / 1000);
// chave de serviço só na memória: renovada a cada subida, nunca vai para o navegador nem para o painel
const CHAVE_SERVICO = assinar({ role: "wine_servico", iss: "wine", aud: "authenticated", iat: agora(), exp: agora() + 400 * 86400 }, JWT);

// Binários oficiais: saem de bin/ e rodam de run/ (fora do Git, mesmo disco). A Shard publica gravando por cima
// do app ligado e não consegue trocar um executável em uso; com bin/ livre, a publicação entra inteira.
// Mover, não copiar: a cópia dobrava ~60 MB de cache de arquivo na memória do container.
// Sem bin/ (reinício sem publicação), vale o que já está em run/. No clone (.git) nada é movido.
const BIN = (() => {
  const nomes = ["gotrue", "postgrest"];
  const [bin, run, git] = ["./bin", "./run", "./.git"].map((p) => new URL(p, import.meta.url).pathname);
  const daqui = existsSync(git) ? bin : run;
  try {
    if (daqui === run) {
      mkdirSync(run, { recursive: true });
      for (const b of nomes) if (existsSync(`${bin}/${b}`)) renameSync(`${bin}/${b}`, `${run}/${b}`);
    }
    for (const b of nomes) accessSync(`${daqui}/${b}`, constants.X_OK);
    return daqui;
  } catch (e) { console.warn(`[start] programas copiados para /tmp: ${e.message}`); }
  // reserva: pasta sem escrita ou arquivo sem permissão de executar
  const tmp = "/tmp/wine-bin";
  mkdirSync(tmp, { recursive: true });
  for (const b of nomes) {
    copyFileSync(existsSync(`${bin}/${b}`) ? `${bin}/${b}` : `${run}/${b}`, `${tmp}/${b}.novo`);
    chmodSync(`${tmp}/${b}.novo`, 0o755);
    renameSync(`${tmp}/${b}.novo`, `${tmp}/${b}`); // troca mesmo com um binário antigo ainda em uso
  }
  return tmp;
})();

const pgUrl = (u) => { const e = new URL(u); e.searchParams.delete("ssl"); if (process.env.DATABASE_SSL !== "false") e.searchParams.set("sslmode", "require"); else e.searchParams.set("sslmode", "disable"); return e.toString(); };

const filhos = [];
function subir(nome, args, envFilho) {
  const p = spawn(`${BIN}/${nome}`, args, { env: { PATH: process.env.PATH, ...envFilho }, stdio: ["ignore", "inherit", "inherit"] });
  // sem meio app no ar: se um filho cair, o app encerra e a Shard reinicia tudo
  p.on("exit", (code, sinal) => { if (!encerrando) { console.error(`[start] ${nome} saiu (${code ?? sinal}); encerrando o app`); process.exit(1); } });
  filhos.push(p);
  return p;
}
let encerrando = false;
process.on("exit", () => { for (const f of filhos) f.kill("SIGTERM"); }); // erro na subida não deixa filho órfão
// Atualização: o Nitro para de aceitar e termina os pedidos em andamento; só depois o banco interno fecha.
for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => {
  if (encerrando) return;
  encerrando = true;
  setTimeout(() => { for (const f of filhos) f.kill("SIGTERM"); }, 8000).unref();
  setTimeout(() => process.exit(0), 10000).unref();
});

async function esperar(url, nome, ms = 60_000) {
  const fim = Date.now() + ms;
  for (let pausa = 200; Date.now() < fim; pausa = Math.min(pausa * 2, 3000)) {
    try { if ((await fetch(url)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, pausa));
  }
  throw new Error(`${nome} não respondeu em ${ms / 1000} s`);
}
const tentar = async (nome, fn) => {
  for (let i = 1, pausa = 2000; ; i++, pausa = Math.min(pausa * 2, 30_000)) {
    try { return await fn(); } catch (e) {
      if (i >= 6) throw e;
      console.error(`[start] ${nome} falhou (${e.message}); tentando de novo em ${pausa / 1000} s`);
      await new Promise((r) => setTimeout(r, pausa));
    }
  }
};

// 1. GoTrue: migra o schema wine_auth e sobe
const envAuth = {
  GOTRUE_API_HOST: "127.0.0.1", PORT: String(PORTA_AUTH),
  API_EXTERNAL_URL: `${APP_URL}/auth/v1`, GOTRUE_SITE_URL: APP_URL, GOTRUE_URI_ALLOW_LIST: APP_URL,
  GOTRUE_DB_DRIVER: "postgres", DATABASE_URL: pgUrl(env("DATABASE_URL")), GOTRUE_DB_NAMESPACE: "wine_auth", DB_NAMESPACE: "wine_auth",
  GOTRUE_DB_MIGRATIONS_PATH: new URL("./bin/gotrue-migrations", import.meta.url).pathname, GOTRUE_DB_MAX_POOL_SIZE: "3",
  GOTRUE_JWT_SECRET: JWT, GOTRUE_JWT_EXP: "3600", GOTRUE_JWT_AUD: "authenticated",
  GOTRUE_JWT_DEFAULT_GROUP_NAME: "wine_autenticado", GOTRUE_JWT_ADMIN_ROLES: "wine_servico",
  GOTRUE_DISABLE_SIGNUP: "false", GOTRUE_MAILER_AUTOCONFIRM: "true", GOTRUE_EXTERNAL_EMAIL_ENABLED: "true", GOTRUE_EXTERNAL_PHONE_ENABLED: "false",
  GOTRUE_PASSWORD_MIN_LENGTH: "6",
  GOTRUE_MFA_TOTP_ENROLL_ENABLED: "true", GOTRUE_MFA_TOTP_VERIFY_ENABLED: "true", GOTRUE_MFA_MAX_ENROLLED_FACTORS: "10",
  GOTRUE_SECURITY_REFRESH_TOKEN_ROTATION_ENABLED: "true", GOTRUE_SECURITY_REFRESH_TOKEN_REUSE_INTERVAL: "10",
  GOTRUE_RATE_LIMIT_HEADER: "X-Forwarded-For",
  GOTRUE_LOG_LEVEL: "warn",
  // a Shard mostra 80 núcleos do servidor: sem limite, Go e Haskell abrem uma fila (e memória) por núcleo
  GOMAXPROCS: "2", GOMEMLIMIT: "40MiB",
  ...(env("GOOGLE_CLIENT_ID") ? {
    GOTRUE_EXTERNAL_GOOGLE_ENABLED: "true", GOTRUE_EXTERNAL_GOOGLE_CLIENT_ID: env("GOOGLE_CLIENT_ID"),
    GOTRUE_EXTERNAL_GOOGLE_SECRET: "so-id-token", GOTRUE_EXTERNAL_GOOGLE_REDIRECT_URI: `${APP_URL}/auth/v1/callback`,
  } : {}),
};
await tentar("migração do login", () => new Promise((ok, falha) => {
  const p = spawn(`${BIN}/gotrue`, ["migrate"], { env: { PATH: process.env.PATH, ...envAuth }, stdio: ["ignore", "ignore", "inherit"] });
  p.on("exit", (code) => (code === 0 ? ok() : falha(new Error(`gotrue migrate saiu com ${code}`))));
}));
subir("gotrue", ["serve"], envAuth);
await esperar(`http://127.0.0.1:${PORTA_AUTH}/health`, "GoTrue");

// 2. migrações do app e Admin Master
const novos = await tentar("migrações", () => migrar(env("DATABASE_URL")));
console.log(`[banco] ${novos} migração(ões) nova(s)`);
console.log(`[banco] Admin Master: ${await garantirMaster(env("DATABASE_URL"), { authUrl: `http://127.0.0.1:${PORTA_AUTH}`, chaveServico: CHAVE_SERVICO, senha: env("MASTER_SENHA") })}`);

// 3. PostgREST
subir("postgrest", ["+RTS", "-N2", "-A1m", "-RTS"], { // 2 núcleos, berçário de 1 MB: de ~52 MB para ~6 MB
  PGRST_DB_URI: pgUrl(env("POSTGREST_DB_URL")), PGRST_DB_SCHEMAS: "wine", PGRST_DB_ANON_ROLE: "wine_anon", PGRST_DB_EXTRA_SEARCH_PATH: "wine",
  PGRST_DB_POOL: "4", PGRST_DB_MAX_ROWS: "1000", PGRST_DB_PREPARED_STATEMENTS: "false", PGRST_DB_CHANNEL_ENABLED: "false",
  PGRST_SERVER_HOST: "127.0.0.1", PGRST_SERVER_PORT: String(PORTA_REST), PGRST_JWT_SECRET: JWT, PGRST_LOG_LEVEL: "warn", PGRST_ADMIN_SERVER_PORT: String(PORTA_REST + 1),
});
await esperar(`http://127.0.0.1:${PORTA_REST}/`, "PostgREST");

// 4. portão interno (só 127.0.0.1) para as server functions: mesmo contrato do Supabase, com as rotas de admin
http.createServer((req, res) => {
  const [pre, porta] = req.url.startsWith("/rest/v1") ? ["/rest/v1", PORTA_REST] : req.url.startsWith("/auth/v1") ? ["/auth/v1", PORTA_AUTH] : [];
  if (!porta) { res.writeHead(404); return res.end(); }
  const h = { ...req.headers };
  delete h["accept-profile"]; delete h["content-profile"]; delete h.host;
  const p = http.request({ host: "127.0.0.1", port: porta, path: req.url.slice(pre.length) || "/", method: req.method, headers: h }, (r) => { res.writeHead(r.statusCode, r.headers); r.pipe(res); });
  p.on("error", () => { if (!res.headersSent) res.writeHead(502); res.end(); });
  req.pipe(p);
}).listen(PORTA_INTERNA, "127.0.0.1");

// as server functions e o Nitro falam só com o próprio app (as SUPABASE_* antigas do painel deixam de valer)
process.env.SUPABASE_URL = `http://127.0.0.1:${PORTA_INTERNA}`;
process.env.SUPABASE_PUBLISHABLE_KEY = "sb_publishable_wine";
process.env.SUPABASE_SERVICE_ROLE_KEY = CHAVE_SERVICO;
process.env.WINE_JWT_SECRET = JWT;
process.env.WINE_REST = `http://127.0.0.1:${PORTA_REST}`;
process.env.WINE_AUTH = `http://127.0.0.1:${PORTA_AUTH}`;
process.env.WINE_PRONTO = `http://127.0.0.1:${PORTA_REST + 1}/ready`; // 200 só com o banco respondendo
for (const k of ["VITE_SUPABASE_URL", "VITE_SUPABASE_PUBLISHABLE_KEY", "VITE_SUPABASE_PROJECT_ID"]) delete process.env[k];

console.log(`[start] v${montada} na porta ${process.env.PORT}`);
await import("./.output/server/index.mjs");
