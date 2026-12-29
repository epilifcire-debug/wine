-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20261125000000_aluno_planos_data_inicio_nullable.sql. Não editar à mão.
-- Contrato aguardando pagamento ainda não tem data de início (preenchida ao confirmar o pagamento).
ALTER TABLE wine.aluno_planos ALTER COLUMN data_inicio DROP NOT NULL;

