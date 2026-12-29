-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20261129000200_fichas_inativas.sql. Não editar à mão.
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

