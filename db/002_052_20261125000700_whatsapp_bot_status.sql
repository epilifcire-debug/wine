-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20261125000700_whatsapp_bot_status.sql. Não editar à mão.
-- Situação da conexão do bot de WhatsApp (uma linha só).
-- O bot envia o estado e o QR Code pelo app (/api/public/whatsapp/status, com token);
-- só administradores leem. O QR aparece em Administração Master → WhatsApp do bot.
CREATE TABLE IF NOT EXISTS wine.whatsapp_bot_status (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  estado text NOT NULL DEFAULT 'desconhecido'
    CHECK (estado IN ('desconhecido', 'conectado', 'desconectado', 'aguardando_qr')),
  qr text,
  numero text,
  atualizado_em timestamptz NOT NULL DEFAULT now()
);
INSERT INTO wine.whatsapp_bot_status (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

ALTER TABLE wine.whatsapp_bot_status ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON wine.whatsapp_bot_status TO wine_autenticado;
GRANT ALL ON wine.whatsapp_bot_status TO wine_servico;
REVOKE INSERT, UPDATE, DELETE ON wine.whatsapp_bot_status FROM wine_autenticado, wine_anon;

DROP POLICY IF EXISTS whatsapp_bot_status_admin ON wine.whatsapp_bot_status;
CREATE POLICY whatsapp_bot_status_admin ON wine.whatsapp_bot_status
  FOR SELECT TO wine_autenticado USING (wine_privado.is_admin());

