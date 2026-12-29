-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260825043306_07bcd5f9-1543-4406-b325-806aed6beba6.sql. Não editar à mão.
CREATE TABLE wine.whatsapp_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reserva_id uuid NOT NULL
    REFERENCES wine.reservas(id)
    ON DELETE CASCADE,
  tipo text NOT NULL
    CHECK (tipo IN ('confirmacao', 'lembrete')),
  enviado_em timestamptz NOT NULL DEFAULT now(),
  telefone text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (reserva_id, tipo)
);

GRANT ALL ON wine.whatsapp_notifications TO wine_servico;

ALTER TABLE wine.whatsapp_notifications ENABLE ROW LEVEL SECURITY;
