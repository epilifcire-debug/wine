-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260907040155_53844af3-3605-47a2-b564-4c95dbab503d.sql. Não editar à mão.

CREATE TYPE wine.espera_status AS ENUM ('aguardando','oportunidade_disponivel','aceito','expirado','removido','cancelado');

CREATE TABLE wine.lista_espera (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  horario_id uuid NOT NULL REFERENCES wine.horarios(id) ON DELETE CASCADE,
  aluno_id uuid NOT NULL REFERENCES wine.alunos(id) ON DELETE CASCADE,
  status wine.espera_status NOT NULL DEFAULT 'aguardando',
  oportunidade_em timestamptz,
  oportunidade_expira_em timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON wine.lista_espera TO wine_autenticado;
GRANT ALL ON wine.lista_espera TO wine_servico;

ALTER TABLE wine.lista_espera ENABLE ROW LEVEL SECURITY;

CREATE UNIQUE INDEX lista_espera_ativa_unica
  ON wine.lista_espera (horario_id, aluno_id)
  WHERE status IN ('aguardando','oportunidade_disponivel');

CREATE INDEX lista_espera_fila ON wine.lista_espera (horario_id, created_at);

CREATE POLICY "Aluno ve sua lista de espera"
  ON wine.lista_espera FOR SELECT TO wine_autenticado
  USING (aluno_id IN (SELECT a.id FROM wine.alunos a WHERE a.user_id = wine_auth.uid()) OR wine_privado.is_admin());

CREATE POLICY "Aluno entra na lista de espera"
  ON wine.lista_espera FOR INSERT TO wine_autenticado
  WITH CHECK (aluno_id IN (SELECT a.id FROM wine.alunos a WHERE a.user_id = wine_auth.uid()) OR wine_privado.is_admin());

CREATE POLICY "Aluno atualiza sua lista de espera"
  ON wine.lista_espera FOR UPDATE TO wine_autenticado
  USING (aluno_id IN (SELECT a.id FROM wine.alunos a WHERE a.user_id = wine_auth.uid()) OR wine_privado.is_admin())
  WITH CHECK (aluno_id IN (SELECT a.id FROM wine.alunos a WHERE a.user_id = wine_auth.uid()) OR wine_privado.is_admin());

CREATE POLICY "Admin remove lista de espera"
  ON wine.lista_espera FOR DELETE TO wine_autenticado
  USING (wine_privado.is_admin());

CREATE TRIGGER set_lista_espera_updated_at
  BEFORE UPDATE ON wine.lista_espera
  FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

-- Entrar na fila (somente se a turma estiver lotada e sem reserva confirmada)
CREATE OR REPLACE FUNCTION wine.entrar_lista_espera(p_horario_id uuid)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_aluno uuid;
  v_limite int;
  v_ocupadas int;
  v_id uuid;
BEGIN
  IF wine_auth.uid() IS NULL THEN RAISE EXCEPTION 'NOT_AUTHENTICATED'; END IF;
  v_aluno := wine.ensure_current_student();
  IF v_aluno IS NULL THEN RAISE EXCEPTION 'NO_STUDENT_RECORD'; END IF;

  SELECT limite_vagas INTO v_limite FROM wine.horarios WHERE id = p_horario_id AND cancelada = false;
  IF v_limite IS NULL THEN RAISE EXCEPTION 'CLASS_NOT_AVAILABLE'; END IF;

  IF EXISTS (SELECT 1 FROM wine.reservas r WHERE r.horario_id = p_horario_id AND r.aluno_id = v_aluno AND r.status = 'confirmada') THEN
    RAISE EXCEPTION 'ALREADY_BOOKED';
  END IF;

  SELECT count(*) INTO v_ocupadas FROM wine.reservas r WHERE r.horario_id = p_horario_id AND r.status = 'confirmada';
  IF v_ocupadas < v_limite THEN RAISE EXCEPTION 'CLASS_HAS_SPOTS'; END IF;

  SELECT id INTO v_id FROM wine.lista_espera
   WHERE horario_id = p_horario_id AND aluno_id = v_aluno
     AND status IN ('aguardando','oportunidade_disponivel');
  IF v_id IS NOT NULL THEN RETURN v_id; END IF;

  INSERT INTO wine.lista_espera (horario_id, aluno_id) VALUES (p_horario_id, v_aluno) RETURNING id INTO v_id;
  RETURN v_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION wine.entrar_lista_espera(uuid) FROM wine_anon, public;
GRANT EXECUTE ON FUNCTION wine.entrar_lista_espera(uuid) TO wine_autenticado;

CREATE OR REPLACE FUNCTION wine.sair_lista_espera(p_horario_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE v_aluno uuid;
BEGIN
  IF wine_auth.uid() IS NULL THEN RAISE EXCEPTION 'NOT_AUTHENTICATED'; END IF;
  SELECT a.id INTO v_aluno FROM wine.alunos a WHERE a.user_id = wine_auth.uid();
  IF v_aluno IS NULL THEN RETURN; END IF;
  UPDATE wine.lista_espera
     SET status = 'cancelado'
   WHERE horario_id = p_horario_id AND aluno_id = v_aluno
     AND status IN ('aguardando','oportunidade_disponivel');
END;
$$;

REVOKE EXECUTE ON FUNCTION wine.sair_lista_espera(uuid) FROM wine_anon, public;
GRANT EXECUTE ON FUNCTION wine.sair_lista_espera(uuid) TO wine_autenticado;

-- Ao liberar vaga (cancelamento), oferecer ao primeiro da fila; ao reservar, marcar como aceito
CREATE OR REPLACE FUNCTION wine.processar_lista_espera()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_limite int;
  v_ocupadas int;
  v_proximo uuid;
BEGIN
  IF TG_OP = 'INSERT' OR (TG_OP = 'UPDATE' AND NEW.status = 'confirmada' AND OLD.status <> 'confirmada') THEN
    UPDATE wine.lista_espera
       SET status = 'aceito'
     WHERE horario_id = NEW.horario_id AND aluno_id = NEW.aluno_id
       AND status IN ('aguardando','oportunidade_disponivel');
    RETURN NEW;
  END IF;

  IF TG_OP = 'UPDATE' AND NEW.status = 'cancelada' AND OLD.status <> 'cancelada' THEN
    SELECT limite_vagas INTO v_limite FROM wine.horarios WHERE id = NEW.horario_id;
    SELECT count(*) INTO v_ocupadas FROM wine.reservas r WHERE r.horario_id = NEW.horario_id AND r.status = 'confirmada';
    IF v_limite IS NOT NULL AND v_ocupadas < v_limite THEN
      UPDATE wine.lista_espera
         SET status = 'expirado'
       WHERE horario_id = NEW.horario_id
         AND status = 'oportunidade_disponivel'
         AND oportunidade_expira_em < now();

      IF NOT EXISTS (
        SELECT 1 FROM wine.lista_espera
         WHERE horario_id = NEW.horario_id AND status = 'oportunidade_disponivel'
      ) THEN
        SELECT id INTO v_proximo FROM wine.lista_espera
         WHERE horario_id = NEW.horario_id AND status = 'aguardando'
         ORDER BY created_at ASC LIMIT 1;
        IF v_proximo IS NOT NULL THEN
          UPDATE wine.lista_espera
             SET status = 'oportunidade_disponivel',
                 oportunidade_em = now(),
                 oportunidade_expira_em = now() + interval '2 hours'
           WHERE id = v_proximo;
        END IF;
      END IF;
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION wine.processar_lista_espera() FROM wine_anon, wine_autenticado, public;

DROP TRIGGER IF EXISTS trg_processar_lista_espera ON wine.reservas;
CREATE TRIGGER trg_processar_lista_espera
  AFTER INSERT OR UPDATE OF status ON wine.reservas
  FOR EACH ROW EXECUTE FUNCTION wine.processar_lista_espera();

