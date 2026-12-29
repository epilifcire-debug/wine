-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260902033802_99f9eb59-176a-4944-b441-cf4a6704fd83.sql. Não editar à mão.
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
