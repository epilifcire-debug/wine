-- GERADO por scripts/gerar-schema.mjs a partir de supabase/. Não editar à mão.

-- ===== supabase/migrations/20260730115550_89b76db9-6aaf-49c7-8b46-8f4e6153fe52.sql
-- ROLES
CREATE TYPE wine.app_role AS ENUM ('admin', 'aluno');

CREATE TABLE wine.profiles (
  id uuid PRIMARY KEY REFERENCES wine_auth.users(id) ON DELETE CASCADE,
  nome text NOT NULL DEFAULT '',
  telefone text,
  foto_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON wine.profiles TO wine_autenticado;
GRANT ALL ON wine.profiles TO wine_servico;
ALTER TABLE wine.profiles ENABLE ROW LEVEL SECURITY;

CREATE TABLE wine.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES wine_auth.users(id) ON DELETE CASCADE,
  role wine.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON wine.user_roles TO wine_autenticado;
GRANT ALL ON wine.user_roles TO wine_servico;
ALTER TABLE wine.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION wine.has_role(_user_id uuid, _role wine.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = wine AS $$
  SELECT EXISTS (SELECT 1 FROM wine.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE OR REPLACE FUNCTION wine.is_admin()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = wine AS $$
  SELECT wine.has_role(wine_auth.uid(), 'admin')
$$;

CREATE POLICY "profiles_select_own_or_admin" ON wine.profiles FOR SELECT TO wine_autenticado
  USING (id = wine_auth.uid() OR wine.is_admin());
CREATE POLICY "profiles_update_own_or_admin" ON wine.profiles FOR UPDATE TO wine_autenticado
  USING (id = wine_auth.uid() OR wine.is_admin()) WITH CHECK (id = wine_auth.uid() OR wine.is_admin());
CREATE POLICY "profiles_insert_own" ON wine.profiles FOR INSERT TO wine_autenticado
  WITH CHECK (id = wine_auth.uid() OR wine.is_admin());

CREATE POLICY "user_roles_select_own_or_admin" ON wine.user_roles FOR SELECT TO wine_autenticado
  USING (user_id = wine_auth.uid() OR wine.is_admin());

-- updated_at helper
CREATE OR REPLACE FUNCTION wine.set_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = wine AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

CREATE TRIGGER trg_profiles_updated BEFORE UPDATE ON wine.profiles
  FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

-- ALUNOS
CREATE TABLE wine.alunos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid UNIQUE REFERENCES wine_auth.users(id) ON DELETE SET NULL,
  nome text NOT NULL,
  telefone text,
  email text,
  endereco text,
  contato_emergencia text,
  observacoes text,
  foto_url text,
  ativo boolean NOT NULL DEFAULT true,
  cpf_mascarado text,
  nascimento_mascarado text,
  -- extensibilidade futura
  plano_id uuid,
  whatsapp_optin boolean NOT NULL DEFAULT false,
  google_calendar_id text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON wine.alunos TO wine_autenticado;
GRANT ALL ON wine.alunos TO wine_servico;
ALTER TABLE wine.alunos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "alunos_select_own_or_admin" ON wine.alunos FOR SELECT TO wine_autenticado
  USING (user_id = wine_auth.uid() OR wine.is_admin());
CREATE POLICY "alunos_update_own_or_admin" ON wine.alunos FOR UPDATE TO wine_autenticado
  USING (user_id = wine_auth.uid() OR wine.is_admin()) WITH CHECK (user_id = wine_auth.uid() OR wine.is_admin());
CREATE POLICY "alunos_insert_admin_or_self" ON wine.alunos FOR INSERT TO wine_autenticado
  WITH CHECK (wine.is_admin() OR user_id = wine_auth.uid());
CREATE POLICY "alunos_delete_admin" ON wine.alunos FOR DELETE TO wine_autenticado
  USING (wine.is_admin());
CREATE TRIGGER trg_alunos_updated BEFORE UPDATE ON wine.alunos
  FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

-- DADOS SENSIVEIS (somente admin)
CREATE TABLE wine.alunos_sensiveis (
  aluno_id uuid PRIMARY KEY REFERENCES wine.alunos(id) ON DELETE CASCADE,
  cpf text,
  data_nascimento date,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON wine.alunos_sensiveis TO wine_autenticado;
GRANT ALL ON wine.alunos_sensiveis TO wine_servico;
ALTER TABLE wine.alunos_sensiveis ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sensiveis_admin_only" ON wine.alunos_sensiveis FOR ALL TO wine_autenticado
  USING (wine.is_admin()) WITH CHECK (wine.is_admin());
CREATE TRIGGER trg_sensiveis_updated BEFORE UPDATE ON wine.alunos_sensiveis
  FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

-- mantem versoes mascaradas na tabela publica
CREATE OR REPLACE FUNCTION wine.sync_mascarados()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = wine AS $$
BEGIN
  UPDATE wine.alunos SET
    cpf_mascarado = CASE WHEN NEW.cpf IS NULL OR NEW.cpf = '' THEN NULL ELSE '***.000.000-**' END,
    nascimento_mascarado = CASE WHEN NEW.data_nascimento IS NULL THEN NULL ELSE '00/00/*****' END
  WHERE id = NEW.aluno_id;
  RETURN NEW;
END; $$;
CREATE TRIGGER trg_sync_mascarados AFTER INSERT OR UPDATE ON wine.alunos_sensiveis
  FOR EACH ROW EXECUTE FUNCTION wine.sync_mascarados();

-- MODALIDADES
CREATE TABLE wine.modalidades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  descricao text,
  o_que_e text,
  como_funciona text,
  beneficios text,
  exercicios text,
  video_youtube_url text,
  galeria_imagens text[] NOT NULL DEFAULT '{}',
  cor text,
  ativo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON wine.modalidades TO wine_autenticado;
GRANT ALL ON wine.modalidades TO wine_servico;
ALTER TABLE wine.modalidades ENABLE ROW LEVEL SECURITY;
CREATE POLICY "modalidades_select_auth" ON wine.modalidades FOR SELECT TO wine_autenticado USING (true);
CREATE POLICY "modalidades_write_admin" ON wine.modalidades FOR ALL TO wine_autenticado
  USING (wine.is_admin()) WITH CHECK (wine.is_admin());
CREATE TRIGGER trg_modalidades_updated BEFORE UPDATE ON wine.modalidades
  FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

-- HORARIOS
CREATE TABLE wine.horarios (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  modalidade_id uuid NOT NULL REFERENCES wine.modalidades(id) ON DELETE CASCADE,
  instrutor text NOT NULL,
  data date NOT NULL,
  horario time NOT NULL,
  limite_vagas integer NOT NULL DEFAULT 10 CHECK (limite_vagas > 0),
  observacoes text,
  cancelada boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON wine.horarios TO wine_autenticado;
GRANT ALL ON wine.horarios TO wine_servico;
ALTER TABLE wine.horarios ENABLE ROW LEVEL SECURITY;
CREATE POLICY "horarios_select_auth" ON wine.horarios FOR SELECT TO wine_autenticado USING (true);
CREATE POLICY "horarios_write_admin" ON wine.horarios FOR ALL TO wine_autenticado
  USING (wine.is_admin()) WITH CHECK (wine.is_admin());
CREATE TRIGGER trg_horarios_updated BEFORE UPDATE ON wine.horarios
  FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

-- RESERVAS
CREATE TYPE wine.reserva_status AS ENUM ('confirmada', 'cancelada');
CREATE TABLE wine.reservas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  aluno_id uuid NOT NULL REFERENCES wine.alunos(id) ON DELETE CASCADE,
  horario_id uuid NOT NULL REFERENCES wine.horarios(id) ON DELETE CASCADE,
  status wine.reserva_status NOT NULL DEFAULT 'confirmada',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (aluno_id, horario_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON wine.reservas TO wine_autenticado;
GRANT ALL ON wine.reservas TO wine_servico;
ALTER TABLE wine.reservas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reservas_select_own_or_admin" ON wine.reservas FOR SELECT TO wine_autenticado
  USING (wine.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = reservas.aluno_id AND a.user_id = wine_auth.uid()));
CREATE POLICY "reservas_insert_own_or_admin" ON wine.reservas FOR INSERT TO wine_autenticado
  WITH CHECK (wine.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = reservas.aluno_id AND a.user_id = wine_auth.uid()));
CREATE POLICY "reservas_update_own_or_admin" ON wine.reservas FOR UPDATE TO wine_autenticado
  USING (wine.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = reservas.aluno_id AND a.user_id = wine_auth.uid()))
  WITH CHECK (wine.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = reservas.aluno_id AND a.user_id = wine_auth.uid()));
CREATE POLICY "reservas_delete_own_or_admin" ON wine.reservas FOR DELETE TO wine_autenticado
  USING (wine.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = reservas.aluno_id AND a.user_id = wine_auth.uid()));
CREATE TRIGGER trg_reservas_updated BEFORE UPDATE ON wine.reservas
  FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

-- bloqueia reserva sem vaga (sem lista de espera)
CREATE OR REPLACE FUNCTION wine.check_vagas()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = wine AS $$
DECLARE v_limite integer; v_ocupadas integer;
BEGIN
  IF NEW.status <> 'confirmada' THEN RETURN NEW; END IF;
  SELECT limite_vagas INTO v_limite FROM wine.horarios WHERE id = NEW.horario_id;
  SELECT count(*) INTO v_ocupadas FROM wine.reservas
    WHERE horario_id = NEW.horario_id AND status = 'confirmada' AND id <> COALESCE(NEW.id, gen_random_uuid());
  IF v_ocupadas >= v_limite THEN
    RAISE EXCEPTION 'Turma lotada: não há vagas disponíveis para este horário.';
  END IF;
  RETURN NEW;
END; $$;
CREATE TRIGGER trg_check_vagas BEFORE INSERT OR UPDATE ON wine.reservas
  FOR EACH ROW EXECUTE FUNCTION wine.check_vagas();

-- contagem publica de vagas (para alunos verem lotação)
CREATE OR REPLACE FUNCTION wine.vagas_ocupadas(_horario_id uuid)
RETURNS integer LANGUAGE sql STABLE SECURITY DEFINER SET search_path = wine AS $$
  SELECT count(*)::int FROM wine.reservas WHERE horario_id = _horario_id AND status = 'confirmada'
$$;

-- TREINOS (WOD)
CREATE TABLE wine.treinos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  modalidade_id uuid NOT NULL REFERENCES wine.modalidades(id) ON DELETE CASCADE,
  nome text NOT NULL,
  data date NOT NULL DEFAULT current_date,
  objetivo text,
  exercicios text,
  series text,
  repeticoes text,
  tempo text,
  observacoes text,
  video_youtube_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON wine.treinos TO wine_autenticado;
GRANT ALL ON wine.treinos TO wine_servico;
ALTER TABLE wine.treinos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "treinos_select_auth" ON wine.treinos FOR SELECT TO wine_autenticado USING (true);
CREATE POLICY "treinos_write_admin" ON wine.treinos FOR ALL TO wine_autenticado
  USING (wine.is_admin()) WITH CHECK (wine.is_admin());
CREATE TRIGGER trg_treinos_updated BEFORE UPDATE ON wine.treinos
  FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

-- BIBLIOTECA TECNICA
CREATE TABLE wine.exercicios_biblioteca (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  categoria text,
  explicacao text,
  dicas text,
  erros_comuns text,
  video_youtube_url text,
  imagem_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON wine.exercicios_biblioteca TO wine_autenticado;
GRANT ALL ON wine.exercicios_biblioteca TO wine_servico;
ALTER TABLE wine.exercicios_biblioteca ENABLE ROW LEVEL SECURITY;
CREATE POLICY "biblioteca_select_auth" ON wine.exercicios_biblioteca FOR SELECT TO wine_autenticado USING (true);
CREATE POLICY "biblioteca_write_admin" ON wine.exercicios_biblioteca FOR ALL TO wine_autenticado
  USING (wine.is_admin()) WITH CHECK (wine.is_admin());
CREATE TRIGGER trg_biblioteca_updated BEFORE UPDATE ON wine.exercicios_biblioteca
  FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

-- CHECKIN CODIGOS
CREATE TABLE wine.checkin_codigos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo text NOT NULL UNIQUE,
  horario_id uuid REFERENCES wine.horarios(id) ON DELETE CASCADE,
  valido_ate timestamptz NOT NULL DEFAULT (now() + interval '3 hours'),
  ativo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON wine.checkin_codigos TO wine_autenticado;
GRANT ALL ON wine.checkin_codigos TO wine_servico;
ALTER TABLE wine.checkin_codigos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "codigos_admin_all" ON wine.checkin_codigos FOR ALL TO wine_autenticado
  USING (wine.is_admin()) WITH CHECK (wine.is_admin());

-- PRESENCAS
CREATE TABLE wine.presencas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  aluno_id uuid NOT NULL REFERENCES wine.alunos(id) ON DELETE CASCADE,
  horario_id uuid REFERENCES wine.horarios(id) ON DELETE SET NULL,
  codigo_id uuid REFERENCES wine.checkin_codigos(id) ON DELETE SET NULL,
  data_checkin timestamptz NOT NULL DEFAULT now(),
  UNIQUE (aluno_id, horario_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON wine.presencas TO wine_autenticado;
GRANT ALL ON wine.presencas TO wine_servico;
ALTER TABLE wine.presencas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "presencas_select_own_or_admin" ON wine.presencas FOR SELECT TO wine_autenticado
  USING (wine.is_admin() OR EXISTS (SELECT 1 FROM wine.alunos a WHERE a.id = presencas.aluno_id AND a.user_id = wine_auth.uid()));
CREATE POLICY "presencas_write_admin" ON wine.presencas FOR ALL TO wine_autenticado
  USING (wine.is_admin()) WITH CHECK (wine.is_admin());

-- funcao de check-in por codigo digitado
CREATE OR REPLACE FUNCTION wine.fazer_checkin(_codigo text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = wine AS $$
DECLARE v_cod wine.checkin_codigos%ROWTYPE; v_aluno uuid;
BEGIN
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
GRANT EXECUTE ON FUNCTION wine.fazer_checkin(text) TO wine_autenticado;

-- NOTIFICACOES
CREATE TABLE wine.notificacoes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo text NOT NULL,
  mensagem text NOT NULL,
  tipo text NOT NULL DEFAULT 'comunicado',
  data_envio timestamptz NOT NULL DEFAULT now(),
  enviado_por uuid REFERENCES wine_auth.users(id) ON DELETE SET NULL
);
GRANT SELECT, INSERT, UPDATE, DELETE ON wine.notificacoes TO wine_autenticado;
GRANT ALL ON wine.notificacoes TO wine_servico;
ALTER TABLE wine.notificacoes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "notificacoes_select_auth" ON wine.notificacoes FOR SELECT TO wine_autenticado USING (true);
CREATE POLICY "notificacoes_write_admin" ON wine.notificacoes FOR ALL TO wine_autenticado
  USING (wine.is_admin()) WITH CHECK (wine.is_admin());

CREATE TABLE wine.notificacoes_leitura (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  notificacao_id uuid NOT NULL REFERENCES wine.notificacoes(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES wine_auth.users(id) ON DELETE CASCADE,
  lida_em timestamptz NOT NULL DEFAULT now(),
  UNIQUE (notificacao_id, user_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON wine.notificacoes_leitura TO wine_autenticado;
GRANT ALL ON wine.notificacoes_leitura TO wine_servico;
ALTER TABLE wine.notificacoes_leitura ENABLE ROW LEVEL SECURITY;
CREATE POLICY "leitura_own" ON wine.notificacoes_leitura FOR ALL TO wine_autenticado
  USING (user_id = wine_auth.uid()) WITH CHECK (user_id = wine_auth.uid());

-- signup: cria profile, ficha de aluno e papel
CREATE OR REPLACE FUNCTION wine.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = wine AS $$
DECLARE v_nome text; v_role wine.app_role; v_aluno uuid;
BEGIN
  v_nome := COALESCE(NEW.raw_user_meta_data->>'nome', NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1));
  INSERT INTO wine.profiles (id, nome, foto_url)
    VALUES (NEW.id, v_nome, NEW.raw_user_meta_data->>'avatar_url');

  IF NOT EXISTS (SELECT 1 FROM wine.user_roles WHERE role = 'admin') THEN
    v_role := 'admin';
  ELSE
    v_role := 'aluno';
  END IF;
  INSERT INTO wine.user_roles (user_id, role) VALUES (NEW.id, v_role);

  IF v_role = 'aluno' THEN
    INSERT INTO wine.alunos (user_id, nome, email) VALUES (NEW.id, v_nome, NEW.email)
    ON CONFLICT (user_id) DO NOTHING;
  END IF;
  RETURN NEW;
END; $$;

CREATE TRIGGER on_auth_user_created AFTER INSERT ON wine_auth.users
  FOR EACH ROW EXECUTE FUNCTION wine.handle_new_user();

-- dados iniciais de exemplo
INSERT INTO wine.modalidades (nome, descricao, o_que_e, como_funciona, beneficios, exercicios, video_youtube_url) VALUES
('LPO', 'Levantamento de Peso Olímpico', 'O LPO é o esporte olímpico composto por dois movimentos: Arranco (Snatch) e Arremesso (Clean & Jerk).', 'A aula começa com mobilidade e aquecimento específico, segue para trabalho técnico com barra vazia, progressões e termina com trabalho de força acessória.', 'Potência explosiva, coordenação, mobilidade articular, força total do corpo e consciência corporal.', 'Snatch, Clean & Jerk, Power Clean, Front Squat, Overhead Squat, Puxadas altas', 'https://www.youtube.com/watch?v=dGpuNu2rSVQ'),
('Híbrido', 'Treino híbrido de força e condicionamento', 'Metodologia que combina força, resistência e condicionamento metabólico em uma única sessão.', 'Aquecimento geral, bloco de força principal, seguido de um WOD condicionante e alongamento final.', 'Perda de gordura, ganho de força, resistência cardiovascular e performance geral.', 'Agachamento, Levantamento Terra, Remada, Kettlebell Swing, Corrida, Burpee', 'https://www.youtube.com/watch?v=UBMk30rjy0o');

-- ===== supabase/migrations/20260730115610_e36bdd4f-57b4-4d53-aeb7-16c2d5abbab5.sql
REVOKE ALL ON FUNCTION wine.has_role(uuid, wine.app_role) FROM PUBLIC, wine_anon;
REVOKE ALL ON FUNCTION wine.is_admin() FROM PUBLIC, wine_anon;
REVOKE ALL ON FUNCTION wine.vagas_ocupadas(uuid) FROM PUBLIC, wine_anon;
REVOKE ALL ON FUNCTION wine.fazer_checkin(text) FROM PUBLIC, wine_anon;
REVOKE ALL ON FUNCTION wine.set_updated_at() FROM PUBLIC, wine_anon, wine_autenticado;
REVOKE ALL ON FUNCTION wine.sync_mascarados() FROM PUBLIC, wine_anon, wine_autenticado;
REVOKE ALL ON FUNCTION wine.check_vagas() FROM PUBLIC, wine_anon, wine_autenticado;
REVOKE ALL ON FUNCTION wine.handle_new_user() FROM PUBLIC, wine_anon, wine_autenticado;
GRANT EXECUTE ON FUNCTION wine.has_role(uuid, wine.app_role) TO wine_autenticado;
GRANT EXECUTE ON FUNCTION wine.is_admin() TO wine_autenticado;
GRANT EXECUTE ON FUNCTION wine.vagas_ocupadas(uuid) TO wine_autenticado;
GRANT EXECUTE ON FUNCTION wine.fazer_checkin(text) TO wine_autenticado;

-- ===== supabase/migrations/20260801020331_07e7f75d-d2ed-4a56-8be7-8ef3ed2e813c.sql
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

-- ===== supabase/migrations/20260801035958_400e1f3b-c18b-436d-a044-9ac6fd94cb17.sql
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

-- ===== supabase/migrations/20260801040046_02b22e2e-802b-489f-80a6-a242b6d663d3.sql
DROP POLICY IF EXISTS avatars_select_own ON wine_storage.objects;
CREATE POLICY avatars_select_own ON wine_storage.objects
  FOR SELECT TO wine_autenticado
  USING (bucket_id = 'avatars' AND ((wine_storage.foldername(name))[1] = wine_auth.uid()::text OR wine.is_admin()));

DROP POLICY IF EXISTS avatars_insert_own ON wine_storage.objects;
CREATE POLICY avatars_insert_own ON wine_storage.objects
  FOR INSERT TO wine_autenticado
  WITH CHECK (bucket_id = 'avatars' AND (wine_storage.foldername(name))[1] = wine_auth.uid()::text);

DROP POLICY IF EXISTS avatars_update_own ON wine_storage.objects;
CREATE POLICY avatars_update_own ON wine_storage.objects
  FOR UPDATE TO wine_autenticado
  USING (bucket_id = 'avatars' AND (wine_storage.foldername(name))[1] = wine_auth.uid()::text)
  WITH CHECK (bucket_id = 'avatars' AND (wine_storage.foldername(name))[1] = wine_auth.uid()::text);

DROP POLICY IF EXISTS avatars_delete_own ON wine_storage.objects;
CREATE POLICY avatars_delete_own ON wine_storage.objects
  FOR DELETE TO wine_autenticado
  USING (bucket_id = 'avatars' AND (wine_storage.foldername(name))[1] = wine_auth.uid()::text);

-- ===== supabase/migrations/20260802020541_20d9e1f2-27b9-4c1f-ac3d-906342be9734.sql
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

-- ===== supabase/migrations/20260802021922_781248bd-d687-424a-a9ee-2970e18610d6.sql
CREATE POLICY "avatars_insert_admin" ON wine_storage.objects FOR INSERT TO wine_autenticado WITH CHECK (bucket_id = 'avatars' AND wine.is_admin());
CREATE POLICY "avatars_update_admin" ON wine_storage.objects FOR UPDATE TO wine_autenticado USING (bucket_id = 'avatars' AND wine.is_admin()) WITH CHECK (bucket_id = 'avatars' AND wine.is_admin());
CREATE POLICY "avatars_delete_admin" ON wine_storage.objects FOR DELETE TO wine_autenticado USING (bucket_id = 'avatars' AND wine.is_admin());

-- ===== supabase/migrations/20260803051341_6cd0d5c3-d91a-4010-944c-570fca419368.sql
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

-- ===== supabase/migrations/20260811194349_be381d14-2615-49f6-95e2-1220d16fc6bb.sql
CREATE OR REPLACE FUNCTION wine.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO wine
AS $function$
DECLARE v_nome text; v_role app_role;
BEGIN
  v_nome := COALESCE(NEW.raw_user_meta_data->>'nome', NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1));
  INSERT INTO wine.profiles (id, nome, foto_url)
    VALUES (NEW.id, v_nome, NEW.raw_user_meta_data->>'avatar_url')
    ON CONFLICT (id) DO NOTHING;

  v_role := CASE WHEN lower(NEW.email) = 'winebarbellclub@gmail.com' THEN 'admin'::app_role ELSE 'aluno'::app_role END;

  INSERT INTO wine.user_roles (user_id, role) VALUES (NEW.id, v_role)
    ON CONFLICT (user_id, role) DO NOTHING;

  INSERT INTO wine.alunos (user_id, nome, email) VALUES (NEW.id, v_nome, NEW.email)
    ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END; $function$;

INSERT INTO wine.user_roles (user_id, role)
SELECT id, 'admin'::app_role FROM wine_auth.users WHERE lower(email) = 'winebarbellclub@gmail.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- ===== supabase/migrations/20260811233849_4701d72c-a092-4989-8fd2-0847e0433e4f.sql
-- 1. Remove fichas de aluno de contas admin sem dados vinculados
DELETE FROM wine.alunos a
WHERE EXISTS (SELECT 1 FROM wine.user_roles r WHERE r.user_id = a.user_id AND r.role = 'admin')
  AND NOT EXISTS (SELECT 1 FROM wine.reservas x WHERE x.aluno_id = a.id)
  AND NOT EXISTS (SELECT 1 FROM wine.presencas x WHERE x.aluno_id = a.id);

-- 2. Signup: admin não recebe ficha de aluno
CREATE OR REPLACE FUNCTION wine.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO wine
AS $function$
DECLARE v_nome text; v_role app_role;
BEGIN
  v_nome := COALESCE(NEW.raw_user_meta_data->>'nome', NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1));
  INSERT INTO wine.profiles (id, nome, foto_url)
    VALUES (NEW.id, v_nome, NEW.raw_user_meta_data->>'avatar_url')
    ON CONFLICT (id) DO NOTHING;

  v_role := CASE WHEN lower(NEW.email) = 'winebarbellclub@gmail.com' THEN 'admin'::app_role ELSE 'aluno'::app_role END;

  INSERT INTO wine.user_roles (user_id, role) VALUES (NEW.id, v_role)
    ON CONFLICT (user_id, role) DO NOTHING;

  IF v_role <> 'admin' THEN
    INSERT INTO wine.alunos (user_id, nome, email) VALUES (NEW.id, v_nome, NEW.email)
      ON CONFLICT (user_id) DO NOTHING;
  END IF;
  RETURN NEW;
END; $function$;

-- 3. Impede fichas de aluno para contas admin
CREATE OR REPLACE FUNCTION wine.block_admin_aluno()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO wine
AS $function$
BEGIN
  IF NEW.user_id IS NOT NULL AND EXISTS (
    SELECT 1 FROM wine.user_roles r WHERE r.user_id = NEW.user_id AND r.role = 'admin'
  ) THEN
    RAISE EXCEPTION 'Contas de administrador não podem ter ficha de aluno.';
  END IF;
  RETURN NEW;
END; $function$;

DROP TRIGGER IF EXISTS trg_block_admin_aluno ON wine.alunos;
CREATE TRIGGER trg_block_admin_aluno
BEFORE INSERT OR UPDATE OF user_id ON wine.alunos
FOR EACH ROW EXECUTE FUNCTION wine.block_admin_aluno();

-- ===== supabase/migrations/20260811233905_48f0c664-96ad-4da0-83fe-f2695a0006a1.sql
REVOKE ALL ON FUNCTION wine.block_admin_aluno() FROM PUBLIC, wine_anon, wine_autenticado;

-- ===== supabase/migrations/20260813083456_5580e138-d74c-4c2b-908c-d799ea72da6e.sql
DROP FUNCTION IF EXISTS wine.fazer_checkin_simples();
DROP TABLE IF EXISTS wine.presencas;
DROP TABLE IF EXISTS wine.checkin_codigos;
DROP TABLE IF EXISTS wine.exercicios_biblioteca;

-- ===== supabase/migrations/20260825043306_07bcd5f9-1543-4406-b325-806aed6beba6.sql
CREATE TABLE wine.whatsapp_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reserva_id uuid NOT NULL
    REFERENCES wine.reservas(id)
    ON DELETE CASCADE,
  tipo text NOT NULL
    CHECK (tipo IN ('confirmacao', 'lembrete')),
  enviado_em timestamptz NOT NULL DEFAULT now(),
  telefone text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (reserva_id, tipo)
);

GRANT ALL ON wine.whatsapp_notifications TO wine_servico;

ALTER TABLE wine.whatsapp_notifications ENABLE ROW LEVEL SECURITY;

-- ===== supabase/migrations/20260825054333_d6029169-3f39-41c5-b680-6b38de21c5a1.sql
ALTER TABLE wine.alunos
  ADD COLUMN IF NOT EXISTS genero text;

ALTER TABLE wine.alunos
  DROP CONSTRAINT IF EXISTS alunos_genero_check;

ALTER TABLE wine.alunos
  ADD CONSTRAINT alunos_genero_check
  CHECK (genero IS NULL OR genero IN ('masculino','feminino','neutro'));

-- ===== supabase/migrations/20260825061637_5655f546-2cf4-47ad-9b56-1e6600aba8a3.sql
ALTER TABLE wine.alunos ALTER COLUMN whatsapp_optin SET DEFAULT true;

-- ===== supabase/migrations/20260826023615_e6bf61c3-779c-407e-870d-5ebd6f710eb6.sql
-- 1) Novos papéis
ALTER TYPE wine.app_role ADD VALUE IF NOT EXISTS 'professor';
ALTER TYPE wine.app_role ADD VALUE IF NOT EXISTS 'admin_master';

-- 2) Helpers de permissão (comparação textual: valores de enum recém-criados
--    não podem ser referenciados na mesma transação)
CREATE OR REPLACE FUNCTION wine_privado.is_admin_master()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO wine
AS $$
  SELECT EXISTS (
    SELECT 1 FROM wine_auth.users u
    WHERE u.id = wine_auth.uid() AND lower(u.email) = 'epilif.cire@gmail.com'
  )
