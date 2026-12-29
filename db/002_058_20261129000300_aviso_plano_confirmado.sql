-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20261129000300_aviso_plano_confirmado.sql. Não editar à mão.
-- Aviso ao ALUNO quando o pagamento é confirmado e o plano fica ativo
-- (pagamento presencial registrado pelo admin ou ativação manual em Financeiro).
-- Vai pela mesma fila do bot (whatsapp_avisos_admin), tipo 'plano_confirmado';
-- esse tipo é enviado só ao aluno, não à administração.

ALTER TABLE wine.whatsapp_avisos_admin DROP CONSTRAINT IF EXISTS whatsapp_avisos_admin_tipo_check;
ALTER TABLE wine.whatsapp_avisos_admin ADD CONSTRAINT whatsapp_avisos_admin_tipo_check
  CHECK (tipo IN ('novo_cadastro', 'plano_escolhido', 'plano_confirmado'));

ALTER TABLE wine.whatsapp_avisos_admin ADD COLUMN IF NOT EXISTS data_inicio date;
ALTER TABLE wine.whatsapp_avisos_admin ADD COLUMN IF NOT EXISTS data_fim date;

-- Um aviso de confirmação por contrato.
CREATE UNIQUE INDEX IF NOT EXISTS whatsapp_avisos_admin_confirmado_unico
  ON wine.whatsapp_avisos_admin (referencia_id) WHERE tipo = 'plano_confirmado';

CREATE OR REPLACE FUNCTION wine.aviso_whatsapp_plano_confirmado()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_nome text;
  v_telefone text;
  v_ativo boolean;
  v_plano text;
BEGIN
  IF NOT (OLD.status = 'aguardando_pagamento' AND NEW.status = 'ativo') THEN
    RETURN NEW;
  END IF;

  SELECT a.nome, a.telefone, a.ativo INTO v_nome, v_telefone, v_ativo
  FROM wine.alunos a WHERE a.id = NEW.aluno_id;
  IF v_ativo IS NOT TRUE OR nullif(trim(v_telefone), '') IS NULL THEN
    RETURN NEW;
  END IF;
  SELECT p.nome INTO v_plano FROM wine.planos p WHERE p.id = NEW.plano_id;

  INSERT INTO wine.whatsapp_avisos_admin
    (tipo, aluno_id, referencia_id, nome, telefone, plano, valor_centavos, data_inicio, data_fim)
  VALUES
    ('plano_confirmado', NEW.aluno_id, NEW.id, v_nome, v_telefone, v_plano,
     nullif(NEW.valor_centavos, 0), NEW.data_inicio, COALESCE(NEW.proximo_vencimento, NEW.data_fim))
  ON CONFLICT DO NOTHING;
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RAISE WARNING 'aviso_whatsapp_plano_confirmado: %', SQLERRM;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION wine.aviso_whatsapp_plano_confirmado() FROM PUBLIC, wine_anon, wine_autenticado;

DROP TRIGGER IF EXISTS trg_aviso_whatsapp_plano_confirmado ON wine.aluno_planos;
CREATE TRIGGER trg_aviso_whatsapp_plano_confirmado
  AFTER UPDATE OF status ON wine.aluno_planos
  FOR EACH ROW EXECUTE FUNCTION wine.aviso_whatsapp_plano_confirmado();

