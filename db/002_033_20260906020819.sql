-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260906020819_25d7c128-b4de-433e-993c-8046a58a2be0.sql. Não editar à mão.
REVOKE EXECUTE ON FUNCTION wine.devolver_day_use() FROM wine_anon, wine_autenticado, public;
REVOKE EXECUTE ON FUNCTION wine.check_limite_semanal() FROM wine_anon, wine_autenticado, public;