$$;

CREATE OR REPLACE FUNCTION wine_privado.is_professor()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO wine
AS $$
  SELECT EXISTS (
    SELECT 1 FROM wine.user_roles r
    WHERE r.user_id = wine_auth.uid() AND r.role::text = 'professor'
  )
$$;

REVOKE EXECUTE ON FUNCTION wine_privado.is_admin_master() FROM wine_anon, wine_autenticado;
REVOKE EXECUTE ON FUNCTION wine_privado.is_professor() FROM wine_anon, wine_autenticado;

-- 3) Professor responsável pela aula
ALTER TABLE wine.horarios
  ADD COLUMN IF NOT EXISTS professor_user_id uuid REFERENCES wine_auth.users(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS horarios_professor_idx ON wine.horarios(professor_user_id);

-- 4) Check-in e presença na reserva
ALTER TABLE wine.reservas
  ADD COLUMN IF NOT EXISTS checkin_em timestamptz,
  ADD COLUMN IF NOT EXISTS presenca text NOT NULL DEFAULT 'pendente',
  ADD COLUMN IF NOT EXISTS presenca_por uuid REFERENCES wine_auth.users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS presenca_em timestamptz;

ALTER TABLE wine.reservas DROP CONSTRAINT IF EXISTS reservas_presenca_check;
ALTER TABLE wine.reservas
  ADD CONSTRAINT reservas_presenca_check CHECK (presenca IN ('pendente','presente','falta'));

-- 5) Notificações do bot: aceitar tipo 'checkin'
ALTER TABLE wine.whatsapp_notifications DROP CONSTRAINT IF EXISTS whatsapp_notifications_tipo_check;
ALTER TABLE wine.whatsapp_notifications
  ADD CONSTRAINT whatsapp_notifications_tipo_check
  CHECK (tipo IN ('confirmacao','checkin','lembrete'));
CREATE UNIQUE INDEX IF NOT EXISTS whatsapp_notifications_reserva_tipo_key
  ON wine.whatsapp_notifications(reserva_id, tipo);

-- 6) Gestão de papéis: exclusiva do Admin Master
DROP POLICY IF EXISTS user_roles_select_own_or_admin ON wine.user_roles;
CREATE POLICY user_roles_select_own_or_admin ON wine.user_roles
  FOR SELECT TO wine_autenticado
  USING (user_id = wine_auth.uid() OR wine_privado.is_admin() OR wine_privado.is_admin_master());

DROP POLICY IF EXISTS user_roles_master_insert ON wine.user_roles;
CREATE POLICY user_roles_master_insert ON wine.user_roles
  FOR INSERT TO wine_autenticado WITH CHECK (wine_privado.is_admin_master());

DROP POLICY IF EXISTS user_roles_master_update ON wine.user_roles;
CREATE POLICY user_roles_master_update ON wine.user_roles
  FOR UPDATE TO wine_autenticado
  USING (wine_privado.is_admin_master()) WITH CHECK (wine_privado.is_admin_master());

DROP POLICY IF EXISTS user_roles_master_delete ON wine.user_roles;
CREATE POLICY user_roles_master_delete ON wine.user_roles
  FOR DELETE TO wine_autenticado USING (wine_privado.is_admin_master());

GRANT SELECT, INSERT, UPDATE, DELETE ON wine.user_roles TO wine_autenticado;
GRANT ALL ON wine.user_roles TO wine_servico;

-- Protege o Admin Master de perder o papel
CREATE OR REPLACE FUNCTION wine.protect_admin_master()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO wine
AS $$
DECLARE v_email text;
BEGIN
  SELECT lower(email) INTO v_email FROM wine_auth.users WHERE id = COALESCE(OLD.user_id, NEW.user_id);
  IF v_email = 'epilif.cire@gmail.com' AND TG_OP <> 'INSERT' THEN
    RAISE EXCEPTION 'O papel do Administrador Master não pode ser alterado.';
  END IF;
  RETURN COALESCE(NEW, OLD);
END; $$;

DROP TRIGGER IF EXISTS trg_protect_admin_master ON wine.user_roles;
CREATE TRIGGER trg_protect_admin_master
  BEFORE UPDATE OR DELETE ON wine.user_roles
  FOR EACH ROW EXECUTE FUNCTION wine.protect_admin_master();

-- 7) Professor enxerga e avalia apenas as próprias aulas
DROP POLICY IF EXISTS reservas_select_professor ON wine.reservas;
CREATE POLICY reservas_select_professor ON wine.reservas
  FOR SELECT TO wine_autenticado
  USING (EXISTS (
    SELECT 1 FROM wine.horarios h
    WHERE h.id = reservas.horario_id AND h.professor_user_id = wine_auth.uid()
  ));

DROP POLICY IF EXISTS reservas_update_professor ON wine.reservas;
CREATE POLICY reservas_update_professor ON wine.reservas
  FOR UPDATE TO wine_autenticado
  USING (EXISTS (
    SELECT 1 FROM wine.horarios h
    WHERE h.id = reservas.horario_id AND h.professor_user_id = wine_auth.uid()
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM wine.horarios h
    WHERE h.id = reservas.horario_id AND h.professor_user_id = wine_auth.uid()
  ));

-- Professor vê dados básicos dos alunos inscritos nas próprias aulas
DROP POLICY IF EXISTS alunos_select_professor ON wine.alunos;
CREATE POLICY alunos_select_professor ON wine.alunos
  FOR SELECT TO wine_autenticado
  USING (EXISTS (
    SELECT 1 FROM wine.reservas r
    JOIN wine.horarios h ON h.id = r.horario_id
    WHERE r.aluno_id = alunos.id AND h.professor_user_id = wine_auth.uid()
  ));

-- 8) Reativação de reserva limpa notificações do bot (novo ciclo)
CREATE OR REPLACE FUNCTION wine.reset_whatsapp_on_reativacao()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO wine
AS $$
BEGIN
  IF OLD.status = 'cancelada' AND NEW.status = 'confirmada' THEN
    DELETE FROM wine.whatsapp_notifications WHERE reserva_id = NEW.id;
    NEW.checkin_em := NULL;
    NEW.presenca := 'pendente';
    NEW.presenca_por := NULL;
    NEW.presenca_em := NULL;
  END IF;
  RETURN NEW;
END; $$;

DROP TRIGGER IF EXISTS trg_reset_whatsapp_on_reativacao ON wine.reservas;
CREATE TRIGGER trg_reset_whatsapp_on_reativacao
  BEFORE UPDATE ON wine.reservas
  FOR EACH ROW EXECUTE FUNCTION wine.reset_whatsapp_on_reativacao();

-- ===== supabase/migrations/20260826023631_c7d15837-54fa-416f-852e-bbafa0816ea2.sql
REVOKE EXECUTE ON FUNCTION wine.protect_admin_master() FROM PUBLIC, wine_anon, wine_autenticado;
REVOKE EXECUTE ON FUNCTION wine.reset_whatsapp_on_reativacao() FROM PUBLIC, wine_anon, wine_autenticado;

-- ===== supabase/migrations/20260827020828_41c08911-6f8f-4028-8f53-81ba70ddd59a.sql
CREATE TABLE wine.planos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  descricao text,
  limite_semanal integer,
  preco_centavos integer NOT NULL DEFAULT 0,
  ordem integer NOT NULL DEFAULT 0,
  ativo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON wine.planos TO wine_autenticado;
GRANT ALL ON wine.planos TO wine_servico;

ALTER TABLE wine.planos ENABLE ROW LEVEL SECURITY;

CREATE POLICY planos_select_auth ON wine.planos FOR SELECT TO wine_autenticado USING (true);
CREATE POLICY planos_write_admin ON wine.planos FOR ALL TO wine_autenticado USING (wine_privado.is_admin()) WITH CHECK (wine_privado.is_admin());

CREATE TRIGGER trg_planos_updated BEFORE UPDATE ON wine.planos
FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

INSERT INTO wine.planos (nome, descricao, limite_semanal, preco_centavos, ordem) VALUES
  ('Flagship', 'Até 3 aulas por semana.', 3, 0, 1),
  ('Crew', 'Até 5 aulas por semana.', 5, 0, 2),
  ('Ilimitado', 'Aulas ilimitadas na semana.', NULL, 0, 3);

ALTER TABLE wine.alunos
  ADD CONSTRAINT alunos_plano_id_fkey FOREIGN KEY (plano_id)
  REFERENCES wine.planos(id) ON DELETE SET NULL;

CREATE OR REPLACE FUNCTION wine.check_limite_semanal()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine
AS $$
DECLARE
  v_limite integer;
  v_nome text;
  v_data date;
  v_ini date;
  v_count integer;
BEGIN
  IF NEW.status <> 'confirmada' THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.status = 'confirmada' THEN RETURN NEW; END IF;

  SELECT p.limite_semanal, p.nome INTO v_limite, v_nome
  FROM wine.alunos a
  JOIN wine.planos p ON p.id = a.plano_id
  WHERE a.id = NEW.aluno_id;

  IF v_limite IS NULL THEN RETURN NEW; END IF;

  SELECT h.data INTO v_data FROM wine.horarios h WHERE h.id = NEW.horario_id;
  IF v_data IS NULL THEN RETURN NEW; END IF;
  v_ini := date_trunc('week', v_data::timestamp)::date;

  SELECT count(*) INTO v_count
  FROM wine.reservas r
  JOIN wine.horarios h ON h.id = r.horario_id
  WHERE r.aluno_id = NEW.aluno_id
    AND r.status = 'confirmada'
    AND r.id <> NEW.id
    AND h.cancelada = false
    AND h.data >= v_ini
    AND h.data < v_ini + 7;

  IF v_count >= v_limite THEN
    RAISE EXCEPTION 'Limite semanal do plano % atingido: % aula(s) por semana. Cancele outra reserva desta semana ou fale com o estúdio.', v_nome, v_limite;
  END IF;

  RETURN NEW;
END; $$;

REVOKE ALL ON FUNCTION wine.check_limite_semanal() FROM PUBLIC;

CREATE TRIGGER trg_check_limite_semanal BEFORE INSERT OR UPDATE ON wine.reservas
FOR EACH ROW EXECUTE FUNCTION wine.check_limite_semanal();

-- ===== supabase/migrations/20260828013501_55f5fe96-6fa6-4075-a3d7-aea1b54b302e.sql
REVOKE ALL ON FUNCTION wine.check_limite_semanal() FROM PUBLIC, wine_anon, wine_autenticado;

-- ===== supabase/migrations/20260829023634_2c37ca68-2d9c-4c47-b83b-6ea150031441.sql
ALTER TABLE wine.planos
  ADD COLUMN IF NOT EXISTS forma_pagamento text NOT NULL DEFAULT 'PIX',
  ADD COLUMN IF NOT EXISTS duracao_meses integer NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS limite_mensal integer,
  ADD COLUMN IF NOT EXISTS acesso_livre boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS beneficios text,
  ADD COLUMN IF NOT EXISTS regras_acesso text,
  ADD COLUMN IF NOT EXISTS tipo text NOT NULL DEFAULT 'recorrente';

-- ===== supabase/migrations/20260830032456_5ad3e801-e1bf-4215-8d65-fffe0520da30.sql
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

-- ===== supabase/migrations/20260830032507_0edb2944-e234-4110-a7af-031c68cd80b6.sql
REVOKE ALL ON FUNCTION wine.log_plano_change() FROM PUBLIC, wine_anon, wine_autenticado;

