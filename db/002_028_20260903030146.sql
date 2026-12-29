-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260903030146_be23a6cb-d54e-4ae6-88f6-00c2cda8b643.sql. Não editar à mão.
CREATE OR REPLACE FUNCTION wine_privado.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO wine
AS $function$
  SELECT wine_privado.has_role(wine_auth.uid(), 'admin') OR wine_privado.is_admin_master()
$function$;
