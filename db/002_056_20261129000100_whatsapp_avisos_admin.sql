-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20261129000100_whatsapp_avisos_admin.sql. Não editar à mão.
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