-- ===== supabase/migrations/20260831003801_58870e41-1bfa-4b3a-ba9f-5a97be3f564e.sql
CREATE OR REPLACE FUNCTION wine.check_limite_semanal()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO wine
AS $function$
DECLARE
  v_plano_id uuid;
  v_ativo boolean;
  v_limite integer;
  v_nome text;
  v_data date;
  v_ini date;
  v_count integer;
BEGIN
  IF NEW.status <> 'confirmada' THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.status = 'confirmada' THEN RETURN NEW; END IF;

  SELECT a.plano_id INTO v_plano_id FROM wine.alunos a WHERE a.id = NEW.aluno_id;

  IF v_plano_id IS NULL THEN
    RAISE EXCEPTION 'NO_ACTIVE_PLAN: Você ainda não possui um plano ativo. Escolha um plano para poder reservar suas aulas.';
  END IF;

  SELECT p.limite_semanal, p.nome, p.ativo INTO v_limite, v_nome, v_ativo
  FROM wine.planos p WHERE p.id = v_plano_id;

  IF v_ativo IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'NO_ACTIVE_PLAN: Você ainda não possui um plano ativo. Escolha um plano para poder reservar suas aulas.';
  END IF;

  IF v_limite IS NULL THEN RETURN NEW; END IF;

  SELECT h.data INTO v_data FROM wine.horarios h WHERE h.id = NEW.horario_id;
  IF v_data IS NULL THEN RETURN NEW; END IF;
  v_ini := date_trunc('week', v_data::timestamp)::date;

  SELECT count(*) INTO v_count
  FROM wine.reservas r
  JOIN wine.horarios h ON h.id = r.horario_id
  WHERE r.aluno_id = NEW.aluno_id
    AND r.status = 'confirmada'
    AND r.id <> NEW.id
    AND h.cancelada = false
    AND h.data >= v_ini
    AND h.data < v_ini + 7;

  IF v_count >= v_limite THEN
    RAISE EXCEPTION 'WEEKLY_PLAN_LIMIT_REACHED: Seu plano permite até % aula(s) por semana. Para realizar mais aulas, faça upgrade do seu plano.', v_limite;
  END IF;

  RETURN NEW;
END; $function$;

-- ===== supabase/migrations/20260901014047_fe812be8-0e2e-4223-a156-ce0b0cce24c3.sql
create table wine.performances (
  id uuid primary key default gen_random_uuid(),
  aluno_id uuid not null references wine.alunos(id) on delete cascade,
  exercicio text not null,
  carga_kg numeric,
  repeticoes integer,
  tempo text,
  distancia text,
  resultado text,
  data date not null default current_date,
  observacao text,
  created_at timestamptz not null default now()
);

create index performances_aluno_idx on wine.performances (aluno_id, exercicio, data);

grant select, insert, update, delete on wine.performances to wine_autenticado;
grant all on wine.performances to wine_servico;

alter table wine.performances enable row level security;

create policy "performances_aluno_all"
on wine.performances
for all
to wine_autenticado
using (aluno_id in (select id from wine.alunos where user_id = wine_auth.uid()))
with check (aluno_id in (select id from wine.alunos where user_id = wine_auth.uid()));

create policy "performances_admin_read"
on wine.performances
for select
to wine_autenticado
using (wine_privado.is_admin());

-- ===== supabase/migrations/20260902033802_99f9eb59-176a-4944-b441-cf4a6704fd83.sql
CREATE TABLE wine.eventos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo text NOT NULL,
  descricao text,
  informacoes text,
  imagem_url text,
  data date NOT NULL,
  horario time,
  local text,
  publicado boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON wine.eventos TO wine_autenticado;
GRANT ALL ON wine.eventos TO wine_servico;

ALTER TABLE wine.eventos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Eventos publicados visiveis para autenticados"
ON wine.eventos FOR SELECT TO wine_autenticado
USING (publicado = true OR wine_privado.is_admin() OR wine_privado.is_admin_master());

CREATE POLICY "Admins gerenciam eventos"
ON wine.eventos FOR ALL TO wine_autenticado
USING (wine_privado.is_admin() OR wine_privado.is_admin_master())
WITH CHECK (wine_privado.is_admin() OR wine_privado.is_admin_master());

CREATE TRIGGER set_eventos_updated_at
BEFORE UPDATE ON wine.eventos
FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

CREATE INDEX eventos_data_idx ON wine.eventos (data DESC);

-- ===== supabase/migrations/20260903025856_b8c4ae4c-4549-4e6a-99f3-c0f1bea4a4c1.sql

-- 1) Função idempotente para criar/recuperar a ficha do aluno logado
CREATE OR REPLACE FUNCTION wine.ensure_current_student()
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_uid uuid := wine_auth.uid();
  v_email text;
  v_nome text;
  v_tel text;
  v_id uuid;
  v_count integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'NOT_AUTHENTICATED';
  END IF;

  -- Admin (sem papel de aluno) não recebe ficha
  IF EXISTS (SELECT 1 FROM wine.user_roles r WHERE r.user_id = v_uid AND r.role = 'admin')
     AND NOT EXISTS (SELECT 1 FROM wine.user_roles r WHERE r.user_id = v_uid AND r.role = 'aluno') THEN
    RETURN NULL;
  END IF;

  -- 1. já vinculada?
  SELECT a.id INTO v_id FROM wine.alunos a WHERE a.user_id = v_uid;
  IF v_id IS NOT NULL THEN RETURN v_id; END IF;

  SELECT lower(u.email),
         COALESCE(u.raw_user_meta_data->>'nome', u.raw_user_meta_data->>'full_name',
                  u.raw_user_meta_data->>'name', split_part(u.email,'@',1)),
         NULLIF(regexp_replace(COALESCE(u.raw_user_meta_data->>'telefone',''), '\D', '', 'g'), '')
    INTO v_email, v_nome, v_tel
  FROM wine_auth.users u WHERE u.id = v_uid;

  -- 2. ficha antiga por e-mail (única e sem conta vinculada)
  IF v_email IS NOT NULL THEN
    SELECT count(*) INTO v_count FROM wine.alunos a
     WHERE a.user_id IS NULL AND lower(a.email) = v_email;
    IF v_count = 1 THEN
      UPDATE wine.alunos a SET user_id = v_uid
       WHERE a.user_id IS NULL AND lower(a.email) = v_email
       RETURNING a.id INTO v_id;
      RETURN v_id;
    END IF;
  END IF;

  -- 3. ficha antiga por telefone normalizado (única e sem conta vinculada)
  IF v_tel IS NOT NULL THEN
    SELECT count(*) INTO v_count FROM wine.alunos a
     WHERE a.user_id IS NULL AND regexp_replace(COALESCE(a.telefone,''), '\D', '', 'g') = v_tel;
    IF v_count = 1 THEN
      UPDATE wine.alunos a SET user_id = v_uid
       WHERE a.user_id IS NULL AND regexp_replace(COALESCE(a.telefone,''), '\D', '', 'g') = v_tel
       RETURNING a.id INTO v_id;
      RETURN v_id;
    END IF;
  END IF;

  -- 4. cria ficha nova, sem plano (tolerante a concorrência)
  INSERT INTO wine.alunos (user_id, nome, email, ativo, plano_id)
  VALUES (v_uid, COALESCE(v_nome, 'Aluno'), v_email, true, NULL)
  ON CONFLICT (user_id) DO NOTHING
  RETURNING id INTO v_id;

  IF v_id IS NULL THEN
    SELECT a.id INTO v_id FROM wine.alunos a WHERE a.user_id = v_uid;
  END IF;

  RETURN v_id;
END; $$;

REVOKE ALL ON FUNCTION wine.ensure_current_student() FROM public;
GRANT EXECUTE ON FUNCTION wine.ensure_current_student() TO wine_autenticado;

-- 2) Cadastro de novo usuário resistente a falhas
CREATE OR REPLACE FUNCTION wine.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE v_nome text; v_role app_role;
BEGIN
  v_nome := COALESCE(NEW.raw_user_meta_data->>'nome', NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1));

  BEGIN
    INSERT INTO wine.profiles (id, nome, foto_url)
      VALUES (NEW.id, v_nome, NEW.raw_user_meta_data->>'avatar_url')
      ON CONFLICT (id) DO NOTHING;
  EXCEPTION WHEN OTHERS THEN
    RAISE WARNING 'handle_new_user: falha ao criar profile de %: %', NEW.id, SQLERRM;
  END;

  v_role := CASE WHEN lower(NEW.email) = 'winebarbellclub@gmail.com' THEN 'admin'::app_role ELSE 'aluno'::app_role END;

  BEGIN
    INSERT INTO wine.user_roles (user_id, role) VALUES (NEW.id, v_role)
      ON CONFLICT (user_id, role) DO NOTHING;
  EXCEPTION WHEN OTHERS THEN
    RAISE WARNING 'handle_new_user: falha ao criar papel de %: %', NEW.id, SQLERRM;
  END;

  IF v_role <> 'admin' THEN
    BEGIN
      INSERT INTO wine.alunos (user_id, nome, email) VALUES (NEW.id, v_nome, NEW.email)
        ON CONFLICT (user_id) DO NOTHING;
    EXCEPTION WHEN OTHERS THEN
      RAISE WARNING 'handle_new_user: falha ao criar ficha de %: %', NEW.id, SQLERRM;
    END;
  END IF;

  RETURN NEW;
END; $$;

-- 3) Backfill: contas de aluno sem ficha
DO $$
DECLARE r record; v_email text; v_count integer; v_id uuid;
BEGIN
  FOR r IN
    SELECT u.id, lower(u.email) AS email,
           COALESCE(u.raw_user_meta_data->>'nome', u.raw_user_meta_data->>'full_name',
                    u.raw_user_meta_data->>'name', split_part(u.email,'@',1)) AS nome
      FROM wine_auth.users u
     WHERE NOT EXISTS (SELECT 1 FROM wine.alunos a WHERE a.user_id = u.id)
       AND NOT (
         EXISTS (SELECT 1 FROM wine.user_roles ur WHERE ur.user_id = u.id AND ur.role = 'admin')
         AND NOT EXISTS (SELECT 1 FROM wine.user_roles ur WHERE ur.user_id = u.id AND ur.role = 'aluno')
       )
  LOOP
    v_email := r.email;
    SELECT count(*) INTO v_count FROM wine.alunos a
     WHERE a.user_id IS NULL AND lower(a.email) = v_email;
    IF v_count = 1 THEN
      UPDATE wine.alunos a SET user_id = r.id
       WHERE a.user_id IS NULL AND lower(a.email) = v_email;
    ELSE
      INSERT INTO wine.alunos (user_id, nome, email, ativo)
      VALUES (r.id, COALESCE(r.nome,'Aluno'), v_email, true)
      ON CONFLICT (user_id) DO NOTHING;
    END IF;
  END LOOP;
END $$;


-- ===== supabase/migrations/20260903025917_6001601d-b5d7-4e2c-b6c5-1fe330e16192.sql
REVOKE EXECUTE ON FUNCTION wine.ensure_current_student() FROM wine_anon;

-- ===== supabase/migrations/20260903030146_be23a6cb-d54e-4ae6-88f6-00c2cda8b643.sql
CREATE OR REPLACE FUNCTION wine_privado.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO wine
AS $function$
  SELECT wine_privado.has_role(wine_auth.uid(), 'admin') OR wine_privado.is_admin_master()
$function$;

-- ===== supabase/migrations/20260905021651_83706298-f86b-4a77-ad24-f43d79eebdb8.sql
ALTER TABLE wine.planos ADD COLUMN IF NOT EXISTS ilimitado boolean NOT NULL DEFAULT false;
UPDATE wine.planos SET ilimitado = true WHERE acesso_livre = true AND limite_semanal IS NULL AND limite_mensal IS NULL;

-- ===== supabase/migrations/20260905022936_b43dcebc-dc86-4adf-bba5-4df0fce03ff0.sql
-- 1. Ativação/troca de plano validada no servidor
CREATE OR REPLACE FUNCTION wine.ativar_plano(p_plano_id uuid)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_aluno_id uuid;
  v_ativo boolean;
  v_preco integer;
  v_dur integer;
  v_contrato_id uuid;
BEGIN
  IF wine_auth.uid() IS NULL THEN
    RAISE EXCEPTION 'NOT_AUTHENTICATED';
  END IF;

  v_aluno_id := wine.ensure_current_student();
  IF v_aluno_id IS NULL THEN
    RAISE EXCEPTION 'NO_STUDENT_RECORD: Não foi possível localizar sua ficha de aluno.';
  END IF;

  SELECT p.ativo, p.preco_centavos, GREATEST(COALESCE(p.duracao_meses, 1), 1)
    INTO v_ativo, v_preco, v_dur
  FROM wine.planos p WHERE p.id = p_plano_id;

  IF v_ativo IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'PLAN_NOT_AVAILABLE: Este plano não está disponível.';
  END IF;

  -- encerra contratos vigentes anteriores (mantém histórico)
  UPDATE wine.aluno_planos
     SET status = 'cancelado', data_fim = COALESCE(data_fim, CURRENT_DATE)
   WHERE aluno_id = v_aluno_id AND status <> 'cancelado';

  INSERT INTO wine.aluno_planos
    (aluno_id, plano_id, data_inicio, proximo_vencimento, valor_centavos, status, observacao)
  VALUES
    (v_aluno_id, p_plano_id, CURRENT_DATE, (CURRENT_DATE + (v_dur || ' months')::interval)::date,
     COALESCE(v_preco, 0), 'ativo', 'Aguardando pagamento')
  RETURNING id INTO v_contrato_id;

  -- vincula o plano à ficha (dispara o log de histórico existente)
  UPDATE wine.alunos SET plano_id = p_plano_id WHERE id = v_aluno_id;

  RETURN v_contrato_id;
END; $$;

REVOKE EXECUTE ON FUNCTION wine.ativar_plano(uuid) FROM wine_anon;
GRANT EXECUTE ON FUNCTION wine.ativar_plano(uuid) TO wine_autenticado;

-- 2. Bloqueio de reserva com contrato vencido
CREATE OR REPLACE FUNCTION wine.check_limite_semanal()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_plano_id uuid;
  v_ativo boolean;
  v_limite integer;
  v_nome text;
  v_data date;
  v_ini date;
  v_count integer;
  v_venc date;
BEGIN
  IF NEW.status <> 'confirmada' THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.status = 'confirmada' THEN RETURN NEW; END IF;

  SELECT a.plano_id INTO v_plano_id FROM wine.alunos a WHERE a.id = NEW.aluno_id;

  IF v_plano_id IS NULL THEN
    RAISE EXCEPTION 'NO_ACTIVE_PLAN: Você ainda não possui um plano ativo. Escolha um plano para poder reservar suas aulas.';
  END IF;

  SELECT p.limite_semanal, p.nome, p.ativo INTO v_limite, v_nome, v_ativo
  FROM wine.planos p WHERE p.id = v_plano_id;

  IF v_ativo IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'NO_ACTIVE_PLAN: Você ainda não possui um plano ativo. Escolha um plano para poder reservar suas aulas.';
  END IF;

  -- contrato vigente vencido bloqueia novas reservas
  SELECT COALESCE(ap.proximo_vencimento, ap.data_fim) INTO v_venc
  FROM wine.aluno_planos ap
  WHERE ap.aluno_id = NEW.aluno_id AND ap.status <> 'cancelado'
  ORDER BY ap.data_inicio DESC, ap.created_at DESC
  LIMIT 1;

  IF v_venc IS NOT NULL AND v_venc < CURRENT_DATE THEN
    RAISE EXCEPTION 'PLAN_EXPIRED: Seu plano está vencido. Renove seu plano para voltar a reservar aulas.';
  END IF;

  IF v_limite IS NULL THEN RETURN NEW; END IF;

  SELECT h.data INTO v_data FROM wine.horarios h WHERE h.id = NEW.horario_id;
  IF v_data IS NULL THEN RETURN NEW; END IF;
  v_ini := date_trunc('week', v_data::timestamp)::date;

  SELECT count(*) INTO v_count
  FROM wine.reservas r
  JOIN wine.horarios h ON h.id = r.horario_id
  WHERE r.aluno_id = NEW.aluno_id
    AND r.status = 'confirmada'
    AND r.id <> NEW.id
    AND h.cancelada = false
    AND h.data >= v_ini
    AND h.data < v_ini + 7;

  IF v_count >= v_limite THEN
    RAISE EXCEPTION 'WEEKLY_PLAN_LIMIT_REACHED: Seu plano permite até % aula(s) por semana. Para realizar mais aulas, faça upgrade do seu plano.', v_limite;
  END IF;

  RETURN NEW;
END; $$;

-- ===== supabase/migrations/20260906020531_0ca3bfd9-7fd9-479c-9dfb-53d1e896ebe3.sql
REVOKE EXECUTE ON FUNCTION wine.ativar_plano(uuid) FROM wine_anon, public;
GRANT EXECUTE ON FUNCTION wine.ativar_plano(uuid) TO wine_autenticado;

-- ===== supabase/migrations/20260906020805_060f2949-26ea-4595-b8fc-eab042dfc283.sql
CREATE TYPE wine.day_use_status AS ENUM ('aguardando_pagamento','disponivel','reservado','utilizado','vencido','cancelado');

CREATE TABLE wine.day_uses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  aluno_id uuid NOT NULL REFERENCES wine.alunos(id) ON DELETE CASCADE,
  plano_id uuid REFERENCES wine.planos(id),
  valor_centavos integer NOT NULL DEFAULT 0,
  status wine.day_use_status NOT NULL DEFAULT 'aguardando_pagamento',
  validade date,
  reserva_id uuid REFERENCES wine.reservas(id) ON DELETE SET NULL,
  utilizado_em timestamptz,
  observacao text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX day_uses_reserva_unico ON wine.day_uses (reserva_id) WHERE reserva_id IS NOT NULL;
CREATE INDEX day_uses_aluno_idx ON wine.day_uses (aluno_id, status);

GRANT SELECT, INSERT, UPDATE ON wine.day_uses TO wine_autenticado;
GRANT ALL ON wine.day_uses TO wine_servico;

ALTER TABLE wine.day_uses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Aluno vê seus day uses" ON wine.day_uses FOR SELECT TO wine_autenticado
USING (wine_privado.is_admin() OR aluno_id IN (SELECT a.id FROM wine.alunos a WHERE a.user_id = wine_auth.uid()));

CREATE POLICY "Admin gerencia day uses" ON wine.day_uses FOR ALL TO wine_autenticado
USING (wine_privado.is_admin()) WITH CHECK (wine_privado.is_admin());

CREATE TRIGGER trg_day_uses_updated BEFORE UPDATE ON wine.day_uses
FOR EACH ROW EXECUTE FUNCTION wine.set_updated_at();

-- compra de day use pelo próprio aluno
CREATE OR REPLACE FUNCTION wine.comprar_day_use(p_plano_id uuid)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path TO wine AS $$
DECLARE v_aluno_id uuid; v_preco integer; v_ativo boolean; v_tipo text; v_id uuid;
BEGIN
  IF wine_auth.uid() IS NULL THEN RAISE EXCEPTION 'NOT_AUTHENTICATED'; END IF;
  v_aluno_id := wine.ensure_current_student();
  IF v_aluno_id IS NULL THEN RAISE EXCEPTION 'NO_STUDENT_RECORD'; END IF;

  SELECT p.ativo, p.preco_centavos, p.tipo INTO v_ativo, v_preco, v_tipo
  FROM wine.planos p WHERE p.id = p_plano_id;

  IF v_ativo IS DISTINCT FROM true OR v_tipo <> 'avulso' THEN
    RAISE EXCEPTION 'PLAN_NOT_AVAILABLE';
  END IF;

  INSERT INTO wine.day_uses (aluno_id, plano_id, valor_centavos, status, validade, observacao)
  VALUES (v_aluno_id, p_plano_id, COALESCE(v_preco,0), 'aguardando_pagamento',
          (CURRENT_DATE + interval '30 days')::date, 'Aguardando pagamento')
  RETURNING id INTO v_id;

  RETURN v_id;
