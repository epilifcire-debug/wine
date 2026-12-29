-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260826023631_c7d15837-54fa-416f-852e-bbafa0816ea2.sql. Não editar à mão.
REVOKE EXECUTE ON FUNCTION wine.protect_admin_master() FROM PUBLIC, wine_anon, wine_autenticado;
REVOKE EXECUTE ON FUNCTION wine.reset_whatsapp_on_reativacao() FROM PUBLIC, wine_anon, wine_autenticado;
