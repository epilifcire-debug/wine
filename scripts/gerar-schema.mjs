// Gera db/002_wine.sql a partir das migrações do Supabase (supabase/migrations + pendentes), trocando os nomes
// que colidiriam no servidor efcsys, dividido com outros apps. Regras e policies ficam idênticas.
// Uso: node scripts/gerar-schema.mjs   (o teste de banco roda sobre o resultado: tests/db/shard.sh)
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

export function trocar(sql) {
  return sql
    // exceções primeiro: coluna "public" de buckets e o papel PUBLIC ficam como estão
    .replace(/\bINSERT INTO storage\.buckets \(id, name, public,/g, "INSERT INTO wine_storage.buckets (id, name, \u0000PUB,")
    .replace(/\b(FROM|TO) PUBLIC\b/g, "$1 \u0000PUBLICROLE")
    .replace(/\bpublic\./g, "wine.")
    .replace(/\b(in schema|IN SCHEMA|ON SCHEMA|on schema) public\b/g, "$1 wine")
    .replace(/(search_path\s*(?:=|TO)\s*)'?public'?/gi, "$1wine")
    .replace(/\bauth\./g, "wine_auth.")
    .replace(/\bstorage\./g, "wine_storage.")
    .replace(/\bprivate\./g, "wine_privado.")
    .replace(/\b(SCHEMA IF NOT EXISTS|SCHEMA|schema) private\b/g, "$1 wine_privado")
    .replace(/\bservice_role\b/g, "wine_servico")
    .replace(/\bauthenticated\b/g, "wine_autenticado")
    .replace(/\banon\b/g, "wine_anon")
    .replace(/\u0000PUBLICROLE/g, "PUBLIC")
    .replace(/\u0000PUB/g, "public");
}

const raiz = new URL("../", import.meta.url);
const ler = (p) => readFileSync(new URL(p, raiz), "utf8");
const arquivos = [
  ...readdirSync(new URL("supabase/migrations/", raiz)).filter((f) => f.endsWith(".sql")).sort().map((f) => `supabase/migrations/${f}`),
  "supabase/pendente/v1.24.0_day_use_regras_do_plano.sql",
  "supabase/pendente/v1.28.0_duas_etapas.sql",
];
let sql = "-- GERADO por scripts/gerar-schema.mjs a partir de supabase/. Não editar à mão.\n";
for (const f of arquivos) {
  let s = trocar(ler(f));
  // Realtime não existe fora do Supabase (o app consulta de tempo em tempo)
  s = s.replace(/^CREATE SCHEMA IF NOT EXISTS wine_privado;$/m, "-- (schema criado por scripts/papeis-admin.mjs)");
  s = s.replace(/^\s*ALTER PUBLICATION supabase_realtime[^;]*;\s*$/gim, "-- (Realtime removido)");
  sql += `\n-- ===== ${f}\n${s}\n`;
}
writeFileSync(new URL("db/002_wine.sql", raiz), sql);
writeFileSync(new URL("db/003_duas_etapas_obrigatoria.sql", raiz),
  "-- GERADO por scripts/gerar-schema.mjs. Admin só entra com o Google Authenticator.\n" + trocar(ler("supabase/pendente/v1.28.0_duas_etapas_obrigatoria.sql")));
console.log(`ok: db/002_wine.sql (${arquivos.length} arquivos) e db/003_duas_etapas_obrigatoria.sql`);