END; $$;

REVOKE EXECUTE ON FUNCTION wine.comprar_day_use(uuid) FROM wine_anon, public;
GRANT EXECUTE ON FUNCTION wine.comprar_day_use(uuid) TO wine_autenticado;

-- validação de reserva considerando day use
CREATE OR REPLACE FUNCTION wine.check_limite_semanal()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO wine AS $$
DECLARE
  v_plano_id uuid; v_ativo boolean; v_limite integer;
  v_data date; v_ini date; v_count integer; v_venc date;
  v_day_use uuid; v_plano_ok boolean := false;
BEGIN
  IF NEW.status <> 'confirmada' THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.status = 'confirmada' THEN RETURN NEW; END IF;

  SELECT h.data INTO v_data FROM wine.horarios h WHERE h.id = NEW.horario_id;

  SELECT a.plano_id INTO v_plano_id FROM wine.alunos a WHERE a.id = NEW.aluno_id;

  IF v_plano_id IS NOT NULL THEN
    SELECT p.limite_semanal, p.ativo INTO v_limite, v_ativo FROM wine.planos p WHERE p.id = v_plano_id;

    SELECT COALESCE(ap.proximo_vencimento, ap.data_fim) INTO v_venc
    FROM wine.aluno_planos ap
    WHERE ap.aluno_id = NEW.aluno_id AND ap.status <> 'cancelado'
    ORDER BY ap.data_inicio DESC, ap.created_at DESC LIMIT 1;

    IF v_ativo IS true AND (v_venc IS NULL OR v_venc >= CURRENT_DATE) THEN
      IF v_limite IS NULL THEN
        v_plano_ok := true;
      ELSE
        v_ini := date_trunc('week', COALESCE(v_data, CURRENT_DATE)::timestamp)::date;
        SELECT count(*) INTO v_count
        FROM wine.reservas r
        JOIN wine.horarios h ON h.id = r.horario_id
        WHERE r.aluno_id = NEW.aluno_id AND r.status = 'confirmada' AND r.id <> NEW.id
          AND h.cancelada = false AND h.data >= v_ini AND h.data < v_ini + 7
          AND NOT EXISTS (SELECT 1 FROM wine.day_uses d WHERE d.reserva_id = r.id);
        IF v_count < v_limite THEN v_plano_ok := true; END IF;
      END IF;
    END IF;
  END IF;

  IF v_plano_ok THEN RETURN NEW; END IF;

  -- tenta consumir um day use disponível
  UPDATE wine.day_uses d
     SET status = 'vencido'
   WHERE d.aluno_id = NEW.aluno_id AND d.status = 'disponivel'
     AND d.validade IS NOT NULL AND d.validade < CURRENT_DATE;

  SELECT d.id INTO v_day_use
  FROM wine.day_uses d
  WHERE d.aluno_id = NEW.aluno_id AND d.status = 'disponivel'
  ORDER BY d.validade NULLS LAST, d.created_at
  LIMIT 1
  FOR UPDATE;

  IF v_day_use IS NOT NULL THEN
    UPDATE wine.day_uses
       SET status = 'reservado', reserva_id = NEW.id, utilizado_em = now()
     WHERE id = v_day_use;
    RETURN NEW;
  END IF;

  IF v_plano_id IS NULL OR v_ativo IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'NO_ACTIVE_PLAN: Você ainda não possui um plano ativo. Escolha um plano ou compre um Day Use para reservar sua aula.';
  END IF;

  IF v_venc IS NOT NULL AND v_venc < CURRENT_DATE THEN
    RAISE EXCEPTION 'PLAN_EXPIRED: Seu plano está vencido. Renove seu plano para voltar a reservar aulas.';
  END IF;

  RAISE EXCEPTION 'WEEKLY_PLAN_LIMIT_REACHED: Seu plano permite até % aula(s) por semana. Para realizar mais aulas, faça upgrade do seu plano ou compre um Day Use.', v_limite;
END; $$;

-- devolve o day use quando a reserva é cancelada
CREATE OR REPLACE FUNCTION wine.devolver_day_use()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO wine AS $$
BEGIN
  IF NEW.status = 'cancelada' AND OLD.status <> 'cancelada' THEN
    UPDATE wine.day_uses
       SET status = CASE WHEN validade IS NOT NULL AND validade < CURRENT_DATE THEN 'vencido'::wine.day_use_status
                         ELSE 'disponivel'::wine.day_use_status END,
           reserva_id = NULL,
           utilizado_em = NULL
     WHERE reserva_id = NEW.id AND status = 'reservado';
  END IF;
  RETURN NEW;
END; $$;

CREATE TRIGGER trg_devolver_day_use AFTER UPDATE ON wine.reservas
FOR EACH ROW EXECUTE FUNCTION wine.devolver_day_use();

-- ===== supabase/migrations/20260906020819_25d7c128-b4de-433e-993c-8046a58a2be0.sql
REVOKE EXECUTE ON FUNCTION wine.devolver_day_use() FROM wine_anon, wine_autenticado, public;
REVOKE EXECUTE ON FUNCTION wine.check_limite_semanal() FROM wine_anon, wine_autenticado, public;

-- ===== supabase/migrations/20260907040155_53844af3-3605-47a2-b564-4c95dbab503d.sql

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


-- ===== supabase/migrations/20260908021732_678ebd19-d40b-4fe3-a11a-6dd6d8933065.sql
-- 1. Sequência e gerador do ID público WBC
CREATE SEQUENCE IF NOT EXISTS wine.wbc_codigo_seq START 1;

CREATE OR REPLACE FUNCTION wine.gerar_codigo_wbc()
RETURNS text LANGUAGE sql VOLATILE SET search_path = wine AS $$
  SELECT 'WBC-' || lpad(nextval('wine.wbc_codigo_seq')::text, 6, '0');
$$;

ALTER TABLE wine.profiles ADD COLUMN IF NOT EXISTS codigo_wbc text;
ALTER TABLE wine.alunos   ADD COLUMN IF NOT EXISTS codigo_wbc text;
CREATE UNIQUE INDEX IF NOT EXISTS profiles_codigo_wbc_key ON wine.profiles(codigo_wbc);
CREATE UNIQUE INDEX IF NOT EXISTS alunos_codigo_wbc_key   ON wine.alunos(codigo_wbc);

-- 2. Backfill dos cadastros antigos (ordem cronológica, sem alterar códigos já existentes)
DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT id FROM wine.profiles WHERE codigo_wbc IS NULL ORDER BY created_at, id LOOP
    UPDATE wine.profiles SET codigo_wbc = wine.gerar_codigo_wbc() WHERE id = r.id;
  END LOOP;
END $$;

-- fichas vinculadas herdam o código do perfil; fichas sem conta recebem um novo
UPDATE wine.alunos a
   SET codigo_wbc = p.codigo_wbc
  FROM wine.profiles p
 WHERE a.user_id = p.id AND a.codigo_wbc IS NULL AND p.codigo_wbc IS NOT NULL;

DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT id FROM wine.alunos WHERE codigo_wbc IS NULL ORDER BY created_at, id LOOP
    UPDATE wine.alunos SET codigo_wbc = wine.gerar_codigo_wbc() WHERE id = r.id;
  END LOOP;
END $$;

-- 3. Triggers de atribuição automática
CREATE OR REPLACE FUNCTION wine.set_codigo_wbc_profile()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = wine AS $$
BEGIN
  IF NEW.codigo_wbc IS NULL THEN
    NEW.codigo_wbc := COALESCE(
      (SELECT a.codigo_wbc FROM wine.alunos a WHERE a.user_id = NEW.id AND a.codigo_wbc IS NOT NULL LIMIT 1),
      wine.gerar_codigo_wbc());
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_set_codigo_wbc_profile ON wine.profiles;
CREATE TRIGGER trg_set_codigo_wbc_profile BEFORE INSERT ON wine.profiles
FOR EACH ROW EXECUTE FUNCTION wine.set_codigo_wbc_profile();

CREATE OR REPLACE FUNCTION wine.set_codigo_wbc_aluno()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = wine AS $$
BEGIN
  IF NEW.codigo_wbc IS NULL THEN
    NEW.codigo_wbc := COALESCE(
      (SELECT p.codigo_wbc FROM wine.profiles p WHERE p.id = NEW.user_id AND p.codigo_wbc IS NOT NULL),
      wine.gerar_codigo_wbc());
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_set_codigo_wbc_aluno ON wine.alunos;
CREATE TRIGGER trg_set_codigo_wbc_aluno BEFORE INSERT OR UPDATE OF user_id ON wine.alunos
FOR EACH ROW EXECUTE FUNCTION wine.set_codigo_wbc_aluno();

-- 4. Ficha garantida para toda conta com papel de aluno
CREATE OR REPLACE FUNCTION wine.sincronizar_ficha_aluno(p_user_id uuid)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = wine AS $$
DECLARE v_id uuid; v_nome text; v_email text;
BEGIN
  IF p_user_id IS NULL THEN RETURN NULL; END IF;
  IF EXISTS (SELECT 1 FROM wine.user_roles r WHERE r.user_id = p_user_id AND r.role = 'admin')
     AND NOT EXISTS (SELECT 1 FROM wine.user_roles r WHERE r.user_id = p_user_id AND r.role = 'aluno') THEN
    RETURN NULL;
  END IF;

  SELECT a.id INTO v_id FROM wine.alunos a WHERE a.user_id = p_user_id;
  IF v_id IS NOT NULL THEN RETURN v_id; END IF;

  SELECT lower(u.email),
         COALESCE(u.raw_user_meta_data->>'nome', u.raw_user_meta_data->>'full_name',
                  u.raw_user_meta_data->>'name', split_part(u.email,'@',1))
    INTO v_email, v_nome
  FROM wine_auth.users u WHERE u.id = p_user_id;

  -- reaproveita ficha antiga sem conta, quando o e-mail bate de forma única
  IF v_email IS NOT NULL THEN
    UPDATE wine.alunos a SET user_id = p_user_id
     WHERE a.user_id IS NULL AND lower(a.email) = v_email
       AND (SELECT count(*) FROM wine.alunos b WHERE b.user_id IS NULL AND lower(b.email) = v_email) = 1
     RETURNING a.id INTO v_id;
    IF v_id IS NOT NULL THEN RETURN v_id; END IF;
  END IF;

  INSERT INTO wine.alunos (user_id, nome, email, ativo, plano_id)
  VALUES (p_user_id, COALESCE(v_nome,'Aluno'), v_email, true, NULL)
  ON CONFLICT (user_id) DO NOTHING
  RETURNING id INTO v_id;

  IF v_id IS NULL THEN
    SELECT a.id INTO v_id FROM wine.alunos a WHERE a.user_id = p_user_id;
  END IF;
  RETURN v_id;
END $$;

REVOKE EXECUTE ON FUNCTION wine.sincronizar_ficha_aluno(uuid) FROM wine_anon, public;
GRANT EXECUTE ON FUNCTION wine.sincronizar_ficha_aluno(uuid) TO wine_autenticado, wine_servico;

CREATE OR REPLACE FUNCTION wine.trg_sync_ficha_role()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = wine AS $$
BEGIN
  IF NEW.role = 'aluno' THEN
    PERFORM wine.sincronizar_ficha_aluno(NEW.user_id);
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_user_roles_sync_ficha ON wine.user_roles;
CREATE TRIGGER trg_user_roles_sync_ficha AFTER INSERT ON wine.user_roles
FOR EACH ROW EXECUTE FUNCTION wine.trg_sync_ficha_role();

-- backfill das contas com papel de aluno que estavam sem ficha
DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT user_id FROM wine.user_roles WHERE role = 'aluno' LOOP
    PERFORM wine.sincronizar_ficha_aluno(r.user_id);
  END LOOP;
END $$;

-- 5. Auditoria de mudanças de perfil
CREATE TABLE IF NOT EXISTS wine.role_change_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  codigo_wbc text,
  email text,
  perfil_anterior text,
  perfil_novo text,
  alterado_por uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON wine.role_change_log TO wine_autenticado;
GRANT ALL ON wine.role_change_log TO wine_servico;
ALTER TABLE wine.role_change_log ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS role_change_log_master_select ON wine.role_change_log;
CREATE POLICY role_change_log_master_select ON wine.role_change_log
FOR SELECT TO wine_autenticado USING (wine_privado.is_admin_master());

CREATE OR REPLACE FUNCTION wine.log_role_change()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = wine AS $$
DECLARE v_uid uuid; v_email text; v_codigo text;
BEGIN
  v_uid := COALESCE(NEW.user_id, OLD.user_id);
  SELECT lower(u.email) INTO v_email FROM wine_auth.users u WHERE u.id = v_uid;
  SELECT p.codigo_wbc INTO v_codigo FROM wine.profiles p WHERE p.id = v_uid;

  INSERT INTO wine.role_change_log (user_id, codigo_wbc, email, perfil_anterior, perfil_novo, alterado_por)
  VALUES (v_uid, v_codigo, v_email,
          CASE WHEN TG_OP = 'INSERT' THEN NULL ELSE OLD.role::text END,
          CASE WHEN TG_OP = 'DELETE' THEN NULL ELSE NEW.role::text END,
          wine_auth.uid());
  RETURN COALESCE(NEW, OLD);
END $$;

DROP TRIGGER IF EXISTS trg_log_role_change ON wine.user_roles;
CREATE TRIGGER trg_log_role_change AFTER INSERT OR UPDATE OR DELETE ON wine.user_roles
FOR EACH ROW EXECUTE FUNCTION wine.log_role_change();

-- ===== supabase/migrations/20260908021750_058bdf63-ec0b-4761-814f-4cd5f93279df.sql
REVOKE EXECUTE ON FUNCTION wine.gerar_codigo_wbc() FROM wine_anon, wine_autenticado, public;
REVOKE EXECUTE ON FUNCTION wine.set_codigo_wbc_profile() FROM wine_anon, wine_autenticado, public;
REVOKE EXECUTE ON FUNCTION wine.set_codigo_wbc_aluno() FROM wine_anon, wine_autenticado, public;
REVOKE EXECUTE ON FUNCTION wine.trg_sync_ficha_role() FROM wine_anon, wine_autenticado, public;
REVOKE EXECUTE ON FUNCTION wine.log_role_change() FROM wine_anon, wine_autenticado, public;
REVOKE EXECUTE ON FUNCTION wine.sincronizar_ficha_aluno(uuid) FROM wine_anon, wine_autenticado, public;
GRANT EXECUTE ON FUNCTION wine.sincronizar_ficha_aluno(uuid) TO wine_servico;

-- ===== supabase/migrations/20260911015522_f8fec27b-d3a0-491f-b8ea-d2d6fc5c8c86.sql
CREATE OR REPLACE FUNCTION wine_privado.professor_do_aluno(_aluno_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = wine
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM wine.reservas r
    JOIN wine.horarios h ON h.id = r.horario_id
    WHERE r.aluno_id = _aluno_id
      AND h.professor_user_id = wine_auth.uid()
  )
$$;

DROP POLICY IF EXISTS alunos_select_professor ON wine.alunos;

CREATE POLICY alunos_select_professor ON wine.alunos
FOR SELECT TO wine_autenticado
USING (wine_privado.professor_do_aluno(id));

-- ===== supabase/migrations/20260913014827_efe015c3-3408-4f81-92ba-1981638e35cf.sql
-- Etapas 10–13: concorrência, fila, cancelamento e reativação segura.

-- O histórico do WhatsApp passa a aceitar também oportunidades da lista de espera.
-- Registros antigos continuam vinculados a reservas; novos registros de oportunidade
-- ficam vinculados à entrada da fila.
ALTER TABLE wine.whatsapp_notifications
  ALTER COLUMN reserva_id DROP NOT NULL;

ALTER TABLE wine.whatsapp_notifications
  ADD COLUMN IF NOT EXISTS lista_espera_id uuid REFERENCES wine.lista_espera(id) ON DELETE CASCADE;

ALTER TABLE wine.whatsapp_notifications
  DROP CONSTRAINT IF EXISTS whatsapp_notifications_tipo_check;
ALTER TABLE wine.whatsapp_notifications
  ADD CONSTRAINT whatsapp_notifications_tipo_check
  CHECK (tipo IN ('confirmacao','checkin','lembrete','oportunidade'));

ALTER TABLE wine.whatsapp_notifications
  DROP CONSTRAINT IF EXISTS whatsapp_notifications_origem_check;
ALTER TABLE wine.whatsapp_notifications
  ADD CONSTRAINT whatsapp_notifications_origem_check
  CHECK (
    (reserva_id IS NOT NULL AND lista_espera_id IS NULL AND tipo IN ('confirmacao','checkin','lembrete'))
    OR
    (reserva_id IS NULL AND lista_espera_id IS NOT NULL AND tipo = 'oportunidade')
  );

CREATE UNIQUE INDEX IF NOT EXISTS whatsapp_notifications_lista_tipo_key
  ON wine.whatsapp_notifications(lista_espera_id, tipo)
  WHERE lista_espera_id IS NOT NULL;

-- Serializa alterações que ocupam uma vaga pelo registro da própria turma.
CREATE OR REPLACE FUNCTION wine.check_vagas()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine
AS $$
DECLARE
  v_limite integer;
  v_ocupadas integer;
  v_cancelada boolean;
BEGIN
  IF NEW.status <> 'confirmada' THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.status = 'confirmada' THEN RETURN NEW; END IF;

  SELECT h.limite_vagas, h.cancelada
    INTO v_limite, v_cancelada
    FROM wine.horarios h
   WHERE h.id = NEW.horario_id
   FOR UPDATE;

  IF v_limite IS NULL OR v_cancelada IS TRUE THEN
    RAISE EXCEPTION 'CLASS_NOT_AVAILABLE: Esta aula não está disponível.';
  END IF;

  SELECT count(*) INTO v_ocupadas
    FROM wine.reservas r
   WHERE r.horario_id = NEW.horario_id
     AND r.status = 'confirmada'
     AND r.id <> NEW.id;

  IF v_ocupadas >= v_limite THEN
    RAISE EXCEPTION 'Turma lotada: não há vagas disponíveis para este horário.';
  END IF;

  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION wine.check_vagas() FROM PUBLIC, wine_anon, wine_autenticado;

-- Impede confirmar ou reativar reserva de ficha inativa antes das demais validações.
CREATE OR REPLACE FUNCTION wine.validar_aluno_reserva()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine
AS $$
DECLARE
  v_ativo boolean;
BEGIN
  IF NEW.status <> 'confirmada' THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.status = 'confirmada' THEN RETURN NEW; END IF;

  SELECT a.ativo INTO v_ativo
    FROM wine.alunos a
   WHERE a.id = NEW.aluno_id;

  IF v_ativo IS DISTINCT FROM TRUE THEN
    RAISE EXCEPTION 'INACTIVE_STUDENT: Sua ficha de aluno está inativa.';
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION wine.validar_aluno_reserva() FROM PUBLIC, wine_anon, wine_autenticado;

DROP TRIGGER IF EXISTS trg_validar_aluno_reserva ON wine.reservas;
CREATE TRIGGER trg_validar_aluno_reserva
  BEFORE INSERT OR UPDATE OF status ON wine.reservas
  FOR EACH ROW EXECUTE FUNCTION wine.validar_aluno_reserva();

-- Promoção cronológica e exclusiva, com bloqueio da fila e registro para o bot.
CREATE OR REPLACE FUNCTION wine.processar_lista_espera()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine
AS $$
DECLARE
  v_limite integer;
  v_ocupadas integer;
  v_proximo uuid;
  v_telefone text;
