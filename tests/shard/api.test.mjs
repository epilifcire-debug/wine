// Testes do Wine no Postgres da Shard pela porta do app (mesmo caminho do navegador).
// Rodar com o app no ar num banco local: bash tests/shard/rodar.sh
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { assinar, segredoJwt } from "../../server/jwt.mjs";

const APP = process.env.APP_URL ?? "http://127.0.0.1:8088";
const INTERNO = "http://127.0.0.1:54321"; // portão das server functions (só existe dentro do container)
const JWT = segredoJwt(process.env.APP_SECRET);
const agora = () => Math.floor(Date.now() / 1000);
const servico = assinar({ role: "wine_servico", aud: "authenticated", iat: agora(), exp: agora() + 600 }, JWT);
const semBearer = (k) => (input, init) => { const h = new Headers(init?.headers); if (h.get("Authorization") === `Bearer ${k}`) h.delete("Authorization"); h.set("apikey", k); return fetch(input, { ...init, headers: h }); };
const navegador = () => createClient(APP, "sb_publishable_wine", { global: { fetch: semBearer("sb_publishable_wine") }, auth: { persistSession: false, autoRefreshToken: false } });
const admin = createClient(INTERNO, servico, { auth: { persistSession: false, autoRefreshToken: false } });

// TOTP (RFC 6238) para o teste das duas etapas
const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
function totp(secret) {
  let bits = ""; for (const ch of secret.replace(/=+$/, "")) bits += B32.indexOf(ch).toString(2).padStart(5, "0");
  const chave = Buffer.from(bits.match(/.{8}/g).map((b) => parseInt(b, 2)));
  const c = Buffer.alloc(8); c.writeBigUInt64BE(BigInt(Math.floor(Date.now() / 30000)));
  const h = createHmac("sha1", chave).update(c).digest();
  return String((h.readUInt32BE(h[19] & 15) & 0x7fffffff) % 1e6).padStart(6, "0");
}

// Chama uma server function como o navegador faz (id lido do build em .output).
import { readFileSync, readdirSync } from "node:fs";
import { toJSON } from "seroval";
function idFn(nome) {
  const dir = new URL("../../.output/server/_ssr/", import.meta.url);
  for (const f of readdirSync(dir)) {
    const m = readFileSync(new URL(f, dir), "utf8").match(new RegExp(`id: "([a-f0-9]{64})",\\s*name: "${nome}"`));
    if (m) return m[1];
  }
  throw new Error(`server function ${nome} não achada no build`);
}
async function chamarFn(nome, token, data) {
  const r = await fetch(`${APP}/_serverFn/${idFn(nome)}`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-tsr-serverFn": "true", authorization: `Bearer ${token}`, origin: APP },
    body: JSON.stringify(toJSON({ data, context: {} })),
  });
  return { status: r.status, texto: await r.text() };
}

const sufixo = Date.now().toString(36);
let aluno, aluno2;

test("visitante vê a vitrine de planos e não grava", async () => {
  const c = navegador();
  const r = await c.from("planos").select("id, nome");
  assert.equal(r.error, null);
  const w = await c.from("planos").insert({ nome: "x" });
  assert.ok(w.error, "visitante gravou plano");
});

test("rotas perigosas do login ficam fechadas para o navegador", async () => {
  for (const [m, p] of [["POST", "/auth/v1/signup"], ["GET", "/auth/v1/admin/users"], ["POST", "/auth/v1/otp"], ["POST", "/auth/v1/recover"], ["POST", "/auth/v1/token?grant_type=pkce"]]) {
    const r = await fetch(APP + p, { method: m, headers: { "content-type": "application/json" }, body: m === "POST" ? "{}" : undefined });
    assert.equal(r.status, 404, `${m} ${p} deveria dar 404, deu ${r.status}`);
  }
});

test("cadastro cria aluno com ficha e papel (gatilho)", async () => {
  for (const [n, u] of [["Aluno Um", `a1${sufixo}`], ["Aluno Dois", `a2${sufixo}`]]) {
    const r = await admin.auth.admin.createUser({ email: `${u}@teste.wbc`, password: "senha-123", email_confirm: true, user_metadata: { nome: n, username: u, telefone: "(79) 99999-0000" } });
    assert.equal(r.error, null, r.error?.message);
    if (!aluno) aluno = r.data.user; else aluno2 = r.data.user;
  }
  const papel = await admin.from("user_roles").select("role").eq("user_id", aluno.id).single();
  assert.equal(papel.data.role, "aluno");
});

test("aluno entra e vê só o que é dele", async () => {
  const c = navegador();
  const s = await c.auth.signInWithPassword({ email: aluno.email, password: "senha-123" });
  assert.equal(s.error, null, s.error?.message);
  const fichas = await c.from("alunos").select("id, user_id");
  assert.equal(fichas.error, null);
  assert.deepEqual(fichas.data.map((f) => f.user_id), [aluno.id]);
  const papeis = await c.from("user_roles").select("user_id");
  assert.equal(papeis.data.length, 1);
  assert.equal((await c.rpc("ensure_current_student")).error, null);
  const p = await c.from("planos").insert({ nome: "plano do aluno" });
  assert.equal(p.error?.code, "42501");
  const errado = await navegador().auth.signInWithPassword({ email: aluno.email, password: "errada-1" });
  assert.ok(errado.error);
});

