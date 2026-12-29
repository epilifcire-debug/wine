-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260801035958_400e1f3b-c18b-436d-a044-9ac6fd94cb17.sql. Não editar à mão.
CREATE OR REPLACE FUNCTION wine.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO wine
AS $function$
DECLARE v_nome text;
BEGIN
  v_nome := COALESCE(NEW.raw_user_meta_data->>'nome', NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1));
  INSERT INTO wine.profiles (id, nome, foto_url)
    VALUES (NEW.id, v_nome, NEW.raw_user_meta_data->>'avatar_url')
    ON CONFLICT (id) DO NOTHING;

  INSERT INTO wine.user_roles (user_id, role) VALUES (NEW.id, 'aluno')
    ON CONFLICT (user_id, role) DO NOTHING;

  INSERT INTO wine.alunos (user_id, nome, email) VALUES (NEW.id, v_nome, NEW.email)
    ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END; $function$;

DROP TRIGGER IF EXISTS on_auth_user_created ON wine_auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON wine_auth.users
  FOR EACH ROW EXECUTE FUNCTION wine.handle_new_user();

DROP POLICY IF EXISTS sensiveis_select_own ON wine.alunos_sensiveis;
CREATE POLICY sensiveis_select_own ON wine.alunos_sensiveis
  FOR SELECT TO wine_autenticado
  USING (EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = alunos_sensiveis.aluno_id AND a.user_id = wine_auth.uid()));

DROP POLICY IF EXISTS sensiveis_insert_own ON wine.alunos_sensiveis;
CREATE POLICY sensiveis_insert_own ON wine.alunos_sensiveis
  FOR INSERT TO wine_autenticado
  WITH CHECK (EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = alunos_sensiveis.aluno_id AND a.user_id = wine_auth.uid()));

DROP POLICY IF EXISTS sensiveis_update_own ON wine.alunos_sensiveis;
CREATE POLICY sensiveis_update_own ON wine.alunos_sensiveis
  FOR UPDATE TO wine_autenticado
  USING (EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = alunos_sensiveis.aluno_id AND a.user_id = wine_auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = alunos_sensiveis.aluno_id AND a.user_id = wine_auth.uid()));

GRANT SELECT, INSERT, UPDATE, DELETE ON wine.alunos_sensiveis TO wine_autenticado;
GRANT ALL ON wine.alunos_sensiveis TO wine_servico;

DROP TRIGGER IF EXISTS trg_sync_mascarados ON wine.alunos_sensiveis;
CREATE TRIGGER trg_sync_mascarados
  AFTER INSERT OR UPDATE ON wine.alunos_sensiveis
  FOR EACH ROW EXECUTE FUNCTION wine.sync_mascarados();

DROP TRIGGER IF EXISTS trg_check_vagas ON wine.reservas;
CREATE TRIGGER trg_check_vagas
  BEFORE INSERT OR UPDATE ON wine.reservas
  FOR EACH ROW EXECUTE FUNCTION wine.check_vagas();

DROP TRIGGER IF EXISTS trg_alunos_updated ON wine.alunos;
CREATE TRIGGER trg_alunos_updated BEFORE UPDATE ON wine.alunos
  FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();