BEGIN
  IF TG_OP = 'INSERT' OR (TG_OP = 'UPDATE' AND NEW.status = 'confirmada' AND OLD.status <> 'confirmada') THEN
    UPDATE wine.lista_espera
       SET status = 'aceito'
     WHERE horario_id = NEW.horario_id
       AND aluno_id = NEW.aluno_id
       AND status IN ('aguardando','oportunidade_disponivel');
    RETURN NEW;
  END IF;

  IF TG_OP = 'UPDATE' AND NEW.status = 'cancelada' AND OLD.status <> 'cancelada' THEN
    SELECT h.limite_vagas INTO v_limite
      FROM wine.horarios h
     WHERE h.id = NEW.horario_id
     FOR UPDATE;

    SELECT count(*) INTO v_ocupadas
      FROM wine.reservas r
     WHERE r.horario_id = NEW.horario_id
       AND r.status = 'confirmada';

    IF v_limite IS NOT NULL AND v_ocupadas < v_limite THEN
      UPDATE wine.lista_espera
         SET status = 'expirado'
       WHERE horario_id = NEW.horario_id
         AND status = 'oportunidade_disponivel'
         AND oportunidade_expira_em < now();

      IF NOT EXISTS (
        SELECT 1 FROM wine.lista_espera
         WHERE horario_id = NEW.horario_id
           AND status = 'oportunidade_disponivel'
      ) THEN
        SELECT le.id, a.telefone
          INTO v_proximo, v_telefone
          FROM wine.lista_espera le
          JOIN wine.alunos a ON a.id = le.aluno_id
         WHERE le.horario_id = NEW.horario_id
           AND le.status = 'aguardando'
           AND a.ativo = true
         ORDER BY le.created_at ASC, le.id ASC
         LIMIT 1
         FOR UPDATE OF le SKIP LOCKED;

        IF v_proximo IS NOT NULL THEN
          UPDATE wine.lista_espera
             SET status = 'oportunidade_disponivel',
                 oportunidade_em = now(),
                 oportunidade_expira_em = now() + interval '2 hours'
           WHERE id = v_proximo
             AND status = 'aguardando';

          IF FOUND THEN
            INSERT INTO wine.whatsapp_notifications
              (reserva_id, lista_espera_id, tipo, telefone)
            VALUES
              (NULL, v_proximo, 'oportunidade', v_telefone)
            ON CONFLICT (lista_espera_id, tipo)
              WHERE lista_espera_id IS NOT NULL
              DO NOTHING;
          END IF;
        END IF;
      END IF;
    END IF;
  END IF;

  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION wine.processar_lista_espera() FROM PUBLIC, wine_anon, wine_autenticado;

-- A limpeza é deliberadamente limitada aos três tipos de um ciclo de reserva.
CREATE OR REPLACE FUNCTION wine.reset_whatsapp_on_reativacao()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine
AS $$
BEGIN
  IF OLD.status = 'cancelada' AND NEW.status = 'confirmada' THEN
    DELETE FROM wine.whatsapp_notifications
     WHERE reserva_id = NEW.id
       AND tipo IN ('confirmacao','checkin','lembrete');
    NEW.checkin_em := NULL;
    NEW.presenca := 'pendente';
    NEW.presenca_por := NULL;
    NEW.presenca_em := NULL;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION wine.reset_whatsapp_on_reativacao() FROM PUBLIC, wine_anon, wine_autenticado;

-- Única operação pública para reativar a própria reserva cancelada.
CREATE OR REPLACE FUNCTION wine.reativar_reserva(p_reserva_id uuid)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine
AS $$
DECLARE
  v_reserva wine.reservas%ROWTYPE;
BEGIN
  IF wine_auth.uid() IS NULL THEN RAISE EXCEPTION 'NOT_AUTHENTICATED'; END IF;

  SELECT r.* INTO v_reserva
    FROM wine.reservas r
    JOIN wine.alunos a ON a.id = r.aluno_id
   WHERE r.id = p_reserva_id
     AND a.user_id = wine_auth.uid()
   FOR UPDATE OF r;

  IF v_reserva.id IS NULL THEN RAISE EXCEPTION 'RESERVATION_NOT_FOUND'; END IF;
  IF v_reserva.status = 'confirmada' THEN RETURN v_reserva.id; END IF;

  UPDATE wine.reservas
     SET status = 'confirmada'
   WHERE id = v_reserva.id;

  RETURN v_reserva.id;
END;
$$;
REVOKE EXECUTE ON FUNCTION wine.reativar_reserva(uuid) FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.reativar_reserva(uuid) TO wine_autenticado, wine_servico;

-- ===== supabase/migrations/20260913014900_cecdad22-14da-41fe-8afd-5995e321526d.sql
ALTER FUNCTION wine.reativar_reserva(uuid) SECURITY INVOKER;

DROP POLICY IF EXISTS whatsapp_notifications_no_app_access ON wine.whatsapp_notifications;
CREATE POLICY whatsapp_notifications_no_app_access
  ON wine.whatsapp_notifications
  FOR ALL
  TO wine_autenticado
  USING (false)
  WITH CHECK (false);

-- ===== supabase/migrations/20260916035521_726b3e79-1fbd-43da-80d8-6690ad8a25b2.sql
CREATE OR REPLACE FUNCTION wine.protect_admin_master()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine
AS $$
DECLARE v_email text;
BEGIN
  SELECT lower(email) INTO v_email
  FROM wine_auth.users
  WHERE id = COALESCE(OLD.user_id, NEW.user_id);

  IF v_email = 'epilif.cire@gmail.com'
     AND TG_OP <> 'INSERT'
     AND OLD.role = 'admin_master' THEN
    RAISE EXCEPTION 'O papel do Administrador Master não pode ser alterado.';
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;
REVOKE ALL ON FUNCTION wine.protect_admin_master() FROM PUBLIC, wine_anon, wine_autenticado;

DO $$
DECLARE
  v_user_id uuid;
BEGIN
  SELECT id INTO v_user_id
  FROM wine_auth.users
  WHERE lower(email) = 'epilif.cire@gmail.com'
  LIMIT 1;

  IF v_user_id IS NULL THEN
    -- Banco novo: a conta ainda não existe. Rode docs/admin/admin-master.sql depois do cadastro.
    RAISE NOTICE 'Conta Administrador Master ainda não existe; pulando.';
    RETURN;
  END IF;

  DELETE FROM wine.user_roles
  WHERE user_id = v_user_id
    AND role <> 'admin_master';

  INSERT INTO wine.user_roles (user_id, role)
  VALUES (v_user_id, 'admin_master')
  ON CONFLICT (user_id, role) DO NOTHING;

  UPDATE wine.alunos
  SET ativo = false
  WHERE user_id = v_user_id;
END
$$;

-- ===== supabase/migrations/20260919160119_785b59ad-ca00-4a76-bcb1-9dd8e995927a.sql
CREATE OR REPLACE FUNCTION wine.protect_student_and_reservation_fields()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine, pg_temp
AS $$
DECLARE
  v_is_owner boolean := false;
  v_is_professor boolean := false;
  v_start timestamptz;
BEGIN
  IF wine_auth.role() = 'wine_servico' OR wine_privado.is_admin() THEN
    RETURN NEW;
  END IF;

  IF TG_TABLE_NAME = 'alunos' THEN
    v_is_owner := OLD.user_id = wine_auth.uid();
    IF NOT v_is_owner THEN
      RAISE EXCEPTION 'NOT_ALLOWED: ficha de aluno não pertence ao usuário';
    END IF;

    IF NEW.user_id IS DISTINCT FROM OLD.user_id
      OR NEW.plano_id IS DISTINCT FROM OLD.plano_id
      OR NEW.ativo IS DISTINCT FROM OLD.ativo
      OR NEW.codigo_wbc IS DISTINCT FROM OLD.codigo_wbc
      OR NEW.metadata IS DISTINCT FROM OLD.metadata
      OR NEW.google_calendar_id IS DISTINCT FROM OLD.google_calendar_id
      OR NEW.cpf_mascarado IS DISTINCT FROM OLD.cpf_mascarado
      OR NEW.nascimento_mascarado IS DISTINCT FROM OLD.nascimento_mascarado THEN
      RAISE EXCEPTION 'PROTECTED_STUDENT_FIELDS: campos administrativos não podem ser alterados pelo aluno';
    END IF;
    RETURN NEW;
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM wine.alunos a
    WHERE a.id = OLD.aluno_id AND a.user_id = wine_auth.uid()
  ) INTO v_is_owner;

  SELECT EXISTS (
    SELECT 1 FROM wine.horarios h
    WHERE h.id = OLD.horario_id AND h.professor_user_id = wine_auth.uid()
  ) INTO v_is_professor;

  IF v_is_owner THEN
    IF NEW.aluno_id IS DISTINCT FROM OLD.aluno_id
      OR NEW.horario_id IS DISTINCT FROM OLD.horario_id
      OR NEW.presenca IS DISTINCT FROM OLD.presenca
      OR NEW.presenca_por IS DISTINCT FROM OLD.presenca_por
      OR NEW.presenca_em IS DISTINCT FROM OLD.presenca_em THEN
      RAISE EXCEPTION 'PROTECTED_RESERVATION_FIELDS: aluno não pode alterar campos administrativos da reserva';
    END IF;

    IF NEW.checkin_em IS DISTINCT FROM OLD.checkin_em THEN
      IF OLD.checkin_em IS NOT NULL OR NEW.checkin_em IS NULL THEN
        RAISE EXCEPTION 'CHECKIN_ALREADY_RECORDED: o check-in já foi registrado';
      END IF;
      IF OLD.status <> 'confirmada' OR NEW.status <> 'confirmada' THEN
        RAISE EXCEPTION 'CHECKIN_REQUIRES_CONFIRMED_BOOKING: a reserva precisa estar confirmada';
      END IF;
      SELECT (h.data + h.horario) AT TIME ZONE 'America/Sao_Paulo'
        INTO v_start FROM wine.horarios h WHERE h.id = OLD.horario_id;
      IF v_start IS NULL OR now() < v_start - interval '3 hours' OR now() > v_start + interval '1 hour' THEN
        RAISE EXCEPTION 'CHECKIN_OUTSIDE_WINDOW: check-in permitido de 3h antes até 1h após o início';
      END IF;
      NEW.checkin_em := now();
    END IF;
    RETURN NEW;
  END IF;

  IF v_is_professor THEN
    IF NEW.aluno_id IS DISTINCT FROM OLD.aluno_id
      OR NEW.horario_id IS DISTINCT FROM OLD.horario_id
      OR NEW.status IS DISTINCT FROM OLD.status
      OR NEW.checkin_em IS DISTINCT FROM OLD.checkin_em THEN
      RAISE EXCEPTION 'PROFESSOR_PRESENCE_ONLY: professor pode alterar somente a presença';
    END IF;
    IF NEW.presenca IS DISTINCT FROM OLD.presenca THEN
      NEW.presenca_por := wine_auth.uid();
      NEW.presenca_em := now();
    END IF;
    RETURN NEW;
  END IF;

  RAISE EXCEPTION 'NOT_ALLOWED: atualização não autorizada';
END;
$$;

REVOKE ALL ON FUNCTION wine.protect_student_and_reservation_fields() FROM PUBLIC, wine_anon, wine_autenticado;
GRANT EXECUTE ON FUNCTION wine.protect_student_and_reservation_fields() TO wine_servico;

DROP TRIGGER IF EXISTS trg_protect_student_fields ON wine.alunos;
CREATE TRIGGER trg_protect_student_fields
BEFORE UPDATE ON wine.alunos
FOR EACH ROW EXECUTE FUNCTION wine.protect_student_and_reservation_fields();

DROP TRIGGER IF EXISTS trg_protect_reservation_fields ON wine.reservas;
CREATE TRIGGER trg_protect_reservation_fields
BEFORE UPDATE ON wine.reservas
FOR EACH ROW EXECUTE FUNCTION wine.protect_student_and_reservation_fields();

CREATE OR REPLACE FUNCTION wine.check_limite_semanal()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine, pg_temp
AS $$
DECLARE
  v_plano_id uuid; v_ativo boolean; v_limite integer;
  v_data date; v_ini date; v_count integer; v_venc date;
  v_day_use uuid; v_plano_ok boolean := false;
BEGIN
  IF NEW.status <> 'confirmada' THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.status = 'confirmada' THEN RETURN NEW; END IF;

  SELECT h.data INTO v_data FROM wine.horarios h WHERE h.id = NEW.horario_id;
  v_ini := date_trunc('week', COALESCE(v_data, CURRENT_DATE)::timestamp)::date;
  PERFORM pg_advisory_xact_lock(hashtextextended(NEW.aluno_id::text || ':' || v_ini::text, 0));

  SELECT a.plano_id INTO v_plano_id FROM wine.alunos a WHERE a.id = NEW.aluno_id;

  IF v_plano_id IS NOT NULL THEN
    SELECT p.limite_semanal, p.ativo INTO v_limite, v_ativo FROM wine.planos p WHERE p.id = v_plano_id;
    SELECT COALESCE(ap.proximo_vencimento, ap.data_fim) INTO v_venc
    FROM wine.aluno_planos ap
    WHERE ap.aluno_id = NEW.aluno_id AND ap.status <> 'cancelado'
    ORDER BY ap.data_inicio DESC, ap.created_at DESC LIMIT 1;

    IF v_ativo IS true AND (v_venc IS NULL OR v_venc >= CURRENT_DATE) THEN
      IF v_limite IS NULL THEN
        v_plano_ok := true;
      ELSE
        SELECT count(*) INTO v_count
        FROM wine.reservas r
        JOIN wine.horarios h ON h.id = r.horario_id
        WHERE r.aluno_id = NEW.aluno_id AND r.status = 'confirmada' AND r.id <> NEW.id
          AND h.cancelada = false AND h.data >= v_ini AND h.data < v_ini + 7
          AND NOT EXISTS (SELECT 1 FROM wine.day_uses d WHERE d.reserva_id = r.id);
        IF v_count < v_limite THEN v_plano_ok := true; END IF;
      END IF;
    END IF;
  END IF;

  IF v_plano_ok THEN RETURN NEW; END IF;

  UPDATE wine.day_uses d SET status = 'vencido'
  WHERE d.aluno_id = NEW.aluno_id AND d.status = 'disponivel'
    AND d.validade IS NOT NULL AND d.validade < CURRENT_DATE;

  SELECT d.id INTO v_day_use FROM wine.day_uses d
  WHERE d.aluno_id = NEW.aluno_id AND d.status = 'disponivel'
  ORDER BY d.validade NULLS LAST, d.created_at LIMIT 1 FOR UPDATE;

  IF v_day_use IS NOT NULL THEN
    UPDATE wine.day_uses SET status = 'reservado', reserva_id = NEW.id, utilizado_em = now()
    WHERE id = v_day_use;
    RETURN NEW;
  END IF;

  IF v_plano_id IS NULL OR v_ativo IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'NO_ACTIVE_PLAN: Você ainda não possui um plano ativo. Escolha um plano ou compre um Day Use para reservar sua aula.';
  END IF;
  IF v_venc IS NOT NULL AND v_venc < CURRENT_DATE THEN
    RAISE EXCEPTION 'PLAN_EXPIRED: Seu plano está vencido. Renove seu plano para voltar a reservar aulas.';
  END IF;
  RAISE EXCEPTION 'WEEKLY_PLAN_LIMIT_REACHED: Seu plano permite até % aula(s) por semana. Para realizar mais aulas, faça upgrade do seu plano ou compre um Day Use.', v_limite;
END;
$$;

REVOKE ALL ON FUNCTION wine.check_limite_semanal() FROM PUBLIC, wine_anon, wine_autenticado;
GRANT EXECUTE ON FUNCTION wine.check_limite_semanal() TO wine_servico;

-- ===== supabase/migrations/20260925023230_base_pagamentos_e_status.sql
-- Peças que existiam só no banco do Lovable e faltavam no repositório.
-- Sem isso as migrations não recriam o banco do zero. Idempotente: não muda bancos que já têm.
ALTER TYPE wine.contrato_status ADD VALUE IF NOT EXISTS 'aguardando_pagamento';

CREATE TABLE IF NOT EXISTS wine.pagamentos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  aluno_id uuid REFERENCES wine.alunos(id) ON DELETE CASCADE,
  user_id uuid,
  plano_id uuid REFERENCES wine.planos(id),
  aluno_plano_id uuid REFERENCES wine.aluno_planos(id) ON DELETE CASCADE,
  valor_centavos integer NOT NULL DEFAULT 0,
  forma_pagamento text NOT NULL DEFAULT 'presencial',
  origem text NOT NULL DEFAULT 'manual',
  status text NOT NULL DEFAULT 'pendente',
  pago_em timestamptz,
  registrado_por uuid,
  provedor text,
  id_externo text,
  chave_idempotencia text UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE wine.pagamentos ENABLE ROW LEVEL SECURITY;


-- ===== supabase/migrations/20260925023231_c1ce6cbb-0837-4e8d-8816-c45f8a6d27e1.sql
CREATE UNIQUE INDEX IF NOT EXISTS aluno_planos_pendente_unico_por_aluno_uidx
  ON wine.aluno_planos (aluno_id)
  WHERE status = 'aguardando_pagamento'::wine.contrato_status;

GRANT SELECT ON wine.pagamentos TO wine_autenticado;
GRANT ALL ON wine.pagamentos TO wine_servico;
REVOKE INSERT, UPDATE, DELETE ON wine.pagamentos FROM wine_autenticado, wine_anon;

DROP POLICY IF EXISTS pagamentos_select_own_or_admin ON wine.pagamentos;
CREATE POLICY pagamentos_select_own_or_admin
ON wine.pagamentos
FOR SELECT
TO wine_autenticado
USING (
  wine_privado.is_admin()
  OR EXISTS (
    SELECT 1
    FROM wine.alunos a
    WHERE a.id = pagamentos.aluno_id
      AND a.user_id = wine_auth.uid()
  )
);

CREATE OR REPLACE FUNCTION wine.ativar_plano(p_plano_id uuid)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine, pg_temp
AS $$
DECLARE
  v_aluno_id uuid;
  v_ativo boolean;
  v_preco integer;
  v_tipo text;
  v_contrato_id uuid;
BEGIN
  IF wine_auth.uid() IS NULL THEN
    RAISE EXCEPTION 'NOT_AUTHENTICATED';
  END IF;

  v_aluno_id := wine.ensure_current_student();
  IF v_aluno_id IS NULL THEN
    RAISE EXCEPTION 'NO_STUDENT_RECORD: Não foi possível localizar sua ficha de aluno.';
  END IF;

  SELECT p.ativo, p.preco_centavos, p.tipo
    INTO v_ativo, v_preco, v_tipo
  FROM wine.planos p
  WHERE p.id = p_plano_id;

  IF v_ativo IS DISTINCT FROM true OR v_tipo = 'avulso' THEN
    RAISE EXCEPTION 'PLAN_NOT_AVAILABLE: Este plano não está disponível.';
  END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended('selecao-plano:' || v_aluno_id::text, 0));

  SELECT ap.id
    INTO v_contrato_id
  FROM wine.aluno_planos ap
  WHERE ap.aluno_id = v_aluno_id
    AND ap.status = 'aguardando_pagamento'
  FOR UPDATE;

  IF v_contrato_id IS NULL THEN
    INSERT INTO wine.aluno_planos (
      aluno_id, plano_id, data_inicio, data_fim, proximo_vencimento,
      valor_centavos, status, observacao
    ) VALUES (
      v_aluno_id, p_plano_id, NULL, NULL, NULL,
      COALESCE(v_preco, 0), 'aguardando_pagamento', 'Pagamento presencial pendente'
    )
    RETURNING id INTO v_contrato_id;
  ELSE
    UPDATE wine.aluno_planos
       SET plano_id = p_plano_id,
           data_inicio = NULL,
           data_fim = NULL,
           proximo_vencimento = NULL,
           valor_centavos = COALESCE(v_preco, 0),
           observacao = 'Pagamento presencial pendente'
     WHERE id = v_contrato_id;
  END IF;

  RETURN v_contrato_id;
END;
$$;

REVOKE ALL ON FUNCTION wine.ativar_plano(uuid) FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.ativar_plano(uuid) TO wine_autenticado;

CREATE OR REPLACE FUNCTION wine.registrar_pagamento_presencial(p_aluno_plano_id uuid)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine, pg_temp
AS $$
DECLARE
  v_contrato wine.aluno_planos%ROWTYPE;
  v_plano wine.planos%ROWTYPE;
  v_user_id uuid;
  v_inicio date;
  v_vencimento date;
  v_pagamento_id uuid;
  v_vencimento_atual date;