test("foto: aluno envia na própria pasta, outro aluno não lê", async () => {
  const c = navegador();
  await c.auth.signInWithPassword({ email: aluno.email, password: "senha-123" });
  const png = new Blob([Buffer.from("89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d4944415478da63f8ffff3f0005fe02fea7d6a5950000000049454e44ae426082", "hex")], { type: "image/png" });
  const caminho = `${aluno.id}/avatar-teste.png`;
  const up = await c.storage.from("avatars").upload(caminho, png, { upsert: true, contentType: "image/png" });
  assert.equal(up.error, null, up.error?.message);
  const link = await c.storage.from("avatars").createSignedUrl(caminho, 3600);
  assert.equal(link.error, null, link.error?.message);
  const baixa = await fetch(link.data.signedUrl);
  assert.equal(baixa.status, 200);
  assert.equal(baixa.headers.get("content-type"), "image/png");
  const vencido = await fetch(link.data.signedUrl.replace(/token=\d+/, "token=1"));
  assert.notEqual(vencido.status, 200);
  const c2 = navegador();
  await c2.auth.signInWithPassword({ email: aluno2.email, password: "senha-123" });
  const outro = await c2.storage.from("avatars").createSignedUrl(caminho, 3600);
  assert.ok(outro.error, "outro aluno assinou a foto alheia");
  const invade = await c2.storage.from("avatars").upload(caminho, png, { upsert: true, contentType: "image/png" });
  assert.ok(invade.error, "outro aluno trocou a foto alheia");
});

test("Admin Master: sem o autenticador não vê os alunos; com o código vê; senha sozinha não apaga o autenticador", async () => {
  const c = navegador();
  const s = await c.auth.signInWithPassword({ email: "epilif.cire@gmail.com", password: process.env.MASTER_SENHA });
  assert.equal(s.error, null, s.error?.message);
  assert.equal(s.data.user.app_metadata.trocar_senha, true);
  const antes = await c.from("alunos").select("id");
  assert.ok(antes.data.length <= 1, "Master viu alunos sem o código");
  const fatores = await c.auth.mfa.listFactors();
  for (const f of fatores.data?.all ?? []) if (f.status === "unverified") await c.auth.mfa.unenroll({ factorId: f.id });
  let fatorId = fatores.data?.totp?.[0]?.id;
  if (!fatorId) {
    const e = await c.auth.mfa.enroll({ factorType: "totp", friendlyName: "Teste" });
    assert.equal(e.error, null, e.error?.message);
    assert.match(e.data.totp.qr_code, /^data:image\/svg/);
    process.env.TOTP_SECRET = e.data.totp.secret;
    fatorId = e.data.id;
  }
  const v = await c.auth.mfa.challengeAndVerify({ factorId: fatorId, code: totp(process.env.TOTP_SECRET) });
  assert.equal(v.error, null, v.error?.message);
  const depois = await c.from("alunos").select("id");
  assert.ok(depois.data.length >= 2, `Master com código viu ${depois.data.length} alunos`);
  const so = navegador();
  await so.auth.signInWithPassword({ email: "epilif.cire@gmail.com", password: process.env.MASTER_SENHA });
  const apaga = await so.auth.mfa.unenroll({ factorId: fatorId });
  assert.ok(apaga.error, "sessão só com senha apagou o autenticador");
  const r = await c.auth.refreshSession();
  assert.equal(JSON.parse(Buffer.from(r.data.session.access_token.split(".")[1], "base64url")).aal, "aal2");
  // Tela Usuários: o Master troca o perfil de um aluno (server function, mesmo caminho do navegador).
  const perfil = await chamarFn("definirPerfil", r.data.session.access_token, { userId: aluno2.id, perfil: "professor" });
  assert.equal(perfil.status, 200, perfil.texto);
  const papel = await admin.from("user_roles").select("role").eq("user_id", aluno2.id);
  assert.deepEqual(papel.data.map((x) => x.role), ["professor"]);
  const volta = await chamarFn("definirPerfil", r.data.session.access_token, { userId: aluno2.id, perfil: "aluno" });
  assert.equal(volta.status, 200, volta.texto);
  // Painel: indicadores contados no banco
  const ind = await c.rpc("indicadores_aulas", { desde: "2020-01-01" });
  assert.equal(ind.error, null, ind.error?.message);
  assert.ok(Array.isArray(ind.data));
});

test("saúde: /health confere o banco e o login", async () => {
  const r = await fetch(`${APP}/health`);
  assert.equal(r.status, 200);
  const j = await r.json();
  assert.equal(j.banco, true);
  assert.equal(j.login, true);
});

test("rotas do bot respondem com o token", async () => {
  const sem = await fetch(`${APP}/api/public/whatsapp/health`);
  assert.notEqual(sem.status, 200);
  const com = await fetch(`${APP}/api/public/whatsapp/health`, { headers: { "x-bot-token": process.env.WHATSAPP_BOT_TOKEN } });
  assert.equal(com.status, 200);
  const hoje = new Date().toISOString().slice(0, 10);
  const res = await fetch(`${APP}/api/public/whatsapp/reservas?from=${hoje}&to=${hoje}`, { headers: { "x-bot-token": process.env.WHATSAPP_BOT_TOKEN } });
  assert.equal(res.status, 200, await res.clone().text());
  for (const rota of ["avisos", "oportunidades", "codigos-senha"]) {
    const r = await fetch(`${APP}/api/public/whatsapp/${rota}`, { headers: { "x-bot-token": process.env.WHATSAPP_BOT_TOKEN } });
    assert.equal(r.status, 200, `${rota}: ${r.status} ${await r.text()}`);
  }
});
