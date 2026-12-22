// Autoteste do código de senha (sem banco): node --experimental-strip-types --test tests/codigo-senha.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";

process.env.SEGREDO_CODIGO = "segredo-de-teste";
const srv = await import("../src/lib/codigo-senha.server.ts");

// Supabase de mentira: só o que o módulo usa.
function fakeSupabase(
  opts: { telefone?: string | null; botConectado?: boolean; email?: string } = {},
) {
  const codigos: Array<Record<string, unknown>> = [];
  let seq = 0;
  const user = {
    id: "u1",
    email: opts.email ?? "aluno@sem-email.wbc.invalid",
    app_metadata: {},
    banned_until: null,
  };
  const builder = (tabela: string) => {
    const filtros: Array<[string, unknown]> = [];
    let patch: Record<string, unknown> | null = null;
    const linhas = () => codigos.filter((c) => filtros.every(([k, v]) => c[k] === v));
    const q = {
      select: () => q,
      eq: (k: string, v: unknown) => {
        filtros.push([k, v]);
        return q;
      },
      ilike: () => q,
      order: () => q,
      limit: () => q,
      update: (p: Record<string, unknown>) => {
        patch = p;
        return q;
      },
      insert: async (row: Record<string, unknown>) => {
        codigos.push({ id: ++seq, tentativas: 0, usado: false, created_at: seq, ...row });
        return { error: null };
      },
      maybeSingle: async () => {
        if (tabela === "profiles") return { data: { id: "u1", telefone: opts.telefone ?? null } };
        if (tabela === "alunos") return { data: null };
        if (tabela === "whatsapp_bot_status")
          return { data: { estado: opts.botConectado ? "conectado" : "desconectado" } };
        const l = linhas().sort((a, b) => (b.id as number) - (a.id as number));
        return { data: l[0] ?? null };
      },
      then: (ok: (v: unknown) => void) => {
        if (patch) for (const c of linhas()) Object.assign(c, patch);
        ok({ error: null });
      },
    };
    return q;
  };
  return {
    codigos,
    db: {
      from: builder,
      auth: {
        admin: {
          getUserById: async () => ({ data: { user } }),
          listUsers: async () => ({ data: { users: [user] } }),
        },
      },
    } as never,
  };
}

test("código tem 6 números e o hash não revela o código", () => {
  for (let i = 0; i < 50; i++) assert.match(srv.gerarCodigo(), /^\d{6}$/);
  const h = srv.hashCodigo("u1", "123456");
  assert.notEqual(h, "123456");
  assert.ok(srv.iguais(h, srv.hashCodigo("u1", "123456")));
  assert.ok(!srv.iguais(h, srv.hashCodigo("u2", "123456")));
});

test("limite por hora", () => {
  assert.equal(srv.passouDoLimite("t:x", 3), false);
  assert.equal(srv.passouDoLimite("t:x", 3), false);
  assert.equal(srv.passouDoLimite("t:x", 3), false);
  assert.equal(srv.passouDoLimite("t:x", 3), true);
});

test("bot que não busca a fila não recebe código", async () => {
  const { db } = fakeSupabase({ telefone: "(79)99999-0000", botConectado: true });
  await assert.rejects(srv.enviarCodigoSenha(db, "u1", null), /ainda não busca/);
  srv.pendentesWhatsapp(); // bot passou na rota
});

test("WhatsApp: código vai para a fila do bot, só o último vale, sai ao confirmar envio", async () => {
  const { db, codigos } = fakeSupabase({ telefone: "(79)99999-0000", botConectado: true });
  assert.equal(await srv.enviarCodigoSenha(db, "u1", null), "whatsapp");
  assert.equal(await srv.enviarCodigoSenha(db, "u1", null), "whatsapp");
  const fila = srv.pendentesWhatsapp();
  assert.equal(fila.length, 1);
  assert.match(fila[0].texto, new RegExp(`\\*${fila[0].codigo}\\*`));
  assert.equal(codigos.filter((c) => !c.usado).length, 1); // o anterior morreu
  assert.ok(codigos.every((c) => !JSON.stringify(c).includes(`"${fila[0].codigo}"`))); // banco só com hash
  assert.ok(srv.marcarWhatsappEnviado(fila[0].id));
  assert.equal(srv.pendentesWhatsapp().length, 0);
});

test("sem bot e sem e-mail: não envia e diz o motivo", async () => {
  const { db } = fakeSupabase({ telefone: "(79)99999-0000", botConectado: false });
  await assert.rejects(srv.enviarCodigoSenha(db, "u1", null), /desconectado/);
  const { db: db2 } = fakeSupabase({});
  await assert.rejects(srv.enviarCodigoSenha(db2, "u1", "x@sem-email.wbc.invalid"), /nem e-mail/);
});

test("conferir: erro conta tentativa, 5 erros mata, certo passa, vencido falha", async () => {
  const { db, codigos } = fakeSupabase({ telefone: "(79)99999-0000", botConectado: true });
  await srv.enviarCodigoSenha(db, "u1", null);
  const certo = srv.pendentesWhatsapp().at(-1)!.codigo;
  const errado = certo === "000000" ? "111111" : "000000";
  await assert.rejects(srv.conferirCodigo(db, "aluno", errado), /Código errado/);
  const ok = await srv.conferirCodigo(db, "aluno", certo);
  assert.equal(ok.conta.id, "u1");
  for (let i = 0; i < 4; i++) await assert.rejects(srv.conferirCodigo(db, "aluno", errado));
  await assert.rejects(srv.conferirCodigo(db, "aluno", certo), /vencido ou inválido/); // morreu nos 5 erros

  await srv.enviarCodigoSenha(db, "u1", null);
  const novo = srv.pendentesWhatsapp().at(-1)!.codigo;
  codigos.at(-1)!.expira_em = new Date(Date.now() - 1000).toISOString();
  await assert.rejects(srv.conferirCodigo(db, "aluno", novo), /vencido/);
  await assert.rejects(srv.conferirCodigo(db, "aluno", "12a456"), /6 números/);
});