BEGIN
  IF wine_auth.uid() IS NULL THEN
    RAISE EXCEPTION 'NOT_AUTHENTICATED';
  END IF;
  IF NOT wine_privado.is_admin() THEN
    RAISE EXCEPTION 'NOT_AUTHORIZED: Apenas administradores podem confirmar pagamentos.';
  END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended('pagamento-plano:' || p_aluno_plano_id::text, 0));

  SELECT * INTO v_contrato
  FROM wine.aluno_planos
  WHERE id = p_aluno_plano_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'PLAN_CONTRACT_NOT_FOUND';
  END IF;
  IF v_contrato.status <> 'aguardando_pagamento' THEN
    IF EXISTS (
      SELECT 1 FROM wine.pagamentos p
      WHERE p.aluno_plano_id = p_aluno_plano_id AND p.status = 'pago'
    ) THEN
      RAISE EXCEPTION 'PAYMENT_ALREADY_REGISTERED';
    END IF;
    RAISE EXCEPTION 'PAYMENT_NOT_PENDING';
  END IF;

  SELECT * INTO v_plano
  FROM wine.planos
  WHERE id = v_contrato.plano_id;
  IF NOT FOUND OR v_plano.ativo IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'PLAN_NOT_AVAILABLE';
  END IF;

  IF EXISTS (
    SELECT 1 FROM wine.pagamentos p
    WHERE p.aluno_plano_id = p_aluno_plano_id AND p.status = 'pago'
  ) THEN
    RAISE EXCEPTION 'PAYMENT_ALREADY_REGISTERED';
  END IF;

  SELECT a.user_id INTO v_user_id
  FROM wine.alunos a
  WHERE a.id = v_contrato.aluno_id;

  SELECT max(COALESCE(ap.proximo_vencimento, ap.data_fim))
    INTO v_vencimento_atual
  FROM wine.aluno_planos ap
  WHERE ap.aluno_id = v_contrato.aluno_id
    AND ap.status IN ('ativo', 'proximo_vencimento')
    AND ap.plano_id = v_contrato.plano_id
    AND ap.id <> v_contrato.id;

  v_inicio := GREATEST(CURRENT_DATE, COALESCE(v_vencimento_atual, CURRENT_DATE));
  v_vencimento := (v_inicio + (GREATEST(COALESCE(v_plano.duracao_meses, 1), 1) || ' months')::interval)::date;

  UPDATE wine.aluno_planos
     SET status = 'cancelado',
         data_fim = COALESCE(data_fim, CURRENT_DATE)
   WHERE aluno_id = v_contrato.aluno_id
     AND id <> v_contrato.id
     AND status IN ('ativo', 'proximo_vencimento', 'vencido');

  UPDATE wine.aluno_planos
     SET status = 'ativo',
         data_inicio = v_inicio,
         data_fim = v_vencimento,
         proximo_vencimento = v_vencimento,
         observacao = 'Pagamento presencial confirmado'
   WHERE id = v_contrato.id;

  INSERT INTO wine.pagamentos (
    aluno_id, user_id, plano_id, aluno_plano_id, valor_centavos,
    forma_pagamento, origem, status, pago_em, registrado_por,
    provedor, id_externo, chave_idempotencia
  ) VALUES (
    v_contrato.aluno_id, v_user_id, v_contrato.plano_id, v_contrato.id,
    v_contrato.valor_centavos, 'presencial', 'manual', 'pago', now(), wine_auth.uid(),
    NULL, NULL, 'mensalidade:' || v_contrato.id::text
  )
  RETURNING id INTO v_pagamento_id;

  UPDATE wine.alunos
     SET plano_id = v_contrato.plano_id
   WHERE id = v_contrato.aluno_id;

  RETURN v_pagamento_id;
END;
$$;

REVOKE ALL ON FUNCTION wine.registrar_pagamento_presencial(uuid) FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.registrar_pagamento_presencial(uuid) TO wine_autenticado;

-- ===== supabase/migrations/20260926013018_4b1b5d0d-c9dc-45bd-845a-0f8527858b5a.sql
CREATE OR REPLACE FUNCTION wine.check_limite_semanal()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine, pg_temp
AS $function$
DECLARE
  v_plano_id uuid; v_ativo boolean; v_limite integer;
  v_data date; v_ini date; v_count integer; v_venc date;
  v_day_use uuid; v_plano_ok boolean := false; v_contrato_ok boolean := false;
BEGIN
  IF NEW.status <> 'confirmada' THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.status = 'confirmada' THEN RETURN NEW; END IF;
  SELECT h.data INTO v_data FROM wine.horarios h WHERE h.id = NEW.horario_id;
  v_ini := date_trunc('week', COALESCE(v_data, CURRENT_DATE)::timestamp)::date;
  PERFORM pg_advisory_xact_lock(hashtextextended(NEW.aluno_id::text || ':' || v_ini::text, 0));
  SELECT a.plano_id INTO v_plano_id FROM wine.alunos a WHERE a.id = NEW.aluno_id;
  IF v_plano_id IS NOT NULL THEN
    SELECT p.limite_semanal, p.ativo INTO v_limite, v_ativo FROM wine.planos p WHERE p.id = v_plano_id;
    SELECT COALESCE(ap.proximo_vencimento, ap.data_fim) INTO v_venc
    FROM wine.aluno_planos ap
    WHERE ap.aluno_id = NEW.aluno_id AND ap.plano_id = v_plano_id
      AND ap.status IN ('ativo', 'proximo_vencimento', 'vencido')
    ORDER BY ap.data_inicio DESC NULLS LAST, ap.created_at DESC LIMIT 1;
    v_contrato_ok := FOUND;
    IF v_ativo IS true AND v_contrato_ok AND v_venc IS NOT NULL AND v_venc >= CURRENT_DATE THEN
      IF v_limite IS NULL THEN
        v_plano_ok := true;
      ELSE
        SELECT count(*) INTO v_count
        FROM wine.reservas r JOIN wine.horarios h ON h.id = r.horario_id
        WHERE r.aluno_id = NEW.aluno_id AND r.status = 'confirmada' AND r.id <> NEW.id
          AND h.cancelada = false AND h.data >= v_ini AND h.data < v_ini + 7
          AND NOT EXISTS (SELECT 1 FROM wine.day_uses d WHERE d.reserva_id = r.id);
        IF v_count < v_limite THEN v_plano_ok := true; END IF;
      END IF;
    END IF;
  END IF;
  IF v_plano_ok THEN RETURN NEW; END IF;
  UPDATE wine.day_uses d SET status = 'vencido'
  WHERE d.aluno_id = NEW.aluno_id AND d.status = 'disponivel'
    AND d.validade IS NOT NULL AND d.validade < CURRENT_DATE;
  SELECT d.id INTO v_day_use FROM wine.day_uses d
  WHERE d.aluno_id = NEW.aluno_id AND d.status = 'disponivel'
  ORDER BY d.validade NULLS LAST, d.created_at LIMIT 1 FOR UPDATE;
  IF v_day_use IS NOT NULL THEN
    UPDATE wine.day_uses SET status = 'reservado', reserva_id = NEW.id, utilizado_em = now() WHERE id = v_day_use;
    RETURN NEW;
  END IF;
  IF v_plano_id IS NULL OR v_ativo IS DISTINCT FROM true OR NOT v_contrato_ok THEN
    RAISE EXCEPTION 'NO_ACTIVE_PLAN: Você ainda não possui um plano ativo. Escolha um plano ou compre um Day Use para reservar sua aula.';
  END IF;
  IF v_venc IS NULL OR v_venc < CURRENT_DATE THEN
    RAISE EXCEPTION 'PLAN_EXPIRED: Seu plano está vencido. Renove seu plano para voltar a reservar aulas.';
  END IF;
  RAISE EXCEPTION 'WEEKLY_PLAN_LIMIT_REACHED: Seu plano permite até % aula(s) por semana. Para realizar mais aulas, faça upgrade do seu plano ou compre um Day Use.', v_limite;
END;
$function$;

CREATE OR REPLACE FUNCTION wine.registrar_pagamento_presencial(p_aluno_plano_id uuid)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine, pg_temp
AS $$
DECLARE
  v_contrato wine.aluno_planos%ROWTYPE;
  v_plano wine.planos%ROWTYPE;
  v_user_id uuid;
  v_inicio date;
  v_vencimento date;
  v_pagamento_id uuid;
  v_vencimento_atual date;
BEGIN
  IF wine_auth.uid() IS NULL THEN RAISE EXCEPTION 'NOT_AUTHENTICATED'; END IF;
  IF NOT wine_privado.is_admin() THEN RAISE EXCEPTION 'NOT_AUTHORIZED: Apenas administradores podem confirmar pagamentos.'; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended('pagamento-plano:' || p_aluno_plano_id::text, 0));
  SELECT * INTO v_contrato FROM wine.aluno_planos WHERE id = p_aluno_plano_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'PLAN_CONTRACT_NOT_FOUND'; END IF;
  IF v_contrato.status <> 'aguardando_pagamento' THEN
    IF EXISTS (SELECT 1 FROM wine.pagamentos p WHERE p.aluno_plano_id = p_aluno_plano_id AND p.status = 'pago') THEN
      RAISE EXCEPTION 'PAYMENT_ALREADY_REGISTERED';
    END IF;
    RAISE EXCEPTION 'PAYMENT_NOT_PENDING';
  END IF;
  SELECT * INTO v_plano FROM wine.planos WHERE id = v_contrato.plano_id;
  IF NOT FOUND OR v_plano.ativo IS DISTINCT FROM true THEN RAISE EXCEPTION 'PLAN_NOT_AVAILABLE'; END IF;
  IF EXISTS (SELECT 1 FROM wine.pagamentos p WHERE p.aluno_plano_id = p_aluno_plano_id AND p.status = 'pago') THEN
    RAISE EXCEPTION 'PAYMENT_ALREADY_REGISTERED';
  END IF;
  SELECT a.user_id INTO v_user_id FROM wine.alunos a WHERE a.id = v_contrato.aluno_id FOR UPDATE;
  SELECT max(COALESCE(ap.proximo_vencimento, ap.data_fim)) INTO v_vencimento_atual
  FROM wine.aluno_planos ap WHERE ap.aluno_id = v_contrato.aluno_id
    AND ap.status IN ('ativo', 'proximo_vencimento') AND ap.plano_id = v_contrato.plano_id AND ap.id <> v_contrato.id;
  v_inicio := GREATEST(CURRENT_DATE, COALESCE(v_vencimento_atual, CURRENT_DATE));
  v_vencimento := (v_inicio + (GREATEST(COALESCE(v_plano.duracao_meses, 1), 1) || ' months')::interval)::date;
  UPDATE wine.aluno_planos SET status = 'cancelado', data_fim = LEAST(COALESCE(data_fim, CURRENT_DATE), CURRENT_DATE)
  WHERE aluno_id = v_contrato.aluno_id AND id <> v_contrato.id AND status IN ('ativo', 'proximo_vencimento', 'vencido');
  UPDATE wine.aluno_planos SET status = 'ativo', data_inicio = v_inicio, data_fim = v_vencimento,
    proximo_vencimento = v_vencimento, observacao = 'Pagamento presencial confirmado' WHERE id = v_contrato.id;
  INSERT INTO wine.pagamentos (aluno_id, user_id, plano_id, aluno_plano_id, valor_centavos,
    forma_pagamento, origem, status, pago_em, registrado_por, provedor, id_externo, chave_idempotencia)
  VALUES (v_contrato.aluno_id, v_user_id, v_contrato.plano_id, v_contrato.id,
    v_contrato.valor_centavos, 'presencial', 'manual', 'pago', now(), wine_auth.uid(), NULL, NULL,
    'mensalidade:' || v_contrato.id::text) RETURNING id INTO v_pagamento_id;
  UPDATE wine.alunos SET plano_id = v_contrato.plano_id WHERE id = v_contrato.aluno_id;
  RETURN v_pagamento_id;
END;
$$;
REVOKE ALL ON FUNCTION wine.registrar_pagamento_presencial(uuid) FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.registrar_pagamento_presencial(uuid) TO wine_autenticado;

-- ===== supabase/migrations/20261125000000_aluno_planos_data_inicio_nullable.sql
-- Contrato aguardando pagamento ainda não tem data de início (preenchida ao confirmar o pagamento).
ALTER TABLE wine.aluno_planos ALTER COLUMN data_inicio DROP NOT NULL;


-- ===== supabase/migrations/20261125000100_notificacao_plano_pendente.sql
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


-- ===== supabase/migrations/20261125000200_regras_planos.sql
-- Regras de acesso por plano:
--   dias_permitidos: dias da semana liberados (1 = segunda ... 7 = domingo). Vazio = todos.
--   modalidades_permitidas: turmas liberadas. Vazio = todas.
--   preco_recorrencia_centavos: valor da renovação com desconto (só trimestrais).
-- Também passa a valer o limite mensal e "ilimitado" ignora os limites.

ALTER TABLE wine.planos
  ADD COLUMN IF NOT EXISTS dias_permitidos smallint[],
  ADD COLUMN IF NOT EXISTS modalidades_permitidas uuid[],
  ADD COLUMN IF NOT EXISTS preco_recorrencia_centavos integer;

CREATE OR REPLACE FUNCTION wine.check_limite_semanal()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine, pg_temp
AS $function$
DECLARE
  v_plano wine.planos%ROWTYPE;
  v_plano_id uuid;
  v_data date; v_modalidade uuid; v_ini date; v_ini_mes date;
  v_count integer; v_venc date;
  v_day_use uuid; v_plano_ok boolean := false; v_contrato_ok boolean := false;
  v_motivo text;
BEGIN
  IF NEW.status <> 'confirmada' THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.status = 'confirmada' THEN RETURN NEW; END IF;

  SELECT h.data, h.modalidade_id INTO v_data, v_modalidade
  FROM wine.horarios h WHERE h.id = NEW.horario_id;
  v_data := COALESCE(v_data, CURRENT_DATE);
  v_ini := date_trunc('week', v_data::timestamp)::date;
  v_ini_mes := date_trunc('month', v_data::timestamp)::date;
  PERFORM pg_advisory_xact_lock(hashtextextended(NEW.aluno_id::text || ':' || v_ini::text, 0));

  SELECT a.plano_id INTO v_plano_id FROM wine.alunos a WHERE a.id = NEW.aluno_id;
  IF v_plano_id IS NOT NULL THEN
    SELECT * INTO v_plano FROM wine.planos p WHERE p.id = v_plano_id;
    SELECT COALESCE(ap.proximo_vencimento, ap.data_fim) INTO v_venc
    FROM wine.aluno_planos ap
    WHERE ap.aluno_id = NEW.aluno_id AND ap.plano_id = v_plano_id
      AND ap.status IN ('ativo', 'proximo_vencimento', 'vencido')
    ORDER BY ap.data_inicio DESC NULLS LAST, ap.created_at DESC LIMIT 1;
    v_contrato_ok := FOUND;

    IF v_plano.ativo IS true AND v_contrato_ok AND v_venc IS NOT NULL AND v_venc >= CURRENT_DATE THEN
      IF cardinality(v_plano.dias_permitidos) > 0
         AND NOT (extract(isodow FROM v_data)::smallint = ANY (v_plano.dias_permitidos)) THEN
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
    AND d.validade IS NOT NULL AND d.validade < CURRENT_DATE;
  SELECT d.id INTO v_day_use FROM wine.day_uses d
  WHERE d.aluno_id = NEW.aluno_id AND d.status = 'disponivel'
  ORDER BY d.validade NULLS LAST, d.created_at LIMIT 1 FOR UPDATE;
  IF v_day_use IS NOT NULL THEN
    UPDATE wine.day_uses SET status = 'reservado', reserva_id = NEW.id, utilizado_em = now() WHERE id = v_day_use;
    RETURN NEW;
  END IF;

  IF v_plano_id IS NULL OR v_plano.ativo IS DISTINCT FROM true OR NOT v_contrato_ok THEN
    RAISE EXCEPTION 'NO_ACTIVE_PLAN: Você ainda não possui um plano ativo. Escolha um plano ou compre um Day Use para reservar sua aula.';
  END IF;
  IF v_venc IS NULL OR v_venc < CURRENT_DATE THEN
    RAISE EXCEPTION 'PLAN_EXPIRED: Seu plano está vencido. Renove seu plano para voltar a reservar aulas.';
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
GRANT EXECUTE ON FUNCTION wine.check_limite_semanal() TO wine_servico;


-- ===== supabase/migrations/20261125000300_recorrencia_cartao.sql
-- Recorrência no cartão de crédito (só planos com valor de recorrência, ou seja, trimestrais).
-- O aluno pede a recorrência ao escolher o plano; o admin ativa a chave depois de
-- configurar a cobrança no cartão. O cadastro do aluno mostra o sinalizador.

ALTER TABLE wine.aluno_planos
  ADD COLUMN IF NOT EXISTS recorrencia_solicitada boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS recorrencia_ativa boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS recorrencia_ativada_em timestamptz,
  ADD COLUMN IF NOT EXISTS recorrencia_ativada_por uuid;

-- Aluno: pedir (ou desistir) da recorrência no próprio contrato.
CREATE OR REPLACE FUNCTION wine.solicitar_recorrencia(p_aluno_plano_id uuid, p_solicitar boolean)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_aluno text;
  v_plano text;
  v_preco_rec integer;
BEGIN
  IF wine_auth.uid() IS NULL THEN RAISE EXCEPTION 'NOT_AUTHENTICATED'; END IF;

  SELECT a.nome, p.nome, p.preco_recorrencia_centavos
    INTO v_aluno, v_plano, v_preco_rec
  FROM wine.aluno_planos ap
  JOIN wine.alunos a ON a.id = ap.aluno_id
  LEFT JOIN wine.planos p ON p.id = ap.plano_id
  WHERE ap.id = p_aluno_plano_id AND a.user_id = wine_auth.uid()
    AND ap.status IN ('aguardando_pagamento', 'ativo', 'proximo_vencimento');
  IF NOT FOUND THEN RAISE EXCEPTION 'NOT_AUTHORIZED: Contrato não encontrado.'; END IF;
  IF p_solicitar AND COALESCE(v_preco_rec, 0) <= 0 THEN
    RAISE EXCEPTION 'RECURRENCE_NOT_AVAILABLE: Este plano não tem recorrência.';
  END IF;

  UPDATE wine.aluno_planos
     SET recorrencia_solicitada = p_solicitar,
         recorrencia_ativa = CASE WHEN p_solicitar THEN recorrencia_ativa ELSE false END
   WHERE id = p_aluno_plano_id;

  IF p_solicitar THEN
    INSERT INTO wine.notificacoes (titulo, mensagem, tipo)
    VALUES (
      'Recorrência no cartão solicitada',
      coalesce(v_aluno, 'Um aluno') || ' quer deixar o plano ' || coalesce(v_plano, '') ||
        ' recorrente no cartão. Ative a chave em Financeiro depois de configurar a cobrança.',
      'admin_plano_pendente'
    );
  END IF;
END;
$$;
REVOKE ALL ON FUNCTION wine.solicitar_recorrencia(uuid, boolean) FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.solicitar_recorrencia(uuid, boolean) TO wine_autenticado;

-- Admin: ativar ou desativar a chave da recorrência.
CREATE OR REPLACE FUNCTION wine.definir_recorrencia(p_aluno_plano_id uuid, p_ativa boolean)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
BEGIN
  IF NOT wine_privado.is_admin() THEN
    RAISE EXCEPTION 'NOT_AUTHORIZED: Apenas administradores podem ativar a recorrência.';
  END IF;
  UPDATE wine.aluno_planos
     SET recorrencia_ativa = p_ativa,
         recorrencia_solicitada = CASE WHEN p_ativa THEN true ELSE recorrencia_solicitada END,
         recorrencia_ativada_em = CASE WHEN p_ativa THEN now() ELSE NULL END,
         recorrencia_ativada_por = CASE WHEN p_ativa THEN wine_auth.uid() ELSE NULL END
   WHERE id = p_aluno_plano_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'NOT_FOUND: Contrato não encontrado.'; END IF;
