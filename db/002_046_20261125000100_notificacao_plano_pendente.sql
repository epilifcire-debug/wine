-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20261125000100_notificacao_plano_pendente.sql. Não editar à mão.
-- Avisa o admin quando um aluno seleciona um plano (fica aguardando pagamento).
-- A notificação usa tipo 'admin_plano_pendente' e só o admin pode lê-la.

CREATE OR REPLACE FUNCTION wine.notificar_plano_pendente()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_aluno text;
  v_plano text;
BEGIN
  IF NEW.status <> 'aguardando_pagamento' THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'UPDATE' AND OLD.plano_id IS NOT DISTINCT FROM NEW.plano_id THEN
    RETURN NEW;
  END IF;

  SELECT a.nome INTO v_aluno FROM wine.alunos a WHERE a.id = NEW.aluno_id;
  SELECT p.nome INTO v_plano FROM wine.planos p WHERE p.id = NEW.plano_id;

  INSERT INTO wine.notificacoes (titulo, mensagem, tipo)
  VALUES (
    'Novo plano aguardando pagamento',
    coalesce(v_aluno, 'Um aluno') || ' escolheu o plano ' || coalesce(v_plano, '') || '. Confirme o pagamento em Financeiro.',
    'admin_plano_pendente'
  );
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_notificar_plano_pendente ON wine.aluno_planos;
CREATE TRIGGER trg_notificar_plano_pendente
  AFTER INSERT OR UPDATE OF plano_id, status ON wine.aluno_planos
  FOR EACH ROW EXECUTE FUNCTION wine.notificar_plano_pendente();

-- Notificações de admin ficam ocultas para alunos.
DROP POLICY IF EXISTS "notificacoes_select_auth" ON wine.notificacoes;
CREATE POLICY "notificacoes_select_auth" ON wine.notificacoes
  FOR SELECT TO wine_autenticado
  USING (wine_privado.is_admin() OR tipo NOT LIKE 'admin\_%');

-- Realtime para o popup do admin.
DO $$
BEGIN
-- (Realtime removido)
EXCEPTION WHEN duplicate_object THEN
  NULL;
END;
$$;

