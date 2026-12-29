-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260802021922_781248bd-d687-424a-a9ee-2970e18610d6.sql. Não editar à mão.
CREATE POLICY "avatars_insert_admin" ON wine_storage.objects FOR INSERT TO wine_autenticado WITH CHECK (bucket_id = 'avatars' AND wine.is_admin());
CREATE POLICY "avatars_update_admin" ON wine_storage.objects FOR UPDATE TO wine_autenticado USING (bucket_id = 'avatars' AND wine.is_admin()) WITH CHECK (bucket_id = 'avatars' AND wine.is_admin());
CREATE POLICY "avatars_delete_admin" ON wine_storage.objects FOR DELETE TO wine_autenticado USING (bucket_id = 'avatars' AND wine.is_admin());
