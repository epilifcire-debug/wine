-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260911015522_f8fec27b-d3a0-491f-b8ea-d2d6fc5c8c86.sql. Não editar à mão.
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
