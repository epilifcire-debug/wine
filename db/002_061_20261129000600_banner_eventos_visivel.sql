-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20261129000600_banner_eventos_visivel.sql. Não editar à mão.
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

