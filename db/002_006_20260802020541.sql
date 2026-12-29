-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260802020541_20d9e1f2-27b9-4c1f-ac3d-906342be9734.sql. Não editar à mão.
CREATE OR REPLACE FUNCTION wine.fazer_checkin_simples()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine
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

REVOKE EXECUTE ON FUNCTION wine.fazer_checkin_simples() FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.fazer_checkin_simples() TO wine_autenticado;
