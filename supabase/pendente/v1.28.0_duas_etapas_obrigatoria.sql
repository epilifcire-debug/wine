-- Rodar só depois que todos os administradores cadastraram o Google Authenticator.
-- A partir daqui, a senha sozinha não dá acesso de admin a ninguém, nem a quem ainda não cadastrou.
-- Aluno e professor continuam iguais. Para voltar, rode de novo v1.28.0_duas_etapas.sql.
CREATE OR REPLACE FUNCTION private.duas_etapas_ok()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT coalesce((SELECT auth.jwt()) ->> 'aal', 'aal1') = 'aal2';
$$;
