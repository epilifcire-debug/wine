-- GERADO por scripts/gerar-schema.mjs a partir de supabase/pendente/v1.28.0_duas_etapas.sql. Não editar à mão.
-- v1.28.0 — Duas etapas (Google Authenticator) para Administrador e Admin Master. Ver docs/duas-etapas.md.
-- Rodar no SQL Editor do Supabase (pode rodar de novo; não apaga nada).
-- Admin que já cadastrou o autenticador só tem acesso de admin com a sessão que passou pelo código (aal2).
-- Admin que ainda não cadastrou continua entrando só com a senha, e o app pede o cadastro logo depois.
-- Aluno e professor não mudam.
CREATE OR REPLACE FUNCTION wine_privado.duas_etapas_ok()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT coalesce((SELECT wine_auth.jwt()) ->> 'aal', 'aal1') = 'aal2'
      OR NOT EXISTS (SELECT 1 FROM wine_auth.mfa_factors f
                     WHERE f.user_id = (SELECT wine_auth.uid()) AND f.status = 'verified');
$$;
REVOKE ALL ON FUNCTION wine_privado.duas_etapas_ok() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION wine_privado.duas_etapas_ok() TO wine_autenticado, wine_anon, wine_servico;

-- Mesmas regras de antes; papel de admin de quem está logado passa a exigir o código.
-- (wine.has_role e wine.is_admin foram apagadas na migração 20260803051341 e não voltam.)
CREATE OR REPLACE FUNCTION wine_privado.has_role(_user_id uuid, _role wine.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = wine
AS $$
  SELECT EXISTS (SELECT 1 FROM wine.user_roles WHERE user_id = _user_id AND role = _role)
     AND (_role::text NOT IN ('admin', 'admin_master') OR _user_id IS DISTINCT FROM wine_auth.uid() OR wine_privado.duas_etapas_ok())
$$;


CREATE OR REPLACE FUNCTION wine_privado.is_admin_master()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO wine
AS $$
  SELECT EXISTS (
    SELECT 1 FROM wine_auth.users u
    WHERE u.id = wine_auth.uid() AND lower(u.email) = 'epilif.cire@gmail.com'
  ) AND wine_privado.duas_etapas_ok()
$$;

