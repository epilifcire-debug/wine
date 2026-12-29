// Banco da Shard ao subir: migrações db/*.sql (uma vez cada) e o Admin Master inicial.
// Modelo: efcsys-skills/skills/postgres/modelo/db.mjs.
import pg from "pg";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

/** URL do Postgres para o pacote pg: o certificado da Shard é interno (TLS sem validar a cadeia). */
export function conexao(url) {
  const end = new URL(url);
  end.searchParams.delete("ssl");
  end.searchParams.delete("sslmode");
  return {
    connectionString: end.toString(),
    ssl: process.env.DATABASE_SSL === "false" ? false : { rejectUnauthorized: false },
    connectionTimeoutMillis: 10_000,
    application_name: "wine",
    options: "-c search_path=wine",
  };
}

/** Aplica os .sql da pasta em ordem, uma vez cada; duas subidas ao mesmo tempo não se atropelam. */
export async function migrar(url, dir = fileURLToPath(new URL("../db/", import.meta.url))) {
  const c = new pg.Client(conexao(url)); // sem limite de tempo: a 1ª migração é grande
  await c.connect();
  try {
    await c.query("SELECT pg_advisory_lock(hashtext('migrar:wine'))");
    await c.query("CREATE TABLE IF NOT EXISTS wine.migracoes (arquivo text PRIMARY KEY, aplicado_em timestamptz NOT NULL DEFAULT now())");
    const feitos = new Set((await c.query("SELECT arquivo FROM wine.migracoes")).rows.map((r) => r.arquivo));
    let novos = 0;
    for (const arq of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) {
      if (feitos.has(arq)) continue;
      const sql = await readFile(join(dir, arq), "utf8");
      try {
        await c.query("BEGIN");
        await c.query(sql);
        await c.query("INSERT INTO wine.migracoes (arquivo) VALUES ($1)", [arq]);
        await c.query("COMMIT");
      } catch (e) {
        await c.query("ROLLBACK").catch(() => {});
        throw new Error(`Migração ${arq} falhou: ${e.message}`, { cause: e });
      }
      novos++;
      console.log(`[banco] aplicado ${arq}`);
    }
    return novos;
  } finally {
    await c.end(); // também solta a trava
  }
}

const MASTER_EMAIL = "epilif.cire@gmail.com"; // fixo no SQL (wine_privado.is_admin_master)

/**
 * Cria a conta do Admin Master se ela ainda não existe, pela API de admin do GoTrue.
 * A senha (MASTER_SENHA, 6 números digitados pelo Eric no painel) vale como provisória: 48 h e troca no 1º acesso.
 */
export async function garantirMaster(url, { authUrl, chaveServico, senha }) {
  const c = new pg.Client(conexao(url));
  await c.connect();
  try {
    const existe = (await c.query("SELECT 1 FROM wine_auth.users WHERE lower(email) = $1", [MASTER_EMAIL])).rowCount > 0;
    if (existe) {
      // Entrou pelo Google antes do Master ser criado: o gatilho de cadastro o fez aluno. Promove sempre.
      await promover(c);
      return "já existe (papel conferido)";
    }
    if (!/^\d{6}$/.test(String(senha ?? ""))) return "sem MASTER_SENHA de 6 números: Admin Master não criado";
    const r = await fetch(`${authUrl}/admin/users`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${chaveServico}`, apikey: chaveServico },
      body: JSON.stringify({
        email: MASTER_EMAIL,
        password: String(senha),
        email_confirm: true,
        user_metadata: { nome: "Eric Filipe", username: "eric" },
        app_metadata: { trocar_senha: true, provisoria_expira_em: new Date(Date.now() + 48 * 3600_000).toISOString() },
      }),
    });
    if (!r.ok) throw new Error(`GoTrue recusou criar o Admin Master: ${r.status} ${await r.text()}`);
    await promover(c);
    return "criado";
  } finally {
    await c.end();
  }
}

// mesmo bloco de docs/admin/admin-master.sql (o gatilho de cadastro cria todo mundo como aluno)
async function promover(c) {
  await c.query(`DO $$
    DECLARE v uuid;
    BEGIN
      -- como a chave de serviço: os gatilhos de proteção liberam o que o Supabase liberava para o service_role
      PERFORM set_config('request.jwt.claims', '{"role":"wine_servico"}', true);
      SELECT id INTO v FROM wine_auth.users WHERE lower(email) = '${MASTER_EMAIL}' LIMIT 1;
      DELETE FROM wine.user_roles WHERE user_id = v AND role <> 'admin_master';
      INSERT INTO wine.user_roles (user_id, role) VALUES (v, 'admin_master') ON CONFLICT (user_id, role) DO NOTHING;
      UPDATE wine.alunos SET ativo = false WHERE user_id = v;
      -- quem entrou pelo Google fica sem usuário: deixa entrar como "eric", se ninguém usa
      UPDATE wine.profiles SET username = 'eric'
        WHERE id = v AND username IS NULL AND NOT EXISTS (SELECT 1 FROM wine.profiles WHERE lower(username) = 'eric');
    END $$`);
}