END;
$$;
REVOKE ALL ON FUNCTION wine.definir_recorrencia(uuid, boolean) FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.definir_recorrencia(uuid, boolean) TO wine_autenticado;


-- ===== supabase/migrations/20261125000400_login_usuario.sql
-- Login por nome de usuário OU e-mail; e-mail opcional no cadastro.
-- Contas sem e-mail usam um endereço interno <usuario>@sem-email.wbc.invalid,
-- que nunca é exibido nem recebe mensagens.

ALTER TABLE wine.profiles ADD COLUMN IF NOT EXISTS username text;
CREATE UNIQUE INDEX IF NOT EXISTS profiles_username_unico ON wine.profiles (lower(username));

CREATE OR REPLACE FUNCTION wine.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_nome text;
  v_role app_role;
  v_username text;
  v_email text;
BEGIN
  v_nome := COALESCE(NEW.raw_user_meta_data->>'nome', NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1));
  v_username := nullif(lower(trim(NEW.raw_user_meta_data->>'username')), '');
  v_email := CASE WHEN NEW.email ILIKE '%@sem-email.wbc.invalid' THEN NULL ELSE NEW.email END;

  BEGIN
    INSERT INTO wine.profiles (id, nome, foto_url, username)
      VALUES (NEW.id, v_nome, NEW.raw_user_meta_data->>'avatar_url', v_username)
      ON CONFLICT (id) DO NOTHING;
  EXCEPTION WHEN OTHERS THEN
    RAISE WARNING 'handle_new_user: falha ao criar profile de %: %', NEW.id, SQLERRM;
  END;

  v_role := CASE WHEN lower(NEW.email) = 'winebarbellclub@gmail.com' THEN 'admin'::app_role ELSE 'aluno'::app_role END;

  BEGIN
    INSERT INTO wine.user_roles (user_id, role) VALUES (NEW.id, v_role)
      ON CONFLICT (user_id, role) DO NOTHING;
  EXCEPTION WHEN OTHERS THEN
    RAISE WARNING 'handle_new_user: falha ao criar papel de %: %', NEW.id, SQLERRM;
  END;

  IF v_role <> 'admin' THEN
    BEGIN
      INSERT INTO wine.alunos (user_id, nome, email) VALUES (NEW.id, v_nome, v_email)
        ON CONFLICT (user_id) DO NOTHING;
    EXCEPTION WHEN OTHERS THEN
      RAISE WARNING 'handle_new_user: falha ao criar ficha de %: %', NEW.id, SQLERRM;
    END;
  END IF;

  RETURN NEW;
END; $$;


-- ===== supabase/migrations/20261125000500_dias_acesso_livre.sql
-- Dias de acesso livre: o aluno usa o espaço (ex.: treino de força no sábado),
-- mas não reserva aulas nesses dias. Ex.: Flagship = aulas seg-qui + acesso livre sáb.
ALTER TABLE wine.planos ADD COLUMN IF NOT EXISTS dias_acesso_livre smallint[];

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
  v_count integer; v_venc date;
  v_day_use uuid; v_plano_ok boolean := false; v_contrato_ok boolean := false;
  v_motivo text;
BEGIN
  IF NEW.status <> 'confirmada' THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.status = 'confirmada' THEN RETURN NEW; END IF;

  SELECT h.data, h.modalidade_id INTO v_data, v_modalidade
  FROM wine.horarios h WHERE h.id = NEW.horario_id;
  v_data := COALESCE(v_data, CURRENT_DATE);
  v_dow := extract(isodow FROM v_data)::smallint;
  v_ini := date_trunc('week', v_data::timestamp)::date;
  v_ini_mes := date_trunc('month', v_data::timestamp)::date;
  PERFORM pg_advisory_xact_lock(hashtextextended(NEW.aluno_id::text || ':' || v_ini::text, 0));

  SELECT a.plano_id INTO v_plano_id FROM wine.alunos a WHERE a.id = NEW.aluno_id;
  IF v_plano_id IS NOT NULL THEN
    SELECT * INTO v_plano FROM wine.planos p WHERE p.id = v_plano_id;
    SELECT COALESCE(ap.proximo_vencimento, ap.data_fim) INTO v_venc
    FROM wine.aluno_planos ap
    WHERE ap.aluno_id = NEW.aluno_id AND ap.plano_id = v_plano_id
      AND ap.status IN ('ativo', 'proximo_vencimento', 'vencido')
    ORDER BY ap.data_inicio DESC NULLS LAST, ap.created_at DESC LIMIT 1;
    v_contrato_ok := FOUND;

    IF v_plano.ativo IS true AND v_contrato_ok AND v_venc IS NOT NULL AND v_venc >= CURRENT_DATE THEN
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
    AND d.validade IS NOT NULL AND d.validade < CURRENT_DATE;
  SELECT d.id INTO v_day_use FROM wine.day_uses d
  WHERE d.aluno_id = NEW.aluno_id AND d.status = 'disponivel'
  ORDER BY d.validade NULLS LAST, d.created_at LIMIT 1 FOR UPDATE;
  IF v_day_use IS NOT NULL THEN
    UPDATE wine.day_uses SET status = 'reservado', reserva_id = NEW.id, utilizado_em = now() WHERE id = v_day_use;
    RETURN NEW;
  END IF;

  IF v_plano_id IS NULL OR v_plano.ativo IS DISTINCT FROM true OR NOT v_contrato_ok THEN
    RAISE EXCEPTION 'NO_ACTIVE_PLAN: Você ainda não possui um plano ativo. Escolha um plano ou compre um Day Use para reservar sua aula.';
  END IF;
  IF v_venc IS NULL OR v_venc < CURRENT_DATE THEN
    RAISE EXCEPTION 'PLAN_EXPIRED: Seu plano está vencido. Renove seu plano para voltar a reservar aulas.';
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
GRANT EXECUTE ON FUNCTION wine.check_limite_semanal() TO wine_servico;


-- ===== supabase/migrations/20261125000600_bucket_avatars.sql
-- Bucket das fotos de perfil (as regras de acesso já existem nas migrations anteriores).
-- Privado: as fotos são abertas por link assinado (signedAvatar).
INSERT INTO wine_storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('avatars', 'avatars', false, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'])
ON CONFLICT (id) DO NOTHING;


-- ===== supabase/migrations/20261125000700_whatsapp_bot_status.sql
-- Situação da conexão do bot de WhatsApp (uma linha só).
-- O bot envia o estado e o QR Code pelo app (/api/public/whatsapp/status, com token);
-- só administradores leem. O QR aparece em Administração Master → WhatsApp do bot.
CREATE TABLE IF NOT EXISTS wine.whatsapp_bot_status (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  estado text NOT NULL DEFAULT 'desconhecido'
    CHECK (estado IN ('desconhecido', 'conectado', 'desconectado', 'aguardando_qr')),
  qr text,
  numero text,
  atualizado_em timestamptz NOT NULL DEFAULT now()
);
INSERT INTO wine.whatsapp_bot_status (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

ALTER TABLE wine.whatsapp_bot_status ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON wine.whatsapp_bot_status TO wine_autenticado;
GRANT ALL ON wine.whatsapp_bot_status TO wine_servico;
REVOKE INSERT, UPDATE, DELETE ON wine.whatsapp_bot_status FROM wine_autenticado, wine_anon;

DROP POLICY IF EXISTS whatsapp_bot_status_admin ON wine.whatsapp_bot_status;
CREATE POLICY whatsapp_bot_status_admin ON wine.whatsapp_bot_status
  FOR SELECT TO wine_autenticado USING (wine_privado.is_admin());


-- ===== supabase/migrations/20261125000800_aviso_evento_novo.sql
-- Aviso para os alunos quando um evento é publicado (aparece em "Avisos recentes" no Início).
-- Um aviso por evento; some junto se o evento for apagado.
ALTER TABLE wine.notificacoes
  ADD COLUMN IF NOT EXISTS evento_id uuid REFERENCES wine.eventos(id) ON DELETE CASCADE;
CREATE UNIQUE INDEX IF NOT EXISTS notificacoes_evento_unico
  ON wine.notificacoes (evento_id) WHERE evento_id IS NOT NULL;

CREATE OR REPLACE FUNCTION wine.notificar_evento_publicado()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_quando text;
BEGIN
  IF NEW.publicado IS NOT TRUE THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.publicado IS TRUE THEN RETURN NEW; END IF;

  v_quando := to_char(NEW.data, 'DD/MM')
    || CASE WHEN NEW.horario IS NOT NULL THEN ' às ' || to_char(NEW.horario, 'HH24:MI') ELSE '' END
    || CASE WHEN coalesce(NEW.local, '') <> '' THEN ' · ' || NEW.local ELSE '' END;

  INSERT INTO wine.notificacoes (titulo, mensagem, tipo, evento_id)
  VALUES ('Novo evento: ' || NEW.titulo, v_quando, 'evento', NEW.id)
  ON CONFLICT (evento_id) WHERE evento_id IS NOT NULL DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_notificar_evento_publicado ON wine.eventos;
CREATE TRIGGER trg_notificar_evento_publicado
  AFTER INSERT OR UPDATE OF publicado ON wine.eventos
  FOR EACH ROW EXECUTE FUNCTION wine.notificar_evento_publicado();


-- ===== supabase/migrations/20261127000100_correcoes_auditoria.sql
-- Correções da auditoria de 27/11/2026 (reservas, Day Use, validade, limites, permissões).
-- "Hoje" e horários sempre no fuso de Brasília.

CREATE OR REPLACE FUNCTION wine.hoje_brasilia()
RETURNS date LANGUAGE sql STABLE AS
$$ SELECT (now() AT TIME ZONE 'America/Sao_Paulo')::date $$;

-- 1) Day Use em reserva nova: a reserva ainda não existe quando o gatilho BEFORE liga o
--    Day Use a ela. A chave estrangeira passa a ser conferida só no fim da transação.
ALTER TABLE wine.day_uses DROP CONSTRAINT IF EXISTS day_uses_reserva_id_fkey;
ALTER TABLE wine.day_uses
  ADD CONSTRAINT day_uses_reserva_id_fkey FOREIGN KEY (reserva_id)
  REFERENCES wine.reservas(id) ON DELETE SET NULL DEFERRABLE INITIALLY DEFERRED;

-- 2 e 3) Validade comparada com a DATA DA AULA; trava por mês além da trava por semana.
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
    ORDER BY ap.data_inicio DESC NULLS LAST, ap.created_at DESC LIMIT 1;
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
  SELECT d.id INTO v_day_use FROM wine.day_uses d
  WHERE d.aluno_id = NEW.aluno_id AND d.status = 'disponivel'
    AND (d.validade IS NULL OR d.validade >= v_data)
  ORDER BY d.validade NULLS LAST, d.created_at LIMIT 1 FOR UPDATE;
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

-- 4 a 7 e 9) Regras de reserva para quem não é administrador:
--   não reservar nem reativar aula que já começou; não cancelar aula que já começou ou
--   com presença/check-in; reserva nasce sem presença; e (para todos) não ter duas aulas
--   confirmadas no mesmo dia e horário.
CREATE OR REPLACE FUNCTION wine.guard_reserva()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO wine, pg_temp
AS $$
DECLARE
  v_inicio timestamptz;
  v_data date; v_hora time;
  v_admin boolean := wine_auth.role() = 'wine_servico' OR wine_privado.is_admin();
  v_ativando boolean := NEW.status = 'confirmada'
    AND (TG_OP = 'INSERT' OR OLD.status IS DISTINCT FROM 'confirmada');
BEGIN
  SELECT h.data, h.horario, (h.data + h.horario) AT TIME ZONE 'America/Sao_Paulo'
    INTO v_data, v_hora, v_inicio
    FROM wine.horarios h WHERE h.id = NEW.horario_id;

  -- Mesmo dia e horário (vale para todos).
  IF v_ativando AND EXISTS (
    SELECT 1 FROM wine.reservas r JOIN wine.horarios h ON h.id = r.horario_id
    WHERE r.aluno_id = NEW.aluno_id AND r.status = 'confirmada' AND r.id <> NEW.id
      AND h.cancelada = false AND h.data = v_data AND h.horario = v_hora
  ) THEN
    RAISE EXCEPTION 'DUPLICATE_TIME_SLOT: Você já tem uma aula reservada neste dia e horário.';
  END IF;

  IF v_admin THEN RETURN NEW; END IF;

  IF TG_OP = 'INSERT' THEN
    -- Presença e check-in só pela administração/professor ou pelo fluxo de check-in.
    NEW.presenca := 'pendente';
    NEW.presenca_por := NULL;
    NEW.presenca_em := NULL;
    NEW.checkin_em := NULL;
  END IF;

  IF v_ativando AND v_inicio IS NOT NULL AND v_inicio <= now() THEN
    RAISE EXCEPTION 'CLASS_ALREADY_STARTED: Esta aula já começou ou já passou.';
  END IF;

  IF TG_OP = 'UPDATE' AND OLD.status = 'confirmada' AND NEW.status = 'cancelada' THEN
    IF OLD.presenca = 'presente' OR OLD.checkin_em IS NOT NULL THEN
      RAISE EXCEPTION 'CANCEL_NOT_ALLOWED: Esta aula já tem presença registrada e não pode ser cancelada.';
    END IF;
    IF v_inicio IS NOT NULL AND v_inicio <= now() THEN
      RAISE EXCEPTION 'CANCEL_NOT_ALLOWED: Não é possível cancelar uma aula que já começou.';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION wine.guard_reserva() FROM PUBLIC, wine_anon, wine_autenticado;

-- Roda antes das checagens de vaga e de plano (ordem alfabética dos gatilhos).
DROP TRIGGER IF EXISTS trg_a_guard_reserva ON wine.reservas;
CREATE TRIGGER trg_a_guard_reserva
  BEFORE INSERT OR UPDATE ON wine.reservas
  FOR EACH ROW EXECUTE FUNCTION wine.guard_reserva();

-- 6) Aluno não apaga reserva (só cancela); apagar é só da administração.
DROP POLICY IF EXISTS reservas_delete_own_or_admin ON wine.reservas;
DROP POLICY IF EXISTS reservas_delete_admin ON wine.reservas;
CREATE POLICY reservas_delete_admin ON wine.reservas
  FOR DELETE TO wine_autenticado USING (wine_privado.is_admin());

-- Se a administração apagar uma reserva paga com Day Use, o Day Use volta.
CREATE OR REPLACE FUNCTION wine.devolver_day_use_ao_apagar()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO wine AS $$
BEGIN
  UPDATE wine.day_uses
     SET status = CASE WHEN validade IS NOT NULL AND validade < wine.hoje_brasilia()
                       THEN 'vencido'::wine.day_use_status ELSE 'disponivel'::wine.day_use_status END,
         reserva_id = NULL, utilizado_em = NULL
   WHERE reserva_id = OLD.id AND status = 'reservado';
  RETURN OLD;
END; $$;
DROP TRIGGER IF EXISTS trg_devolver_day_use_ao_apagar ON wine.reservas;
CREATE TRIGGER trg_devolver_day_use_ao_apagar
  BEFORE DELETE ON wine.reservas
  FOR EACH ROW EXECUTE FUNCTION wine.devolver_day_use_ao_apagar();

-- Day Use devolvido no cancelamento: validade conferida no dia de Brasília.
CREATE OR REPLACE FUNCTION wine.devolver_day_use()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO wine AS $function$
BEGIN
  IF NEW.status = 'cancelada' AND OLD.status <> 'cancelada' THEN
    UPDATE wine.day_uses
       SET status = CASE WHEN validade IS NOT NULL AND validade < wine.hoje_brasilia()
                         THEN 'vencido'::wine.day_use_status ELSE 'disponivel'::wine.day_use_status END,
           reserva_id = NULL,
           utilizado_em = NULL
     WHERE reserva_id = NEW.id AND status = 'reservado';
  END IF;
  RETURN NEW;
END; $function$;


-- ===== supabase/migrations/20261127000200_renovacao_antecipada.sql
-- Regressão da v1.11.0: renovação antecipada deixava o aluno sem contrato válido até o
-- início da renovação. O pagamento cancelava (e encurtava) o contrato atual e a checagem
-- de reserva só olhava o contrato mais recente.

-- 1) Pagamento: na renovação antecipada do mesmo plano, o contrato atual segue até o fim.
CREATE OR REPLACE FUNCTION wine.registrar_pagamento_presencial(p_aluno_plano_id uuid)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO wine, 'pg_temp'
AS $function$
DECLARE
  v_contrato wine.aluno_planos%ROWTYPE;
  v_plano wine.planos%ROWTYPE;
  v_user_id uuid;
  v_inicio date;
  v_vencimento date;
  v_pagamento_id uuid;
  v_vencimento_atual date;
BEGIN
  IF wine_auth.uid() IS NULL THEN RAISE EXCEPTION 'NOT_AUTHENTICATED'; END IF;
  IF NOT wine_privado.is_admin() THEN RAISE EXCEPTION 'NOT_AUTHORIZED: Apenas administradores podem confirmar pagamentos.'; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended('pagamento-plano:' || p_aluno_plano_id::text, 0));
  SELECT * INTO v_contrato FROM wine.aluno_planos WHERE id = p_aluno_plano_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'PLAN_CONTRACT_NOT_FOUND'; END IF;
  IF v_contrato.status <> 'aguardando_pagamento' THEN
    IF EXISTS (SELECT 1 FROM wine.pagamentos p WHERE p.aluno_plano_id = p_aluno_plano_id AND p.status = 'pago') THEN
      RAISE EXCEPTION 'PAYMENT_ALREADY_REGISTERED';
    END IF;
    RAISE EXCEPTION 'PAYMENT_NOT_PENDING';
  END IF;
  SELECT * INTO v_plano FROM wine.planos WHERE id = v_contrato.plano_id;
  IF NOT FOUND OR v_plano.ativo IS DISTINCT FROM true THEN RAISE EXCEPTION 'PLAN_NOT_AVAILABLE'; END IF;
  IF EXISTS (SELECT 1 FROM wine.pagamentos p WHERE p.aluno_plano_id = p_aluno_plano_id AND p.status = 'pago') THEN
    RAISE EXCEPTION 'PAYMENT_ALREADY_REGISTERED';
  END IF;
  SELECT a.user_id INTO v_user_id FROM wine.alunos a WHERE a.id = v_contrato.aluno_id FOR UPDATE;
  SELECT max(COALESCE(ap.proximo_vencimento, ap.data_fim)) INTO v_vencimento_atual
  FROM wine.aluno_planos ap WHERE ap.aluno_id = v_contrato.aluno_id
    AND ap.status IN ('ativo', 'proximo_vencimento') AND ap.plano_id = v_contrato.plano_id AND ap.id <> v_contrato.id;
  v_inicio := GREATEST(wine.hoje_brasilia(), COALESCE(v_vencimento_atual, wine.hoje_brasilia()));
  v_vencimento := (v_inicio + (GREATEST(COALESCE(v_plano.duracao_meses, 1), 1) || ' months')::interval)::date;
  -- Renovação antecipada do mesmo plano: o contrato atual continua valendo até o fim
  -- (a renovação começa no vencimento dele). Só encerra contratos de outro plano ou já vencidos.
  UPDATE wine.aluno_planos
     SET status = 'cancelado',
         data_fim = LEAST(COALESCE(data_fim, wine.hoje_brasilia()), wine.hoje_brasilia())
   WHERE aluno_id = v_contrato.aluno_id AND id <> v_contrato.id
     AND status IN ('ativo', 'proximo_vencimento', 'vencido')
     AND NOT (
       plano_id = v_contrato.plano_id
       AND COALESCE(proximo_vencimento, data_fim) >= wine.hoje_brasilia()
       AND v_inicio > wine.hoje_brasilia()
     );
  UPDATE wine.aluno_planos SET status = 'ativo', data_inicio = v_inicio, data_fim = v_vencimento,
    proximo_vencimento = v_vencimento, observacao = 'Pagamento presencial confirmado' WHERE id = v_contrato.id;
  INSERT INTO wine.pagamentos (aluno_id, user_id, plano_id, aluno_plano_id, valor_centavos,
    forma_pagamento, origem, status, pago_em, registrado_por, provedor, id_externo, chave_idempotencia)
  VALUES (v_contrato.aluno_id, v_user_id, v_contrato.plano_id, v_contrato.id,
    v_contrato.valor_centavos, 'presencial', 'manual', 'pago', now(), wine_auth.uid(), NULL, NULL,
    'mensalidade:' || v_contrato.id::text) RETURNING id INTO v_pagamento_id;
  UPDATE wine.alunos SET plano_id = v_contrato.plano_id WHERE id = v_contrato.aluno_id;
  RETURN v_pagamento_id;
