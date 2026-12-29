-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260825054333_d6029169-3f39-41c5-b680-6b38de21c5a1.sql. Não editar à mão.
ALTER TABLE wine.alunos
  ADD COLUMN IF NOT EXISTS genero text;

ALTER TABLE wine.alunos
  DROP CONSTRAINT IF EXISTS alunos_genero_check;

ALTER TABLE wine.alunos
  ADD CONSTRAINT alunos_genero_check
  CHECK (genero IS NULL OR genero IN ('masculino','feminino','neutro'));
