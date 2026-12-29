-- GERADO por scripts/gerar-schema.mjs. Admin só entra com o Google Authenticator.
-- Rodar só depois que todos os administradores cadastraram o Google Authenticator.
-- A partir daqui, a senha sozinha não dá acesso de admin a ninguém, nem a quem ainda não cadastrou.
-- Aluno e professor continuam iguais. Para voltar, rode de novo v1.28.0_duas_etapas.sql.
CREATE OR REPLACE FUNCTION wine_privado.duas_etapas_ok()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT coalesce((SELECT wine_auth.jwt()) ->> 'aal', 'aal1') = 'aal2';
$$;
