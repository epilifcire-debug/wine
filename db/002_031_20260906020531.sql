-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260906020531_0ca3bfd9-7fd9-479c-9dfb-53d1e896ebe3.sql. Não editar à mão.
REVOKE EXECUTE ON FUNCTION wine.ativar_plano(uuid) FROM wine_anon, public;
GRANT EXECUTE ON FUNCTION wine.ativar_plano(uuid) TO wine_autenticado;
