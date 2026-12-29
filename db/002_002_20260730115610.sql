-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260730115610_e36bdd4f-57b4-4d53-aeb7-16c2d5abbab5.sql. Não editar à mão.
REVOKE ALL ON FUNCTION wine.has_role(uuid, wine.app_role) FROM PUBLIC, wine_anon;
REVOKE ALL ON FUNCTION wine.is_admin() FROM PUBLIC, wine_anon;
REVOKE ALL ON FUNCTION wine.vagas_ocupadas(uuid) FROM PUBLIC, wine_anon;
REVOKE ALL ON FUNCTION wine.fazer_checkin(text) FROM PUBLIC, wine_anon;
REVOKE ALL ON FUNCTION wine.set_updated_at() FROM PUBLIC, wine_anon, wine_autenticado;
REVOKE ALL ON FUNCTION wine.sync_mascarados() FROM PUBLIC, wine_anon, wine_autenticado;
REVOKE ALL ON FUNCTION wine.check_vagas() FROM PUBLIC, wine_anon, wine_autenticado;
REVOKE ALL ON FUNCTION wine.handle_new_user() FROM PUBLIC, wine_anon, wine_autenticado;
GRANT EXECUTE ON FUNCTION wine.has_role(uuid, wine.app_role) TO wine_autenticado;
GRANT EXECUTE ON FUNCTION wine.is_admin() TO wine_autenticado;
GRANT EXECUTE ON FUNCTION wine.vagas_ocupadas(uuid) TO wine_autenticado;
GRANT EXECUTE ON FUNCTION wine.fazer_checkin(text) TO wine_autenticado;
