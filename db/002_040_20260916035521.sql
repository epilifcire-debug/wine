-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260916035521_726b3e79-1fbd-43da-80d8-6690ad8a25b2.sql. Não editar à mão.
CREATE OR REPLACE FUNCTION wine.protect_admin_master()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine
AS $$
DECLARE v_email text;
BEGIN
  SELECT lower(email) INTO v_email
  FROM wine_auth.users
  WHERE id = COALESCE(OLD.user_id, NEW.user_id);

  IF v_email = 'epilif.cire@gmail.com'
     AND TG_OP <> 'INSERT'
     AND OLD.role = 'admin_master' THEN
    RAISE EXCEPTION 'O papel do Administrador Master não pode ser alterado.';
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;
REVOKE ALL ON FUNCTION wine.protect_admin_master() FROM PUBLIC, wine_anon, wine_autenticado;

DO $$
DECLARE
  v_user_id uuid;
BEGIN
  SELECT id INTO v_user_id
  FROM wine_auth.users
  WHERE lower(email) = 'epilif.cire@gmail.com'
  LIMIT 1;

  IF v_user_id IS NULL THEN
    -- Banco novo: a conta ainda não existe. Rode docs/admin/admin-master.sql depois do cadastro.
    RAISE NOTICE 'Conta Administrador Master ainda não existe; pulando.';
    RETURN;
  END IF;

  DELETE FROM wine.user_roles
  WHERE user_id = v_user_id
    AND role <> 'admin_master';

  INSERT INTO wine.user_roles (user_id, role)
  VALUES (v_user_id, 'admin_master')
  ON CONFLICT (user_id, role) DO NOTHING;

  UPDATE wine.alunos
  SET ativo = false
  WHERE user_id = v_user_id;
END
$$;
