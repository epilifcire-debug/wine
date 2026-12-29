-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260801020331_07e7f75d-d2ed-4a56-8be7-8ef3ed2e813c.sql. Não editar à mão.
REVOKE ALL ON FUNCTION wine.vagas_ocupadas(uuid) FROM PUBLIC, wine_anon, wine_autenticado;

CREATE OR REPLACE FUNCTION wine.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO wine
AS $$
  SELECT EXISTS (
    SELECT 1 FROM wine.user_roles
    WHERE user_id = _user_id AND role = _role
  ) AND (
    -- only allow answering about the current user when called by a client role
    _user_id = wine_auth.uid() OR wine_auth.uid() IS NULL OR current_setting('role', true) = 'postgres'
  )
$$;

CREATE OR REPLACE FUNCTION wine.fazer_checkin(_codigo text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine
AS $$
DECLARE v_cod wine.checkin_codigos%ROWTYPE; v_aluno uuid;
BEGIN
  IF wine_auth.uid() IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'message', 'Não autenticado.');
  END IF;
  IF _codigo IS NULL OR length(trim(_codigo)) < 3 OR length(trim(_codigo)) > 32 THEN
    RETURN jsonb_build_object('ok', false, 'message', 'Código inválido.');
  END IF;
  SELECT id INTO v_aluno FROM wine.alunos WHERE user_id = wine_auth.uid();
  IF v_aluno IS NULL THEN RETURN jsonb_build_object('ok', false, 'message', 'Ficha de aluno não encontrada.'); END IF;
  SELECT * INTO v_cod FROM wine.checkin_codigos WHERE upper(codigo) = upper(trim(_codigo));
  IF v_cod.id IS NULL THEN RETURN jsonb_build_object('ok', false, 'message', 'Código inválido.'); END IF;
  IF NOT v_cod.ativo OR v_cod.valido_ate < now() THEN
    RETURN jsonb_build_object('ok', false, 'message', 'Código expirado.');
  END IF;
  IF EXISTS (SELECT 1 FROM wine.presencas WHERE aluno_id = v_aluno AND horario_id IS NOT DISTINCT FROM v_cod.horario_id) THEN
    RETURN jsonb_build_object('ok', false, 'message', 'Check-in já realizado.');
  END IF;
  INSERT INTO wine.presencas (aluno_id, horario_id, codigo_id) VALUES (v_aluno, v_cod.horario_id, v_cod.id);
  RETURN jsonb_build_object('ok', true, 'message', 'Check-in confirmado!');
END; $$;

REVOKE ALL ON FUNCTION wine.has_role(uuid, app_role) FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.has_role(uuid, app_role) TO wine_autenticado, wine_servico;
REVOKE ALL ON FUNCTION wine.fazer_checkin(text) FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.fazer_checkin(text) TO wine_autenticado, wine_servico;
REVOKE ALL ON FUNCTION wine.is_admin() FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.is_admin() TO wine_autenticado, wine_servico;
GRANT EXECUTE ON FUNCTION wine.vagas_ocupadas(uuid) TO wine_servico;
