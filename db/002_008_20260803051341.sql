-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260803051341_6cd0d5c3-d91a-4010-944c-570fca419368.sql. Não editar à mão.
-- 1. Private schema for internal helpers (not exposed via API)
-- (schema criado por scripts/papeis-admin.mjs)
REVOKE ALL ON SCHEMA wine_privado FROM wine_anon, wine_autenticado;
GRANT USAGE ON SCHEMA wine_privado TO wine_autenticado, wine_anon, wine_servico;

CREATE OR REPLACE FUNCTION wine_privado.has_role(_user_id uuid, _role wine.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = wine
AS $$
  SELECT EXISTS (SELECT 1 FROM wine.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE OR REPLACE FUNCTION wine_privado.is_admin()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = wine
AS $$
  SELECT wine_privado.has_role(wine_auth.uid(), 'admin')
$$;

REVOKE ALL ON FUNCTION wine_privado.has_role(uuid, wine.app_role) FROM PUBLIC;
REVOKE ALL ON FUNCTION wine_privado.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION wine_privado.has_role(uuid, wine.app_role) TO wine_autenticado, wine_anon, wine_servico;
GRANT EXECUTE ON FUNCTION wine_privado.is_admin() TO wine_autenticado, wine_anon, wine_servico;

-- 2. Recreate policies to use wine_privado.is_admin()
-- alunos
DROP POLICY IF EXISTS alunos_delete_admin ON wine.alunos;
DROP POLICY IF EXISTS alunos_insert_admin_or_self ON wine.alunos;
DROP POLICY IF EXISTS alunos_select_own_or_admin ON wine.alunos;
DROP POLICY IF EXISTS alunos_update_own_or_admin ON wine.alunos;
CREATE POLICY alunos_delete_admin ON wine.alunos FOR DELETE TO wine_autenticado USING (wine_privado.is_admin());
CREATE POLICY alunos_insert_admin_or_self ON wine.alunos FOR INSERT TO wine_autenticado WITH CHECK (wine_privado.is_admin() OR user_id = wine_auth.uid());
CREATE POLICY alunos_select_own_or_admin ON wine.alunos FOR SELECT TO wine_autenticado USING (user_id = wine_auth.uid() OR wine_privado.is_admin());
CREATE POLICY alunos_update_own_or_admin ON wine.alunos FOR UPDATE TO wine_autenticado USING (user_id = wine_auth.uid() OR wine_privado.is_admin()) WITH CHECK (user_id = wine_auth.uid() OR wine_privado.is_admin());

-- alunos_sensiveis
DROP POLICY IF EXISTS sensiveis_admin_only ON wine.alunos_sensiveis;
CREATE POLICY sensiveis_admin_only ON wine.alunos_sensiveis FOR ALL TO wine_autenticado USING (wine_privado.is_admin()) WITH CHECK (wine_privado.is_admin());

-- checkin_codigos
DROP POLICY IF EXISTS codigos_admin_all ON wine.checkin_codigos;
CREATE POLICY codigos_admin_all ON wine.checkin_codigos FOR ALL TO wine_autenticado USING (wine_privado.is_admin()) WITH CHECK (wine_privado.is_admin());

-- exercicios_biblioteca
DROP POLICY IF EXISTS biblioteca_write_admin ON wine.exercicios_biblioteca;
CREATE POLICY biblioteca_write_admin ON wine.exercicios_biblioteca FOR ALL TO wine_autenticado USING (wine_privado.is_admin()) WITH CHECK (wine_privado.is_admin());

-- horarios
DROP POLICY IF EXISTS horarios_write_admin ON wine.horarios;
CREATE POLICY horarios_write_admin ON wine.horarios FOR ALL TO wine_autenticado USING (wine_privado.is_admin()) WITH CHECK (wine_privado.is_admin());

-- modalidades
DROP POLICY IF EXISTS modalidades_write_admin ON wine.modalidades;
CREATE POLICY modalidades_write_admin ON wine.modalidades FOR ALL TO wine_autenticado USING (wine_privado.is_admin()) WITH CHECK (wine_privado.is_admin());

-- notificacoes
DROP POLICY IF EXISTS notificacoes_write_admin ON wine.notificacoes;
CREATE POLICY notificacoes_write_admin ON wine.notificacoes FOR ALL TO wine_autenticado USING (wine_privado.is_admin()) WITH CHECK (wine_privado.is_admin());

-- presencas
DROP POLICY IF EXISTS presencas_select_own_or_admin ON wine.presencas;
DROP POLICY IF EXISTS presencas_write_admin ON wine.presencas;
DROP POLICY IF EXISTS presencas_insert_own ON wine.presencas;
CREATE POLICY presencas_select_own_or_admin ON wine.presencas FOR SELECT TO wine_autenticado
  USING (wine_privado.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = presencas.aluno_id AND a.user_id = wine_auth.uid()));
CREATE POLICY presencas_write_admin ON wine.presencas FOR ALL TO wine_autenticado USING (wine_privado.is_admin()) WITH CHECK (wine_privado.is_admin());
CREATE POLICY presencas_insert_own ON wine.presencas FOR INSERT TO wine_autenticado
  WITH CHECK (EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = presencas.aluno_id AND a.user_id = wine_auth.uid()));

-- reservas
DROP POLICY IF EXISTS reservas_delete_own_or_admin ON wine.reservas;
DROP POLICY IF EXISTS reservas_insert_own_or_admin ON wine.reservas;
DROP POLICY IF EXISTS reservas_select_own_or_admin ON wine.reservas;
DROP POLICY IF EXISTS reservas_update_own_or_admin ON wine.reservas;
CREATE POLICY reservas_delete_own_or_admin ON wine.reservas FOR DELETE TO wine_autenticado
  USING (wine_privado.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = reservas.aluno_id AND a.user_id = wine_auth.uid()));
