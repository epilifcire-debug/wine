-- v1.28.0 — Duas etapas (Google Authenticator) para Administrador e Admin Master. Ver docs/duas-etapas.md.
-- Rodar no SQL Editor do Supabase (pode rodar de novo; não apaga nada).
-- Admin que já cadastrou o autenticador só tem acesso de admin com a sessão que passou pelo código (aal2).
-- Admin que ainda não cadastrou continua entrando só com a senha, e o app pede o cadastro logo depois.
-- Aluno e professor não mudam.
CREATE OR REPLACE FUNCTION private.duas_etapas_ok()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT coalesce((SELECT auth.jwt()) ->> 'aal', 'aal1') = 'aal2'
      OR NOT EXISTS (SELECT 1 FROM auth.mfa_factors f
                     WHERE f.user_id = (SELECT auth.uid()) AND f.status = 'verified');
$$;
REVOKE ALL ON FUNCTION private.duas_etapas_ok() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION private.duas_etapas_ok() TO authenticated, anon, service_role;

-- Mesmas regras de antes; papel de admin de quem está logado passa a exigir o código.
CREATE OR REPLACE FUNCTION private.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
     AND (_role::text NOT IN ('admin', 'admin_master') OR _user_id IS DISTINCT FROM auth.uid() OR private.duas_etapas_ok())
$$;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
     AND (_role::text NOT IN ('admin', 'admin_master') OR _user_id IS DISTINCT FROM auth.uid() OR private.duas_etapas_ok())
$$;

CREATE OR REPLACE FUNCTION private.is_admin_master()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1 FROM auth.users u
    WHERE u.id = auth.uid() AND lower(u.email) = 'epilif.cire@gmail.com'
  ) AND private.duas_etapas_ok()
$$;
