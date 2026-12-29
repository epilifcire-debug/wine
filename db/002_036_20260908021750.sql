-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260908021750_058bdf63-ec0b-4761-814f-4cd5f93279df.sql. Não editar à mão.
REVOKE EXECUTE ON FUNCTION wine.gerar_codigo_wbc() FROM wine_anon, wine_autenticado, public;
REVOKE EXECUTE ON FUNCTION wine.set_codigo_wbc_profile() FROM wine_anon, wine_autenticado, public;
REVOKE EXECUTE ON FUNCTION wine.set_codigo_wbc_aluno() FROM wine_anon, wine_autenticado, public;
REVOKE EXECUTE ON FUNCTION wine.trg_sync_ficha_role() FROM wine_anon, wine_autenticado, public;
REVOKE EXECUTE ON FUNCTION wine.log_role_change() FROM wine_anon, wine_autenticado, public;
REVOKE EXECUTE ON FUNCTION wine.sincronizar_ficha_aluno(uuid) FROM wine_anon, wine_autenticado, public;
GRANT EXECUTE ON FUNCTION wine.sincronizar_ficha_aluno(uuid) TO wine_servico;
