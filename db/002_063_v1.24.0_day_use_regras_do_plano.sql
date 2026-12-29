-- GERADO por scripts/gerar-schema.mjs a partir de supabase/pendente/v1.24.0_day_use_regras_do_plano.sql. Não editar à mão.
-- Wine Barbell Club v1.24.0 — SQL pendente (rodar no SQL Editor do Supabase).
-- Só troca a regra da reserva; não apaga nem altera nenhum registro.
-- Corrige: Day Use comprado de um plano com dias/turmas definidos liberava qualquer aula.
-- Base: função check_limite_semanal da migração 20261127000200_renovacao_antecipada.sql
-- (a versão mais recente no repositório), com só o trecho do Day Use alterado.

CREATE OR REPLACE FUNCTION wine.check_limite_semanal()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine, pg_temp
AS $function$
DECLARE
  v_plano wine.planos%ROWTYPE;
  v_plano_id uuid;
  v_data date; v_modalidade uuid; v_ini date; v_ini_mes date; v_dow smallint;
  v_count integer; v_venc date; v_inicio date;
  v_day_use uuid; v_plano_ok boolean := false; v_contrato_ok boolean := false;
  v_motivo text;
BEGIN
  IF NEW.status <> 'confirmada' THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.status = 'confirmada' THEN RETURN NEW; END IF;

  SELECT h.data, h.modalidade_id INTO v_data, v_modalidade
  FROM wine.horarios h WHERE h.id = NEW.horario_id;
  v_data := COALESCE(v_data, wine.hoje_brasilia());
  v_dow := extract(isodow FROM v_data)::smallint;
  v_ini := date_trunc('week', v_data::timestamp)::date;
  v_ini_mes := date_trunc('month', v_data::timestamp)::date;

  -- Ordem fixa (mês, depois semana) para não travar entre duas reservas simultâneas.
  PERFORM pg_advisory_xact_lock(hashtextextended(NEW.aluno_id::text || ':m:' || v_ini_mes::text, 0));
  PERFORM pg_advisory_xact_lock(hashtextextended(NEW.aluno_id::text || ':' || v_ini::text, 0));

  SELECT a.plano_id INTO v_plano_id FROM wine.alunos a WHERE a.id = NEW.aluno_id;
  IF v_plano_id IS NOT NULL THEN
    SELECT * INTO v_plano FROM wine.planos p WHERE p.id = v_plano_id;
    SELECT COALESCE(ap.proximo_vencimento, ap.data_fim), ap.data_inicio INTO v_venc, v_inicio
    FROM wine.aluno_planos ap
    WHERE ap.aluno_id = NEW.aluno_id AND ap.plano_id = v_plano_id
      AND ap.status IN ('ativo', 'proximo_vencimento', 'vencido')
    -- Prefere o contrato que cobre a data da aula (renovação antecipada tem dois contratos).
    ORDER BY (COALESCE(ap.data_inicio, '-infinity'::date) <= v_data
              AND COALESCE(ap.proximo_vencimento, ap.data_fim) >= v_data) DESC,
             ap.data_inicio DESC NULLS LAST, ap.created_at DESC LIMIT 1;
    v_contrato_ok := FOUND;

    IF v_plano.ativo IS true AND v_contrato_ok AND v_venc IS NOT NULL
       AND v_venc >= v_data AND (v_inicio IS NULL OR v_inicio <= v_data) THEN
      IF v_dow = ANY (COALESCE(v_plano.dias_acesso_livre, '{}'))
         AND NOT (v_dow = ANY (COALESCE(v_plano.dias_permitidos, '{}'))) THEN
        v_motivo := 'FREE';
      ELSIF cardinality(v_plano.dias_permitidos) > 0
         AND NOT (v_dow = ANY (v_plano.dias_permitidos)) THEN
        v_motivo := 'DAY';
      ELSIF cardinality(v_plano.modalidades_permitidas) > 0
         AND NOT (v_modalidade = ANY (v_plano.modalidades_permitidas)) THEN
        v_motivo := 'CLASS';
      ELSIF v_plano.ilimitado THEN
        v_plano_ok := true;
      ELSE
        IF v_plano.limite_semanal IS NOT NULL THEN
          SELECT count(*) INTO v_count
          FROM wine.reservas r JOIN wine.horarios h ON h.id = r.horario_id
          WHERE r.aluno_id = NEW.aluno_id AND r.status = 'confirmada' AND r.id <> NEW.id
            AND h.cancelada = false AND h.data >= v_ini AND h.data < v_ini + 7
            AND NOT EXISTS (SELECT 1 FROM wine.day_uses d WHERE d.reserva_id = r.id);
          IF v_count >= v_plano.limite_semanal THEN v_motivo := 'WEEK'; END IF;
        END IF;
        IF v_motivo IS NULL AND v_plano.limite_mensal IS NOT NULL THEN
          SELECT count(*) INTO v_count
          FROM wine.reservas r JOIN wine.horarios h ON h.id = r.horario_id
          WHERE r.aluno_id = NEW.aluno_id AND r.status = 'confirmada' AND r.id <> NEW.id
            AND h.cancelada = false AND h.data >= v_ini_mes
            AND h.data < (v_ini_mes + interval '1 month')::date
            AND NOT EXISTS (SELECT 1 FROM wine.day_uses d WHERE d.reserva_id = r.id);
          IF v_count >= v_plano.limite_mensal THEN v_motivo := 'MONTH'; END IF;
        END IF;
        IF v_motivo IS NULL THEN v_plano_ok := true; END IF;
      END IF;
    END IF;
  END IF;

  IF v_plano_ok THEN RETURN NEW; END IF;

  -- Fora da regra do plano: um Day Use disponível ainda libera a aula.
  UPDATE wine.day_uses d SET status = 'vencido'
  WHERE d.aluno_id = NEW.aluno_id AND d.status = 'disponivel'
    AND d.validade IS NOT NULL AND d.validade < wine.hoje_brasilia();
  -- v1.24.0: o Day Use só vale nos dias e turmas que o plano dele permite
  -- (Day Use sem plano ou com plano sem restrição continua valendo para qualquer aula).
  SELECT d.id INTO v_day_use FROM wine.day_uses d
  LEFT JOIN wine.planos dp ON dp.id = d.plano_id
  WHERE d.aluno_id = NEW.aluno_id AND d.status = 'disponivel'
    AND (d.validade IS NULL OR d.validade >= v_data)
    AND (dp.id IS NULL OR cardinality(COALESCE(dp.dias_permitidos, '{}')) = 0
         OR v_dow = ANY (dp.dias_permitidos))
    AND (dp.id IS NULL OR cardinality(COALESCE(dp.modalidades_permitidas, '{}')) = 0
         OR v_modalidade = ANY (dp.modalidades_permitidas))
  ORDER BY d.validade NULLS LAST, d.created_at LIMIT 1 FOR UPDATE OF d;
  IF v_day_use IS NOT NULL THEN
    UPDATE wine.day_uses SET status = 'reservado', reserva_id = NEW.id, utilizado_em = now() WHERE id = v_day_use;
    RETURN NEW;
  END IF;

  IF v_plano_id IS NULL OR v_plano.ativo IS DISTINCT FROM true OR NOT v_contrato_ok THEN
    RAISE EXCEPTION 'NO_ACTIVE_PLAN: Você ainda não possui um plano ativo. Escolha um plano ou compre um Day Use para reservar sua aula.';
  END IF;
  IF v_venc IS NULL OR v_venc < v_data THEN
    RAISE EXCEPTION 'PLAN_EXPIRED: Seu plano vence antes da data desta aula. Renove seu plano para reservar.';
  END IF;
  IF v_inicio IS NOT NULL AND v_inicio > v_data THEN
    RAISE EXCEPTION 'PLAN_NOT_STARTED: Seu plano ainda não começou na data desta aula.';
  END IF;
  IF v_motivo = 'FREE' THEN
    RAISE EXCEPTION 'PLAN_FREE_ACCESS_DAY: Neste dia seu plano tem acesso livre para treino de força, sem reserva de aula.';
  END IF;
  IF v_motivo = 'DAY' THEN
    RAISE EXCEPTION 'PLAN_DAY_NOT_ALLOWED: Seu plano não libera aulas neste dia da semana.';
  END IF;
  IF v_motivo = 'CLASS' THEN
    RAISE EXCEPTION 'PLAN_CLASS_NOT_ALLOWED: Seu plano não libera esta turma.';
  END IF;
  IF v_motivo = 'MONTH' THEN
    RAISE EXCEPTION 'MONTHLY_PLAN_LIMIT_REACHED: Seu plano permite até % aula(s) por mês. Para realizar mais aulas, faça upgrade do seu plano ou compre um Day Use.', v_plano.limite_mensal;
  END IF;
  RAISE EXCEPTION 'WEEKLY_PLAN_LIMIT_REACHED: Seu plano permite até % aula(s) por semana. Para realizar mais aulas, faça upgrade do seu plano ou compre um Day Use.', v_plano.limite_semanal;
END;
$function$;
REVOKE ALL ON FUNCTION wine.check_limite_semanal() FROM PUBLIC, wine_anon, wine_autenticado;

