// Porta de entrada do navegador para o login (GoTrue), os dados (PostgREST) e as fotos (Storage),
// no mesmo contrato do Supabase. Ver docs/projetos/banco-shard.md e index.js.
import { createHmac, timingSafeEqual } from "node:crypto";
import pg from "pg";

const REST = () => process.env.WINE_REST ?? "";
const AUTH = () => process.env.WINE_AUTH ?? "";
const SEGREDO = () => process.env.WINE_JWT_SECRET ?? "";

/** IP de quem pediu: o último que o proxy da Shard pôs no X-Forwarded-For (o primeiro o navegador pode inventar). */
function ipReal(req: Request) {
  const xff = (req.headers.get("x-forwarded-for") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  return xff.at(-1) ?? req.headers.get("x-real-ip") ?? "";
}

async function repassar(req: Request, base: string, caminho: string) {
  const url = new URL(req.url);
  const h = new Headers(req.headers);
  for (const k of ["host", "accept-profile", "content-profile", "connection", "content-length", "x-forwarded-host"]) h.delete(k);
  h.set("x-forwarded-for", ipReal(req));
  const temCorpo = !["GET", "HEAD"].includes(req.method);
  const r = await fetch(base + caminho + url.search, {
    method: req.method,
    headers: h,
    body: temCorpo ? req.body : undefined,
    // @ts-expect-error duplex é exigido pelo fetch do Node para corpo em fluxo
    duplex: temCorpo ? "half" : undefined,
    redirect: "manual",
  });
  const out = new Headers(r.headers);
  out.delete("content-encoding"); // o fetch do Node já descomprimiu
  out.delete("content-length");
  out.delete("transfer-encoding");
  return new Response(r.body, { status: r.status, headers: out });
}

const naoAchado = () => new Response(JSON.stringify({ code: 404, msg: "Not found" }), { status: 404, headers: { "content-type": "application/json" } });

// só o que o app chama; cadastro direto, link mágico, convite e as rotas de admin ficam de fora
// (conta nova: cadastro do app pela server function, que usa o portão interno, ou Google)
function authPermitida(metodo: string, caminho: string, grant: string | null) {
  if (caminho === "/token") return metodo === "POST" && ["password", "refresh_token", "id_token"].includes(grant ?? "");
  if (caminho === "/user") return metodo === "GET" || metodo === "PUT";
  if (caminho === "/logout") return metodo === "POST";
  if (caminho === "/health" || caminho === "/settings") return metodo === "GET";
  if (caminho === "/factors") return metodo === "POST";
  if (/^\/factors\/[0-9a-f-]{36}$/.test(caminho)) return metodo === "DELETE";
  if (/^\/factors\/[0-9a-f-]{36}\/(challenge|verify)$/.test(caminho)) return metodo === "POST";
  return false;
}

// ---------------------------------------------------------------- Storage (só o bucket avatars, privado)
let pool: pg.Pool | undefined;
function banco() {
  if (!pool) {
    const end = new URL(process.env.DATABASE_URL ?? "");
    end.searchParams.delete("ssl");
    end.searchParams.delete("sslmode");
    pool = new pg.Pool({
      connectionString: end.toString(),
      ssl: process.env.DATABASE_SSL === "false" ? false : { rejectUnauthorized: false },
      max: 2,
      idleTimeoutMillis: 30_000,
      statement_timeout: 30_000,
      application_name: "wine-storage",
    });
    pool.on("error", (e) => console.error("[storage] conexão perdida", e.message));
  }
  return pool;
}

type Claims = { sub?: string; role?: string; [k: string]: unknown };

function conferirJwt(token: string): Claims | null {
  const [h, p, s] = token.split(".");
  if (!h || !p || !s) return null;
  const esperado = createHmac("sha256", SEGREDO()).update(`${h}.${p}`).digest();
  const veio = Buffer.from(s, "base64url");
  if (veio.length !== esperado.length || !timingSafeEqual(veio, esperado)) return null;
  try {
    if (JSON.parse(Buffer.from(h, "base64url").toString()).alg !== "HS256") return null;
    const c = JSON.parse(Buffer.from(p, "base64url").toString()) as Claims & { exp?: number };
    if (typeof c.exp === "number" && c.exp * 1000 < Date.now()) return null;
    return c;
  } catch {
    return null;
  }
}

function claimsDe(req: Request): Claims | null {
  const a = req.headers.get("authorization") ?? "";
  if (!a.startsWith("Bearer ")) return { role: "wine_anon" };
  return conferirJwt(a.slice(7));
}

const PAPEIS = new Set(["wine_anon", "wine_autenticado", "wine_servico"]);

/** Roda como o papel do token, com as claims na transação: as policies de wine_storage.objects decidem. */
async function comoUsuario<T>(claims: Claims, fn: (c: pg.PoolClient) => Promise<T>) {
  const papel = String(claims.role ?? "");
  if (!PAPEIS.has(papel)) throw Object.assign(new Error("papel inválido"), { status: 403 });
  const c = await banco().connect();
  try {
    await c.query("BEGIN");
    await c.query("SELECT set_config('request.jwt.claims', $1, true), set_config('request.jwt.claim.sub', $2, true)", [JSON.stringify(claims), String(claims.sub ?? "")]);
    await c.query(`SET LOCAL ROLE ${papel}`); // papel vem de lista fixa
    const r = await fn(c);
    await c.query("COMMIT");
    return r;
  } catch (e) {
    await c.query("ROLLBACK").catch(() => {});
    throw e;
  } finally {
    c.release();
  }
}

const json = (status: number, corpo: unknown) =>
  new Response(JSON.stringify(corpo), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const erroStorage = (status: number, message: string) => json(status, { statusCode: String(status), error: message, message });

const assinatura = (caminho: string, exp: number) => createHmac("sha256", SEGREDO()).update(`arquivo:${caminho}:${exp}`).digest("base64url");

function caminhoValido(bucket: string, nome: string) {
  return bucket === "avatars" && nome.length > 0 && nome.length <= 300 && !nome.includes("..") && !nome.startsWith("/");
}

async function storage(req: Request, caminho: string) {
  const url = new URL(req.url);
  // GET /object/sign/<bucket>/<nome>?token=... (link assinado: a permissão foi conferida ao assinar)
  let m = caminho.match(/^\/object\/sign\/([a-z0-9_-]+)\/(.+)$/);
  if (m && req.method === "GET") {
    const [, bucket, nome] = [m[0], m[1], decodeURIComponent(m[2])];
    const [expTxt, sig] = (url.searchParams.get("token") ?? "").split(".");
    const exp = Number(expTxt);
    const esperado = assinatura(`${bucket}/${nome}`, exp);
    if (!sig || !Number.isFinite(exp) || exp * 1000 < Date.now() || sig.length !== esperado.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(esperado)))
      return erroStorage(400, "Link vencido ou inválido");
    const r = await banco().query("SELECT mime_type, dados FROM wine_storage.objects WHERE bucket_id = $1 AND name = $2", [bucket, nome]);
    if (!r.rowCount) return erroStorage(404, "Arquivo não encontrado");
    return new Response(r.rows[0].dados, { headers: { "content-type": r.rows[0].mime_type ?? "application/octet-stream", "cache-control": "private, max-age=3600", "x-content-type-options": "nosniff" } });
  }
  // POST /object/sign/<bucket>/<nome> {expiresIn}
  if (m && req.method === "POST") {
    const [bucket, nome] = [m[1], decodeURIComponent(m[2])];
    const claims = claimsDe(req);
    if (!claims) return erroStorage(401, "Sessão inválida");
    if (!caminhoValido(bucket, nome)) return erroStorage(400, "Caminho inválido");
    const { expiresIn } = (await req.json().catch(() => ({}))) as { expiresIn?: number };
    const validade = Math.min(Math.max(Number(expiresIn) || 3600, 60), 7 * 86400);
    const existe = await comoUsuario(claims, (c) => c.query("SELECT 1 FROM wine_storage.objects WHERE bucket_id = $1 AND name = $2", [bucket, nome]));
    if (!existe.rowCount) return erroStorage(404, "Arquivo não encontrado");
    const exp = Math.floor(Date.now() / 1000) + validade;
    const token = `${exp}.${assinatura(`${bucket}/${nome}`, exp)}`;
    return json(200, { signedURL: `/object/sign/${bucket}/${nome.split("/").map(encodeURIComponent).join("/")}?token=${token}` });
  }
  // POST/PUT /object/<bucket>/<nome> (upload; POST com x-upsert: true troca o que existir)
  m = caminho.match(/^\/object\/([a-z0-9_-]+)\/(.+)$/);
  if (m && (req.method === "POST" || req.method === "PUT")) {
    const [bucket, nome] = [m[1], decodeURIComponent(m[2])];
    const claims = claimsDe(req);
    if (!claims || claims.role === "wine_anon") return erroStorage(401, "Entre para enviar arquivos");
    if (!caminhoValido(bucket, nome)) return erroStorage(400, "Caminho inválido");
    const tamanhoDeclarado = Number(req.headers.get("content-length") ?? 0);
    const b = await banco().query("SELECT file_size_limit, allowed_mime_types FROM wine_storage.buckets WHERE id = $1", [bucket]);
    if (!b.rowCount) return erroStorage(404, "Bucket não encontrado");
    const limite = Number(b.rows[0].file_size_limit ?? 5 * 1024 * 1024);
    if (tamanhoDeclarado > limite + 64 * 1024) return erroStorage(413, "Arquivo grande demais");
    let arquivo: Blob | null = null;
    if ((req.headers.get("content-type") ?? "").startsWith("multipart/form-data")) {
      const fd = await req.formData();
      for (const [, v] of fd) if (typeof v !== "string") { arquivo = v; break; }
    } else {
      arquivo = new Blob([await req.arrayBuffer()], { type: req.headers.get("content-type") ?? "" });
    }
    if (!arquivo) return erroStorage(400, "Arquivo ausente");
    if (arquivo.size > limite) return erroStorage(413, "Arquivo grande demais");
    const tipos: string[] | null = b.rows[0].allowed_mime_types;
    const tipo = arquivo.type || "application/octet-stream";
    if (tipos?.length && !tipos.includes(tipo)) return erroStorage(415, "Tipo de arquivo não permitido");
    const dados = Buffer.from(await arquivo.arrayBuffer());
    const upsert = req.method === "PUT" || req.headers.get("x-upsert") === "true";
    try {
      const r = await comoUsuario(claims, (c) =>
        c.query(
          `INSERT INTO wine_storage.objects (bucket_id, name, owner, owner_id, mime_type, tamanho, dados)
           VALUES ($1, $2, $3, $7, $4, $5, $6)
           ON CONFLICT (bucket_id, name) DO ${upsert ? "UPDATE SET mime_type = excluded.mime_type, tamanho = excluded.tamanho, dados = excluded.dados, updated_at = now()" : "NOTHING"}
           RETURNING id`,
          [bucket, nome, claims.sub ?? null, tipo, dados.length, dados, claims.sub ?? null],
        ),
      );
      if (!r.rowCount) return erroStorage(409, "O arquivo já existe");
      return json(200, { Key: `${bucket}/${nome}`, Id: r.rows[0].id });
    } catch (e) {
      const code = (e as { code?: string }).code;
      if (code === "42501") return erroStorage(403, "Sem permissão para enviar este arquivo");
      throw e;
    }
  }
  return erroStorage(404, "Not found");
}

/** Devolve a resposta se o caminho é de /rest/v1, /auth/v1 ou /storage/v1; senão null. */
export async function gateway(req: Request): Promise<Response | null> {
  const { pathname, searchParams } = new URL(req.url);
  if (pathname.startsWith("/rest/v1")) {
    if (!REST()) return naoAchado();
    return repassar(req, REST(), pathname.slice(8) || "/");
  }
  if (pathname.startsWith("/auth/v1")) {
    const caminho = pathname.slice(8) || "/";
    if (!AUTH() || !authPermitida(req.method, caminho, searchParams.get("grant_type"))) return naoAchado();
    return repassar(req, AUTH(), caminho);
  }
  if (pathname.startsWith("/storage/v1")) {
    try {
      return await storage(req, pathname.slice(11));
    } catch (e) {
      console.error("[storage]", (e as Error).message);
      const s = (e as { status?: number }).status;
      return erroStorage(s ?? 500, s ? "Sem permissão" : "Erro ao acessar o arquivo");
    }
  }
  return null;
}
