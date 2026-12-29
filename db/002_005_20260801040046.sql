-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260801040046_02b22e2e-802b-489f-80a6-a242b6d663d3.sql. Não editar à mão.
DROP POLICY IF EXISTS avatars_select_own ON wine_storage.objects;
CREATE POLICY avatars_select_own ON wine_storage.objects
  FOR SELECT TO wine_autenticado
  USING (bucket_id = 'avatars' AND ((wine_storage.foldername(name))[1] = wine_auth.uid()::text OR wine.is_admin()));

DROP POLICY IF EXISTS avatars_insert_own ON wine_storage.objects;
CREATE POLICY avatars_insert_own ON wine_storage.objects
  FOR INSERT TO wine_autenticado
  WITH CHECK (bucket_id = 'avatars' AND (wine_storage.foldername(name))[1] = wine_auth.uid()::text);

DROP POLICY IF EXISTS avatars_update_own ON wine_storage.objects;
CREATE POLICY avatars_update_own ON wine_storage.objects
  FOR UPDATE TO wine_autenticado
  USING (bucket_id = 'avatars' AND (wine_storage.foldername(name))[1] = wine_auth.uid()::text)
  WITH CHECK (bucket_id = 'avatars' AND (wine_storage.foldername(name))[1] = wine_auth.uid()::text);

DROP POLICY IF EXISTS avatars_delete_own ON wine_storage.objects;
CREATE POLICY avatars_delete_own ON wine_storage.objects
  FOR DELETE TO wine_autenticado
  USING (bucket_id = 'avatars' AND (wine_storage.foldername(name))[1] = wine_auth.uid()::text);
