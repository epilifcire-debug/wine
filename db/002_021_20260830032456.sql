-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260830032456_5ad3e801-e1bf-4215-8d65-fffe0520da30.sql. Não editar à mão.
CREATE TYPE wine.plano_evento AS ENUM ('contratacao','renovacao','upgrade','downgrade','cancelamento','reativacao');
CREATE TYPE wine.contrato_status AS ENUM ('ativo','proximo_vencimento','vencido','cancelado');

CREATE TABLE wine.plano_historico (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  aluno_id uuid NOT NULL REFERENCES wine.alunos(id) ON DELETE CASCADE,
  plano_anterior_id uuid REFERENCES wine.planos(id),
  plano_novo_id uuid REFERENCES wine.planos(id),
  tipo wine.plano_evento NOT NULL,
  responsavel_user_id uuid REFERENCES wine_auth.users(id),
  observacao text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON wine.plano_historico TO wine_autenticado;
GRANT ALL ON wine.plano_historico TO wine_servico;
ALTER TABLE wine.plano_historico ENABLE ROW LEVEL SECURITY;
CREATE POLICY historico_select_own_or_admin ON wine.plano_historico FOR SELECT TO wine_autenticado
  USING (wine_privado.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = plano_historico.aluno_id AND a.user_id = wine_auth.uid()));
CREATE POLICY historico_insert_admin ON wine.plano_historico FOR INSERT TO wine_autenticado
  WITH CHECK (wine_privado.is_admin());

CREATE TABLE wine.aluno_planos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  aluno_id uuid NOT NULL REFERENCES wine.alunos(id) ON DELETE CASCADE,
  plano_id uuid REFERENCES wine.planos(id),
  data_inicio date NOT NULL DEFAULT CURRENT_DATE,
  data_fim date,
  proximo_vencimento date,
  valor_centavos integer NOT NULL DEFAULT 0,
  status wine.contrato_status NOT NULL DEFAULT 'ativo',
  observacao text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX aluno_planos_aluno_idx ON wine.aluno_planos(aluno_id, data_inicio DESC);
GRANT SELECT, INSERT, UPDATE, DELETE ON wine.aluno_planos TO wine_autenticado;
GRANT ALL ON wine.aluno_planos TO wine_servico;
ALTER TABLE wine.aluno_planos ENABLE ROW LEVEL SECURITY;
CREATE POLICY contratos_select_own_or_admin ON wine.aluno_planos FOR SELECT TO wine_autenticado
  USING (wine_privado.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = aluno_planos.aluno_id AND a.user_id = wine_auth.uid()));
CREATE POLICY contratos_write_admin ON wine.aluno_planos FOR ALL TO wine_autenticado
  USING (wine_privado.is_admin()) WITH CHECK (wine_privado.is_admin());
CREATE TRIGGER trg_aluno_planos_updated BEFORE UPDATE ON wine.aluno_planos
  FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

CREATE OR REPLACE FUNCTION wine.log_plano_change()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = wine AS $$
DECLARE v_old integer; v_new integer; v_tipo wine.plano_evento;
BEGIN
  IF TG_OP = 'UPDATE' AND OLD.plano_id IS NOT DISTINCT FROM NEW.plano_id THEN RETURN NEW; END IF;
  IF NEW.plano_id IS NULL AND TG_OP = 'INSERT' THEN RETURN NEW; END IF;

  SELECT preco_centavos INTO v_old FROM wine.planos WHERE id = (CASE WHEN TG_OP='UPDATE' THEN OLD.plano_id ELSE NULL END);
  SELECT preco_centavos INTO v_new FROM wine.planos WHERE id = NEW.plano_id;

  IF NEW.plano_id IS NULL THEN v_tipo := 'cancelamento';
  ELSIF TG_OP = 'INSERT' OR OLD.plano_id IS NULL THEN v_tipo := 'contratacao';
  ELSIF COALESCE(v_new,0) > COALESCE(v_old,0) THEN v_tipo := 'upgrade';
  ELSIF COALESCE(v_new,0) < COALESCE(v_old,0) THEN v_tipo := 'downgrade';
  ELSE v_tipo := 'renovacao';
  END IF;

  INSERT INTO wine.plano_historico (aluno_id, plano_anterior_id, plano_novo_id, tipo, responsavel_user_id)
  VALUES (NEW.id, CASE WHEN TG_OP='UPDATE' THEN OLD.plano_id ELSE NULL END, NEW.plano_id, v_tipo, wine_auth.uid());
  RETURN NEW;
END; $$;
REVOKE EXECUTE ON FUNCTION wine.log_plano_change() FROM wine_anon, wine_autenticado;

CREATE TRIGGER trg_log_plano_change AFTER INSERT OR UPDATE OF plano_id ON wine.alunos
  FOR EACH ROW EXECUTE FUNCTION wine.log_plano_change();
