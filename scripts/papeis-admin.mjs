// Rodar UMA vez, antes do 1º deploy, com o usuário do painel (superusuário):
//   DATABASE_ADMIN_URL=... ID_BANCO=<id-do-banco> DONO_SENHA=... POSTGREST_SENHA=... node scripts/papeis-admin.mjs
// Na Shard, o proxy só aceita login com o id do banco e um ponto na frente do nome (ex.: 28244d....wine_dono).
// Cria: papéis das policies (sem login), wine_dono (dono dos schemas do Wine, roda migrações e o login GoTrue),
// wine_postgrest (só entra e troca para os papéis das policies) e os schemas só do Wine. Pode rodar de novo.
import pg from "pg";

const { DATABASE_ADMIN_URL: url, ID_BANCO = "", DONO_SENHA: senhaDono, POSTGREST_SENHA: senhaRest } = process.env;
if (!url || !senhaDono || !senhaRest || senhaDono.length < 24 || senhaRest.length < 24) {
  console.error("Faltam DATABASE_ADMIN_URL, DONO_SENHA e POSTGREST_SENHA (24+ caracteres)."); process.exit(1);
}
const pre = ID_BANCO ? `${ID_BANCO}.` : "";
const dono = `${pre}wine_dono`, rest = `${pre}wine_postgrest`;
const end = new URL(url); end.searchParams.delete("ssl"); end.searchParams.delete("sslmode");
const c = new pg.Client({ connectionString: end.toString(), ssl: process.env.DATABASE_SSL === "false" ? false : { rejectUnauthorized: false } });
await c.connect();
const id = (s) => `"${s.replace(/"/g, '""')}"`;
const existe = async (r) => (await c.query("select 1 from pg_roles where rolname = $1", [r])).rowCount > 0;
const senha = async (r, s) => c.query((await c.query("select format('alter role %I password %L', $1::text, $2::text) s", [r, s])).rows[0].s);
try {
  await c.query("begin");
  if (!(await existe("wine_anon"))) await c.query("create role wine_anon nologin");
  if (!(await existe("wine_autenticado"))) await c.query("create role wine_autenticado nologin");
  if (!(await existe("wine_servico"))) await c.query("create role wine_servico nologin bypassrls");
  if (!(await existe(dono))) await c.query(`create role ${id(dono)} login connection limit 10`);
  if (!(await existe(rest))) await c.query(`create role ${id(rest)} login noinherit connection limit 6`);
  await senha(dono, senhaDono); await senha(rest, senhaRest);
  await c.query(`grant wine_anon, wine_autenticado, wine_servico to ${id(rest)}`); // PostgREST troca de papel a cada pedido
  await c.query(`grant wine_anon, wine_autenticado, wine_servico to ${id(dono)}`);
  const banco = (await c.query("select current_database() d")).rows[0].d;
  await c.query(`grant connect on database ${id(banco)} to ${id(dono)}, ${id(rest)}`);
  for (const s of ["wine", "wine_auth", "wine_storage", "wine_privado"])
    if (!(await c.query("select to_regnamespace($1) is not null e", [s])).rows[0].e) await c.query(`create schema ${s} authorization ${id(dono)}`);
  // o GoTrue cria as tabelas sem dizer o schema
  await c.query(`alter role ${id(dono)} set search_path = wine_auth`);
  // as migrações do GoTrue dão SELECT "to postgres"; o papel precisa existir
  if (!(await existe("postgres"))) await c.query("create role postgres nologin");
  await c.query("commit");
  console.log(`ok: papéis e schemas wine* prontos; dono ${dono}, PostgREST ${rest}`);
} catch (e) { await c.query("rollback"); console.error("falhou:", e.message); process.exitCode = 1; } finally { await c.end(); }
