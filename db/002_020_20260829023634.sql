-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260829023634_2c37ca68-2d9c-4c47-b83b-6ea150031441.sql. Não editar à mão.
ALTER TABLE wine.planos
  ADD COLUMN IF NOT EXISTS forma_pagamento text NOT NULL DEFAULT 'PIX',
  ADD COLUMN IF NOT EXISTS duracao_meses integer NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS limite_mensal integer,
  ADD COLUMN IF NOT EXISTS acesso_livre boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS beneficios text,
  ADD COLUMN IF NOT EXISTS regras_acesso text,
  ADD COLUMN IF NOT EXISTS tipo text NOT NULL DEFAULT 'recorrente';