CREATE POLICY reservas_insert_own_or_admin ON wine.reservas FOR INSERT TO wine_autenticado
  WITH CHECK (wine_privado.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = reservas.aluno_id AND a.user_id = wine_auth.uid()));
CREATE POLICY reservas_select_own_or_admin ON wine.reservas FOR SELECT TO wine_autenticado
  USING (wine_privado.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = reservas.aluno_id AND a.user_id = wine_auth.uid()));
CREATE POLICY reservas_update_own_or_admin ON wine.reservas FOR UPDATE TO wine_autenticado
  USING (wine_privado.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = reservas.aluno_id AND a.user_id = wine_auth.uid()))
  WITH CHECK (wine_privado.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = reservas.aluno_id AND a.user_id = wine_auth.uid()));

-- treinos
DROP POLICY IF EXISTS treinos_write_admin ON wine.treinos;
CREATE POLICY treinos_write_admin ON wine.treinos FOR ALL TO wine_autenticado USING (wine_privado.is_admin()) WITH CHECK (wine_privado.is_admin());

-- profiles
DROP POLICY IF EXISTS profiles_insert_own ON wine.profiles;
DROP POLICY IF EXISTS profiles_select_own_or_admin ON wine.profiles;
DROP POLICY IF EXISTS profiles_update_own_or_admin ON wine.profiles;
CREATE POLICY profiles_insert_own ON wine.profiles FOR INSERT TO wine_autenticado WITH CHECK (id = wine_auth.uid() OR wine_privado.is_admin());
CREATE POLICY profiles_select_own_or_admin ON wine.profiles FOR SELECT TO wine_autenticado USING (id = wine_auth.uid() OR wine_privado.is_admin());
CREATE POLICY profiles_update_own_or_admin ON wine.profiles FOR UPDATE TO wine_autenticado USING (id = wine_auth.uid() OR wine_privado.is_admin()) WITH CHECK (id = wine_auth.uid() OR wine_privado.is_admin());

-- user_roles
DROP POLICY IF EXISTS user_roles_select_own_or_admin ON wine.user_roles;
CREATE POLICY user_roles_select_own_or_admin ON wine.user_roles FOR SELECT TO wine_autenticado USING (user_id = wine_auth.uid() OR wine_privado.is_admin());

-- 3. Drop unused / exposed SECURITY DEFINER functions in public
-- storage policies depending on wine.is_admin()
DROP POLICY IF EXISTS avatars_select_own ON wine_storage.objects;
DROP POLICY IF EXISTS avatars_insert_admin ON wine_storage.objects;
DROP POLICY IF EXISTS avatars_update_admin ON wine_storage.objects;
DROP POLICY IF EXISTS avatars_delete_admin ON wine_storage.objects;
CREATE POLICY avatars_select_own ON wine_storage.objects FOR SELECT TO wine_autenticado
  USING (bucket_id = 'avatars' AND ((wine_storage.foldername(name))[1] = wine_auth.uid()::text OR wine_privado.is_admin()));
CREATE POLICY avatars_insert_admin ON wine_storage.objects FOR INSERT TO wine_autenticado
  WITH CHECK (bucket_id = 'avatars' AND wine_privado.is_admin());
CREATE POLICY avatars_update_admin ON wine_storage.objects FOR UPDATE TO wine_autenticado
  USING (bucket_id = 'avatars' AND wine_privado.is_admin()) WITH CHECK (bucket_id = 'avatars' AND wine_privado.is_admin());
CREATE POLICY avatars_delete_admin ON wine_storage.objects FOR DELETE TO wine_autenticado
  USING (bucket_id = 'avatars' AND wine_privado.is_admin());

DROP FUNCTION IF EXISTS wine.fazer_checkin(text);
DROP FUNCTION IF EXISTS wine.vagas_ocupadas(uuid);
DROP FUNCTION IF EXISTS wine.is_admin();
DROP FUNCTION IF EXISTS wine.has_role(uuid, wine.app_role);

-- 4. Student check-in no longer needs elevated privileges
CREATE OR REPLACE FUNCTION wine.fazer_checkin_simples()
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path = wine
AS $$
DECLARE v_aluno uuid; v_horario uuid;
BEGIN
  IF wine_auth.uid() IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'message', 'Não autenticado.');
  END IF;
  SELECT id INTO v_aluno FROM wine.alunos WHERE user_id = wine_auth.uid();
  IF v_aluno IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'message', 'Ficha de aluno não encontrada.');
  END IF;
  IF EXISTS (
    SELECT 1 FROM wine.presencas
    WHERE aluno_id = v_aluno
      AND data_checkin >= date_trunc('day', now())
      AND data_checkin < date_trunc('day', now()) + interval '1 day'
  ) THEN
    RETURN jsonb_build_object('ok', false, 'message', 'Presença já registrada hoje.');
  END IF;

  SELECT h.id INTO v_horario
  FROM wine.reservas r
  JOIN wine.horarios h ON h.id = r.horario_id
  WHERE r.aluno_id = v_aluno AND r.status = 'confirmada'
    AND h.data = current_date AND h.cancelada = false
  ORDER BY h.horario ASC
  LIMIT 1;

  INSERT INTO wine.presencas (aluno_id, horario_id) VALUES (v_aluno, v_horario);
  RETURN jsonb_build_object('ok', true, 'message', 'Presença confirmada!');
END; $$;

REVOKE ALL ON FUNCTION wine.fazer_checkin_simples() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION wine.fazer_checkin_simples() TO wine_autenticado;
