-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260905021651_83706298-f86b-4a77-ad24-f43d79eebdb8.sql. Não editar à mão.
ALTER TABLE wine.planos ADD COLUMN IF NOT EXISTS ilimitado boolean NOT NULL DEFAULT false;
UPDATE wine.planos SET ilimitado = true WHERE acesso_livre = true AND limite_semanal IS NULL AND limite_mensal IS NULL;
