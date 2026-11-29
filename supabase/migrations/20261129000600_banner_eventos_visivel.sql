-- Banners de eventos ficam no bucket privado "avatars" (mesmo das fotos de perfil),
-- e a regra só deixava cada aluno abrir os arquivos da própria pasta.
-- Resultado: o admin via o banner, os alunos não.
-- Agora qualquer pessoa logada pode abrir a imagem de um evento PUBLICADO.
-- As fotos de perfil continuam privadas.

DROP POLICY IF EXISTS avatars_select_banner_evento ON storage.objects;
CREATE POLICY avatars_select_banner_evento ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'avatars'
    AND EXISTS (
      SELECT 1 FROM public.eventos e
      WHERE e.publicado AND e.imagem_url = storage.objects.name
    )
  );

CREATE INDEX IF NOT EXISTS eventos_imagem_url_idx ON public.eventos (imagem_url) WHERE imagem_url IS NOT NULL;
