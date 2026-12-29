// Copia SÓ o catálogo do Supabase antigo para o banco da Shard: modalidades, planos e a configuração dos avisos do
// WhatsApp (escolha do Eric, 29/12). Nenhuma conta, reserva ou pagamento. Mantém os ids e tira os planos e modalidades de
// exemplo que as migrações antigas semeiam. Pode rodar de novo (atualiza). Só antes de haver uso real.
// Rodar dentro do container do app na Shard (lá estão as variáveis):
//   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... DATABASE_URL=<wine_dono> node scripts/copiar-catalogo.mjs
import pg from "pg";
import { conexao } from "../server/banco.mjs";

const { SUPABASE_URL: U, SUPABASE_SERVICE_ROLE_KEY: K, DATABASE_URL: D } = process.env;
if (!U || !K || !D) { console.error("Faltam SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY e DATABASE_URL."); process.exit(1); }
const TABELAS = [["modalidades", "id"], ["planos", "id"], ["whatsapp_config", "id"]]; // ordem das chaves estrangeiras

const c = new pg.Client(conexao(D));
await c.connect();
try {
  await c.query("BEGIN");
  await c.query(`SELECT set_config('request.jwt.claims', '{"role":"wine_servico"}', true)`); // gatilhos liberam como o service_role
  for (const [t, pk] of TABELAS) {
    const r = await fetch(`${U}/rest/v1/${t}?select=*`, { headers: { apikey: K, authorization: `Bearer ${K}` } });
    if (!r.ok) throw new Error(`${t}: Supabase respondeu ${r.status}`);
    const linhas = await r.json();
    const cols = (await c.query("SELECT column_name FROM information_schema.columns WHERE table_schema = 'wine' AND table_name = $1", [t])).rows.map((x) => x.column_name);
    const usar = cols.filter((k) => linhas.some((l) => k in l));
    const fora = [...new Set(linhas.flatMap(Object.keys))].filter((k) => !cols.includes(k));
    if (fora.length) console.warn(`${t}: colunas do Supabase que não existem aqui (ignoradas): ${fora.join(", ")}`);
    const lista = usar.map((k) => `"${k}"`).join(", ");
    const sets = usar.filter((k) => k !== pk).map((k) => `"${k}" = excluded."${k}"`).join(", ");
    for (const l of linhas)
      await c.query(`INSERT INTO wine.${t} (${lista}) SELECT ${lista} FROM json_populate_record(null::wine.${t}, $1) ON CONFLICT ("${pk}") DO UPDATE SET ${sets}`, [JSON.stringify(l)]);
    // as migrações antigas semeiam planos e modalidades de exemplo: fica só o que o Eric tinha no app
    if (t !== "whatsapp_config") {
      const sai = await c.query(`DELETE FROM wine.${t} WHERE NOT ("${pk}" = ANY($1::uuid[])) RETURNING nome`, [linhas.map((l) => l[pk])]);
      if (sai.rowCount) console.log(`${t}: tirados os de exemplo das migrações: ${sai.rows.map((x) => x.nome).join(", ")}`);
    }
    const n = (await c.query(`SELECT count(*)::int n FROM wine.${t}`)).rows[0].n;
    console.log(`${t}: ${linhas.length} no Supabase, ${n} na Shard`);
  }
  await c.query("COMMIT");
} catch (e) {
  await c.query("ROLLBACK").catch(() => {});
  console.error("falhou, nada foi gravado:", e.message);
  process.exitCode = 1;
} finally {
  await c.end();
}