END;
$function$;
REVOKE ALL ON FUNCTION wine.registrar_pagamento_presencial(uuid) FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.registrar_pagamento_presencial(uuid) TO wine_autenticado;

-- 2) Reserva: usa o contrato que cobre a data da aula.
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
  SELECT d.id INTO v_day_use FROM wine.day_uses d
  WHERE d.aluno_id = NEW.aluno_id AND d.status = 'disponivel'
    AND (d.validade IS NULL OR d.validade >= v_data)
  ORDER BY d.validade NULLS LAST, d.created_at LIMIT 1 FOR UPDATE;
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

-- 3) Reparo: contratos encerrados por renovação antecipada voltam a valer até o vencimento
--    original, que é exatamente o início da renovação.
UPDATE wine.aluno_planos antigo
   SET status = 'ativo',
       data_fim = antigo.proximo_vencimento
  FROM wine.aluno_planos novo
 WHERE antigo.status = 'cancelado'
   AND novo.aluno_id = antigo.aluno_id
   AND novo.plano_id = antigo.plano_id
   AND novo.id <> antigo.id
   AND novo.status IN ('ativo', 'proximo_vencimento')
   AND antigo.proximo_vencimento IS NOT NULL
   AND novo.data_inicio = antigo.proximo_vencimento
   AND antigo.proximo_vencimento >= wine.hoje_brasilia();


-- ===== supabase/migrations/20261129000100_whatsapp_avisos_admin.sql
-- Avisos de WhatsApp para a administração:
--   * novo_cadastro   — aluno criou a conta (vai o nome e o contato dele);
--   * plano_escolhido — aluno escolheu um plano e precisa finalizar o pagamento.
-- O bot lê a fila pelo app (/api/public/whatsapp/avisos, com token), envia a
-- mensagem + o cartão de contato do aluno e marca como enviado.
-- Também passa a gravar o WhatsApp informado no cadastro.

-- 1) Configuração: para quais números os avisos vão (vazio = o próprio número do bot).
CREATE TABLE IF NOT EXISTS wine.whatsapp_config (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  avisos_ativos boolean NOT NULL DEFAULT true,
  numeros_avisos text[] NOT NULL DEFAULT '{}',
  atualizado_em timestamptz NOT NULL DEFAULT now()
);
INSERT INTO wine.whatsapp_config (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

ALTER TABLE wine.whatsapp_config ENABLE ROW LEVEL SECURITY;
GRANT SELECT, UPDATE ON wine.whatsapp_config TO wine_autenticado;
GRANT ALL ON wine.whatsapp_config TO wine_servico;
REVOKE INSERT, DELETE ON wine.whatsapp_config FROM wine_autenticado, wine_anon;

DROP POLICY IF EXISTS whatsapp_config_admin_select ON wine.whatsapp_config;
CREATE POLICY whatsapp_config_admin_select ON wine.whatsapp_config
  FOR SELECT TO wine_autenticado USING (wine_privado.is_admin());
DROP POLICY IF EXISTS whatsapp_config_admin_update ON wine.whatsapp_config;
CREATE POLICY whatsapp_config_admin_update ON wine.whatsapp_config
  FOR UPDATE TO wine_autenticado USING (wine_privado.is_admin()) WITH CHECK (wine_privado.is_admin());

-- 2) Fila de avisos.
CREATE TABLE IF NOT EXISTS wine.whatsapp_avisos_admin (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo text NOT NULL CHECK (tipo IN ('novo_cadastro', 'plano_escolhido')),
  aluno_id uuid REFERENCES wine.alunos(id) ON DELETE CASCADE,
  referencia_id uuid,
  nome text,
  telefone text,
  plano text,
  valor_centavos integer,
  criado_em timestamptz NOT NULL DEFAULT now(),
  enviado_em timestamptz
);
CREATE INDEX IF NOT EXISTS whatsapp_avisos_admin_pendentes
  ON wine.whatsapp_avisos_admin (criado_em) WHERE enviado_em IS NULL;
-- Um aviso de cadastro por aluno; um aviso por contrato de plano.
CREATE UNIQUE INDEX IF NOT EXISTS whatsapp_avisos_admin_cadastro_unico
  ON wine.whatsapp_avisos_admin (aluno_id) WHERE tipo = 'novo_cadastro';
CREATE UNIQUE INDEX IF NOT EXISTS whatsapp_avisos_admin_plano_unico
  ON wine.whatsapp_avisos_admin (referencia_id, plano) WHERE tipo = 'plano_escolhido';

ALTER TABLE wine.whatsapp_avisos_admin ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON wine.whatsapp_avisos_admin TO wine_autenticado;
GRANT ALL ON wine.whatsapp_avisos_admin TO wine_servico;
REVOKE INSERT, UPDATE, DELETE ON wine.whatsapp_avisos_admin FROM wine_autenticado, wine_anon;
DROP POLICY IF EXISTS whatsapp_avisos_admin_select ON wine.whatsapp_avisos_admin;
CREATE POLICY whatsapp_avisos_admin_select ON wine.whatsapp_avisos_admin
  FOR SELECT TO wine_autenticado USING (wine_privado.is_admin());

-- 3) Cadastro grava o WhatsApp informado (metadata "telefone").
CREATE OR REPLACE FUNCTION wine.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_nome text;
  v_role app_role;
  v_username text;
  v_email text;
  v_telefone text;
BEGIN
  v_nome := COALESCE(NEW.raw_user_meta_data->>'nome', NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1));
  v_username := nullif(lower(trim(NEW.raw_user_meta_data->>'username')), '');
  v_email := CASE WHEN NEW.email ILIKE '%@sem-email.wbc.invalid' THEN NULL ELSE NEW.email END;
  v_telefone := nullif(trim(NEW.raw_user_meta_data->>'telefone'), '');

  BEGIN
    INSERT INTO wine.profiles (id, nome, foto_url, username, telefone)
      VALUES (NEW.id, v_nome, NEW.raw_user_meta_data->>'avatar_url', v_username, v_telefone)
      ON CONFLICT (id) DO NOTHING;
  EXCEPTION WHEN OTHERS THEN
    RAISE WARNING 'handle_new_user: falha ao criar profile de %: %', NEW.id, SQLERRM;
  END;

  v_role := CASE WHEN lower(NEW.email) = 'winebarbellclub@gmail.com' THEN 'admin'::app_role ELSE 'aluno'::app_role END;

  BEGIN
    INSERT INTO wine.user_roles (user_id, role) VALUES (NEW.id, v_role)
      ON CONFLICT (user_id, role) DO NOTHING;
  EXCEPTION WHEN OTHERS THEN
    RAISE WARNING 'handle_new_user: falha ao criar papel de %: %', NEW.id, SQLERRM;
  END;

  IF v_role <> 'admin' THEN
    BEGIN
      INSERT INTO wine.alunos (user_id, nome, email, telefone, whatsapp_optin)
        VALUES (NEW.id, v_nome, v_email, v_telefone, true)
        -- A ficha pode já ter sido criada pelo gatilho do papel (user_roles);
        -- nesse caso só completa o WhatsApp.
        ON CONFLICT (user_id) DO UPDATE
          SET telefone = COALESCE(wine.alunos.telefone, EXCLUDED.telefone);
    EXCEPTION WHEN OTHERS THEN
      RAISE WARNING 'handle_new_user: falha ao criar ficha de %: %', NEW.id, SQLERRM;
    END;
  END IF;

  RETURN NEW;
END; $$;

-- 4) Aviso de novo cadastro. Dispara quando a ficha de quem se cadastrou pelo app
--    ganha telefone (no cadastro ou, para quem entrou pelo Google, ao informar
--    o WhatsApp logo depois). Fichas criadas pelo admin (sem conta) não avisam.
CREATE OR REPLACE FUNCTION wine.aviso_whatsapp_novo_cadastro()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
BEGIN
  IF NEW.user_id IS NULL OR nullif(trim(NEW.telefone), '') IS NULL THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'UPDATE' AND nullif(trim(OLD.telefone), '') IS NOT NULL THEN
    RETURN NEW; -- só troca de número, não é cadastro novo
  END IF;
  IF NEW.created_at < now() - interval '2 days' THEN
    RETURN NEW; -- aluno antigo completando o perfil
  END IF;
  IF EXISTS (SELECT 1 FROM wine.user_roles r
             WHERE r.user_id = NEW.user_id AND r.role IN ('admin', 'admin_master', 'professor')) THEN
    RETURN NEW;
  END IF;

  INSERT INTO wine.whatsapp_avisos_admin (tipo, aluno_id, nome, telefone)
  VALUES ('novo_cadastro', NEW.id, NEW.nome, NEW.telefone)
  ON CONFLICT DO NOTHING;
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RAISE WARNING 'aviso_whatsapp_novo_cadastro: %', SQLERRM;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION wine.aviso_whatsapp_novo_cadastro() FROM PUBLIC, wine_anon, wine_autenticado;

DROP TRIGGER IF EXISTS trg_aviso_whatsapp_novo_cadastro ON wine.alunos;
CREATE TRIGGER trg_aviso_whatsapp_novo_cadastro
  AFTER INSERT OR UPDATE OF telefone ON wine.alunos
  FOR EACH ROW EXECUTE FUNCTION wine.aviso_whatsapp_novo_cadastro();

-- 5) Aviso de plano escolhido (junto do aviso que já aparece no app).
CREATE OR REPLACE FUNCTION wine.notificar_plano_pendente()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
DECLARE
  v_aluno text;
  v_telefone text;
  v_plano text;
  v_valor integer;
BEGIN
  IF NEW.status <> 'aguardando_pagamento' THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'UPDATE' AND OLD.plano_id IS NOT DISTINCT FROM NEW.plano_id THEN
    RETURN NEW;
  END IF;

  SELECT a.nome, a.telefone INTO v_aluno, v_telefone FROM wine.alunos a WHERE a.id = NEW.aluno_id;
  SELECT p.nome, p.preco_centavos INTO v_plano, v_valor FROM wine.planos p WHERE p.id = NEW.plano_id;

  INSERT INTO wine.notificacoes (titulo, mensagem, tipo)
  VALUES (
    'Novo plano aguardando pagamento',
    coalesce(v_aluno, 'Um aluno') || ' escolheu o plano ' || coalesce(v_plano, '') || '. Confirme o pagamento em Financeiro.',
    'admin_plano_pendente'
  );

  BEGIN
    INSERT INTO wine.whatsapp_avisos_admin (tipo, aluno_id, referencia_id, nome, telefone, plano, valor_centavos)
    VALUES ('plano_escolhido', NEW.aluno_id, NEW.id, v_aluno, v_telefone, v_plano,
            coalesce(nullif(NEW.valor_centavos, 0), v_valor))
    ON CONFLICT DO NOTHING;
  EXCEPTION WHEN OTHERS THEN
    RAISE WARNING 'notificar_plano_pendente: aviso WhatsApp falhou: %', SQLERRM;
  END;
  RETURN NEW;
END;
$$;


-- ===== supabase/migrations/20261129000200_fichas_inativas.sql
-- Alunos não são mais excluídos: a ficha é desativada e pode ser reativada.
-- 1) Contas de aluno que ficaram sem ficha (excluídas antes) voltam como fichas INATIVAS,
--    com o mesmo ID WBC do perfil.
-- 2) A exclusão de ficha pelo app deixa de existir (só ativar/desativar).
-- 3) Ficha inativa não gera aviso de "novo cadastro" no WhatsApp.

-- 3) primeiro, para a recriação abaixo não disparar avisos.
CREATE OR REPLACE FUNCTION wine.aviso_whatsapp_novo_cadastro()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = wine
AS $$
BEGIN
  IF NEW.user_id IS NULL OR NEW.ativo IS NOT TRUE OR nullif(trim(NEW.telefone), '') IS NULL THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'UPDATE' AND nullif(trim(OLD.telefone), '') IS NOT NULL THEN
    RETURN NEW; -- só troca de número, não é cadastro novo
  END IF;
  IF NEW.created_at < now() - interval '2 days' THEN
    RETURN NEW; -- aluno antigo completando o perfil
  END IF;
  IF EXISTS (SELECT 1 FROM wine.user_roles r
             WHERE r.user_id = NEW.user_id AND r.role IN ('admin', 'admin_master', 'professor')) THEN
    RETURN NEW;
  END IF;

  INSERT INTO wine.whatsapp_avisos_admin (tipo, aluno_id, nome, telefone)
  VALUES ('novo_cadastro', NEW.id, NEW.nome, NEW.telefone)
  ON CONFLICT DO NOTHING;
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RAISE WARNING 'aviso_whatsapp_novo_cadastro: %', SQLERRM;
  RETURN NEW;
END;
$$;

-- 1) Recria como inativas as fichas das contas de aluno que ficaram sem ficha.
INSERT INTO wine.alunos (user_id, nome, email, telefone, ativo, whatsapp_optin)
SELECT u.id,
       COALESCE(nullif(p.nome, ''), u.raw_user_meta_data->>'nome', u.raw_user_meta_data->>'full_name',
                split_part(u.email, '@', 1), 'Aluno'),
       CASE WHEN u.email ILIKE '%@sem-email.wbc.invalid' THEN NULL ELSE lower(u.email) END,
       nullif(p.telefone, ''),
       false,
       true
FROM wine_auth.users u
LEFT JOIN wine.profiles p ON p.id = u.id
WHERE NOT EXISTS (SELECT 1 FROM wine.alunos a WHERE a.user_id = u.id)
  AND NOT EXISTS (SELECT 1 FROM wine.user_roles r
                  WHERE r.user_id = u.id AND r.role IN ('admin', 'admin_master', 'professor'))
  AND lower(coalesce(u.email, '')) <> 'epilif.cire@gmail.com'
ON CONFLICT (user_id) DO NOTHING;

-- 2) Sem exclusão de ficha pelo app (admin desativa em vez de excluir).
REVOKE DELETE ON wine.alunos FROM wine_autenticado, wine_anon;

-- Conferência: fichas inativas.
SELECT a.codigo_wbc, a.nome, a.ativo FROM wine.alunos a WHERE a.ativo = false ORDER BY a.codigo_wbc;


-- ===== supabase/migrations/20261129000300_aviso_plano_confirmado.sql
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


-- ===== supabase/migrations/20261129000400_email_interno_oculto.sql
-- Quem se cadastra sem e-mail usa um endereço interno <usuario>@sem-email.wbc.invalid
-- só para o login. Ele nunca deve aparecer na ficha do aluno.
-- A ficha podia herdar esse endereço pelo gatilho do papel (sincronizar_ficha_aluno).

CREATE OR REPLACE FUNCTION wine.limpar_email_interno_aluno()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = wine
AS $$
BEGIN
  IF NEW.email ILIKE '%@sem-email.wbc.invalid' THEN
    NEW.email := NULL;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_limpar_email_interno_aluno ON wine.alunos;
CREATE TRIGGER trg_limpar_email_interno_aluno
  BEFORE INSERT OR UPDATE OF email ON wine.alunos
  FOR EACH ROW EXECUTE FUNCTION wine.limpar_email_interno_aluno();

-- Corrige as fichas que já ficaram com o endereço interno.
UPDATE wine.alunos SET email = NULL WHERE email ILIKE '%@sem-email.wbc.invalid';


-- ===== supabase/migrations/20261129000500_inscricoes_eventos.sql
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


-- ===== supabase/migrations/20261129000600_banner_eventos_visivel.sql
-- Banners de eventos ficam no bucket privado "avatars" (mesmo das fotos de perfil),
-- e a regra só deixava cada aluno abrir os arquivos da própria pasta.
-- Resultado: o admin via o banner, os alunos não.
-- Agora qualquer pessoa logada pode abrir a imagem de um evento PUBLICADO.
-- As fotos de perfil continuam privadas.

DROP POLICY IF EXISTS avatars_select_banner_evento ON wine_storage.objects;
CREATE POLICY avatars_select_banner_evento ON wine_storage.objects
  FOR SELECT TO wine_autenticado
  USING (
    bucket_id = 'avatars'
    AND EXISTS (
      SELECT 1 FROM wine.eventos e
      WHERE e.publicado AND e.imagem_url = wine_storage.objects.name
    )
  );

CREATE INDEX IF NOT EXISTS eventos_imagem_url_idx ON wine.eventos (imagem_url) WHERE imagem_url IS NOT NULL;


-- ===== supabase/migrations/20261222000100_codigos_senha.sql
-- Recuperar senha por código de 6 números (padrão EFCsys, skill recuperar-senha).
-- Só o HMAC do código fica aqui; o código em si nunca é gravado.
-- Só o servidor (wine_servico) lê e grava: RLS ligado e nenhuma política.
create table if not exists wine.codigos_senha (
  id          bigint generated always as identity primary key,
  profile_id  uuid not null references wine.profiles(id) on delete cascade,
  codigo_hash text not null,
  expira_em   timestamptz not null,
  tentativas  integer not null default 0,
  usado       boolean not null default false,
  created_at  timestamptz not null default now()
);
create index if not exists codigos_senha_profile_idx on wine.codigos_senha (profile_id, created_at desc);
alter table wine.codigos_senha enable row level security;
revoke all on wine.codigos_senha from wine_anon, wine_autenticado;
grant all on wine.codigos_senha to wine_servico;


-- ===== supabase/pendente/v1.24.0_day_use_regras_do_plano.sql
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


-- ===== supabase/pendente/v1.28.0_duas_etapas.sql
-- v1.28.0 — Duas etapas (Google Authenticator) para Administrador e Admin Master. Ver docs/duas-etapas.md.
-- Rodar no SQL Editor do Supabase (pode rodar de novo; não apaga nada).
-- Admin que já cadastrou o autenticador só tem acesso de admin com a sessão que passou pelo código (aal2).
-- Admin que ainda não cadastrou continua entrando só com a senha, e o app pede o cadastro logo depois.
-- Aluno e professor não mudam.
CREATE OR REPLACE FUNCTION wine_privado.duas_etapas_ok()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT coalesce((SELECT wine_auth.jwt()) ->> 'aal', 'aal1') = 'aal2'
      OR NOT EXISTS (SELECT 1 FROM wine_auth.mfa_factors f
                     WHERE f.user_id = (SELECT wine_auth.uid()) AND f.status = 'verified');
$$;
REVOKE ALL ON FUNCTION wine_privado.duas_etapas_ok() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION wine_privado.duas_etapas_ok() TO wine_autenticado, wine_anon, wine_servico;

-- Mesmas regras de antes; papel de admin de quem está logado passa a exigir o código.
-- (wine.has_role e wine.is_admin foram apagadas na migração 20260803051341 e não voltam.)
CREATE OR REPLACE FUNCTION wine_privado.has_role(_user_id uuid, _role wine.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = wine
AS $$
  SELECT EXISTS (SELECT 1 FROM wine.user_roles WHERE user_id = _user_id AND role = _role)
     AND (_role::text NOT IN ('admin', 'admin_master') OR _user_id IS DISTINCT FROM wine_auth.uid() OR wine_privado.duas_etapas_ok())
$$;


CREATE OR REPLACE FUNCTION wine_privado.is_admin_master()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO wine
AS $$
  SELECT EXISTS (
    SELECT 1 FROM wine_auth.users u
    WHERE u.id = wine_auth.uid() AND lower(u.email) = 'epilif.cire@gmail.com'
  ) AND wine_privado.duas_etapas_ok()
$$;

