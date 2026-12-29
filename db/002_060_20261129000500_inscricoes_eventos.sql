-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20261129000500_inscricoes_eventos.sql. Não editar à mão.
-- Inscrição em eventos, como nas aulas: o admin define o limite de vagas
-- ao criar o evento e o aluno se inscreve (ou cancela) pelo app.

ALTER TABLE wine.eventos ADD COLUMN IF NOT EXISTS limite_vagas integer
  CHECK (limite_vagas IS NULL OR limite_vagas > 0);
ALTER TABLE wine.eventos ADD COLUMN IF NOT EXISTS inscricoes_abertas boolean NOT NULL DEFAULT true;
COMMENT ON COLUMN wine.eventos.limite_vagas IS 'Vagas do evento. NULL = sem limite.';

CREATE TABLE IF NOT EXISTS wine.evento_inscricoes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  evento_id uuid NOT NULL REFERENCES wine.eventos(id) ON DELETE CASCADE,
  aluno_id uuid NOT NULL REFERENCES wine.alunos(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'confirmada' CHECK (status IN ('confirmada', 'cancelada')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (evento_id, aluno_id)
);
CREATE INDEX IF NOT EXISTS evento_inscricoes_evento ON wine.evento_inscricoes (evento_id) WHERE status = 'confirmada';

DROP TRIGGER IF EXISTS trg_evento_inscricoes_updated ON wine.evento_inscricoes;
CREATE TRIGGER trg_evento_inscricoes_updated BEFORE UPDATE ON wine.evento_inscricoes
  FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

ALTER TABLE wine.evento_inscricoes ENABLE ROW LEVEL SECURITY;
GRANT SELECT, UPDATE, DELETE ON wine.evento_inscricoes TO wine_autenticado;
GRANT ALL ON wine.evento_inscricoes TO wine_servico;
REVOKE INSERT ON wine.evento_inscricoes FROM wine_autenticado, wine_anon;

-- Aluno vê as próprias inscrições; admin vê e gerencia todas.
DROP POLICY IF EXISTS evento_inscricoes_select ON wine.evento_inscricoes;
CREATE POLICY evento_inscricoes_select ON wine.evento_inscricoes
  FOR SELECT TO wine_autenticado
  USING (
    wine_privado.is_admin() OR wine_privado.is_admin_master()
    OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = aluno_id AND a.user_id = wine_auth.uid())
  );
DROP POLICY IF EXISTS evento_inscricoes_admin ON wine.evento_inscricoes;
CREATE POLICY evento_inscricoes_admin ON wine.evento_inscricoes
  FOR ALL TO wine_autenticado
  USING (wine_privado.is_admin() OR wine_privado.is_admin_master())
  WITH CHECK (wine_privado.is_admin() OR wine_privado.is_admin_master());

-- Vagas ocupadas por evento publicado (o aluno não vê quem são os outros, só o total).
CREATE OR REPLACE FUNCTION wine.eventos_ocupacao()
RETURNS TABLE (evento_id uuid, inscritos integer)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = wine
AS $$
  SELECT e.id, count(i.id)::integer
  FROM wine.eventos e
  LEFT JOIN wine.evento_inscricoes i ON i.evento_id = e.id AND i.status = 'confirmada'
  WHERE e.publicado OR wine_privado.is_admin() OR wine_privado.is_admin_master()
  GROUP BY e.id;
$$;
REVOKE ALL ON FUNCTION wine.eventos_ocupacao() FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.eventos_ocupacao() TO wine_autenticado;

-- Inscrição com trava: duas pessoas não pegam a última vaga ao mesmo tempo.
CREATE OR REPLACE FUNCTION wine.inscrever_evento(p_evento_id uuid)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_aluno_id uuid;
  v_ativo boolean;
  v_evento wine.eventos%ROWTYPE;
  v_inscritos integer;
  v_id uuid;
  v_status text;
BEGIN
  v_aluno_id := wine.ensure_current_student();
  IF v_aluno_id IS NULL THEN
    RAISE EXCEPTION 'EVENT_STUDENT_ONLY: apenas alunos podem se inscrever em eventos';
  END IF;
  SELECT a.ativo INTO v_ativo FROM wine.alunos a WHERE a.id = v_aluno_id;
  IF v_ativo IS NOT TRUE THEN
    RAISE EXCEPTION 'EVENT_STUDENT_INACTIVE: sua ficha está inativa. Fale com o estúdio';
  END IF;

  SELECT * INTO v_evento FROM wine.eventos WHERE id = p_evento_id FOR UPDATE;
  IF NOT FOUND OR NOT v_evento.publicado THEN
    RAISE EXCEPTION 'EVENT_NOT_FOUND: evento não encontrado';
  END IF;
  IF v_evento.data < wine.hoje_brasilia() THEN
    RAISE EXCEPTION 'EVENT_PAST: este evento já aconteceu';
  END IF;
  IF NOT v_evento.inscricoes_abertas THEN
    RAISE EXCEPTION 'EVENT_CLOSED: as inscrições deste evento estão encerradas';
  END IF;

  SELECT i.id, i.status INTO v_id, v_status
  FROM wine.evento_inscricoes i WHERE i.evento_id = p_evento_id AND i.aluno_id = v_aluno_id;
  IF v_status = 'confirmada' THEN
    RETURN v_id; -- já inscrito
  END IF;

  IF v_evento.limite_vagas IS NOT NULL THEN
    SELECT count(*) INTO v_inscritos FROM wine.evento_inscricoes
    WHERE evento_id = p_evento_id AND status = 'confirmada';
    IF v_inscritos >= v_evento.limite_vagas THEN
      RAISE EXCEPTION 'EVENT_FULL: as vagas deste evento esgotaram';
    END IF;
  END IF;

  IF v_id IS NOT NULL THEN
    UPDATE wine.evento_inscricoes SET status = 'confirmada', created_at = now() WHERE id = v_id;
  ELSE
    INSERT INTO wine.evento_inscricoes (evento_id, aluno_id) VALUES (p_evento_id, v_aluno_id)
    RETURNING id INTO v_id;
  END IF;
  RETURN v_id;
END;
$$;
REVOKE ALL ON FUNCTION wine.inscrever_evento(uuid) FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.inscrever_evento(uuid) TO wine_autenticado;

CREATE OR REPLACE FUNCTION wine.cancelar_inscricao_evento(p_evento_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_data date;
BEGIN
  SELECT e.data INTO v_data FROM wine.eventos e WHERE e.id = p_evento_id;
  IF v_data IS NULL THEN
    RAISE EXCEPTION 'EVENT_NOT_FOUND: evento não encontrado';
  END IF;
  IF v_data < wine.hoje_brasilia() THEN
    RAISE EXCEPTION 'EVENT_PAST: este evento já aconteceu';
  END IF;
  UPDATE wine.evento_inscricoes i SET status = 'cancelada'
  FROM wine.alunos a
  WHERE i.evento_id = p_evento_id AND i.aluno_id = a.id AND a.user_id = wine_auth.uid()
    AND i.status = 'confirmada';
END;
$$;
REVOKE ALL ON FUNCTION wine.cancelar_inscricao_evento(uuid) FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.cancelar_inscricao_evento(uuid) TO wine_autenticado;

