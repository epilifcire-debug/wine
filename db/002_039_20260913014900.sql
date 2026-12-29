-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260913014900_cecdad22-14da-41fe-8afd-5995e321526d.sql. Não editar à mão.
ALTER FUNCTION wine.reativar_reserva(uuid) SECURITY INVOKER;

DROP POLICY IF EXISTS whatsapp_notifications_no_app_access ON wine.whatsapp_notifications;
CREATE POLICY whatsapp_notifications_no_app_access
  ON wine.whatsapp_notifications
  FOR ALL
  TO wine_autenticado
  USING (false)
  WITH CHECK (false);
