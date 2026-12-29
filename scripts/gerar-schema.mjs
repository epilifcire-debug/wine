// Gera db/002_*.sql (um por migração) a partir das migrações do Supabase (supabase/migrations + pendentes), trocando os nomes
// que colidiriam no servidor efcsys, dividido com outros apps. Regras e policies ficam idênticas.
// Uso: node scripts/gerar-schema.mjs   (o teste de banco roda sobre o resultado: tests/db/shard.sh)
import { readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";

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
// um arquivo por migração, como no Supabase: cada um roda na própria transação (ALTER TYPE ... ADD VALUE exige)
for (const f of readdirSync(new URL("db/", raiz))) if (/^002_\d{3}_.*\.sql$/.test(f) || f === "002_wine.sql") rmSync(new URL(`db/${f}`, raiz));
arquivos.forEach((f, i) => {
  let s = trocar(ler(f));
  s = s.replace(/^CREATE SCHEMA IF NOT EXISTS wine_privado;$/m, "-- (schema criado por scripts/papeis-admin.mjs)");
  // Realtime não existe fora do Supabase (o app consulta de tempo em tempo)
  s = s.replace(/^\s*ALTER PUBLICATION supabase_realtime[^;]*;\s*$/gim, "-- (Realtime removido)");
  const nome = f.split("/").pop().replace(/_[0-9a-f-]{36}(?=\.sql$)/, "");
  writeFileSync(new URL(`db/002_${String(i + 1).padStart(3, "0")}_${nome}`, raiz), `-- GERADO por scripts/gerar-schema.mjs a partir de ${f}. Não editar à mão.\n${s}\n`);
});
writeFileSync(new URL("db/100_duas_etapas_obrigatoria.sql", raiz),
  "-- GERADO por scripts/gerar-schema.mjs. Admin só entra com o Google Authenticator.\n" + trocar(ler("supabase/pendente/v1.28.0_duas_etapas_obrigatoria.sql")));
console.log(`ok: db/002_*.sql (${arquivos.length} arquivos) e db/100_duas_etapas_obrigatoria.sql`);
