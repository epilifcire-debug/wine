-- v2.0.2: indicadores do admin contados no banco (antes o navegador baixava até 2.000 reservas e somava).
-- Uma linha por aula com reserva ou fila no período. SECURITY INVOKER: as policies continuam valendo (só admin vê tudo).
CREATE OR REPLACE FUNCTION wine.indicadores_aulas(desde date)
RETURNS TABLE (
  horario_id uuid,
  horario text,
  modalidade text,
  limite_vagas integer,
  confirmadas integer,
  presentes integer,
  faltas integer,
  canceladas integer,
  fila integer
)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = wine
AS $$
  WITH r AS (
    SELECT r.horario_id,
      count(*) FILTER (WHERE r.status = 'confirmada' AND NOT h.cancelada) AS confirmadas,
      count(*) FILTER (WHERE r.status = 'confirmada' AND NOT h.cancelada AND r.presenca = 'presente') AS presentes,
      count(*) FILTER (WHERE r.status = 'confirmada' AND NOT h.cancelada AND r.presenca = 'falta') AS faltas,
      count(*) FILTER (WHERE r.status = 'cancelada') AS canceladas
    FROM wine.reservas r JOIN wine.horarios h ON h.id = r.horario_id
    WHERE h.data >= desde
    GROUP BY r.horario_id
  ), f AS (
    SELECT l.horario_id, count(*) AS fila
    FROM wine.lista_espera l
    WHERE l.status NOT IN ('removido', 'cancelado') AND l.created_at >= desde::timestamptz
    GROUP BY l.horario_id
  )
  SELECT h.id, left(h.horario::text, 5), coalesce(m.nome, 'Aula'), coalesce(h.limite_vagas, 0),
    coalesce(r.confirmadas, 0)::int, coalesce(r.presentes, 0)::int, coalesce(r.faltas, 0)::int,
    coalesce(r.canceladas, 0)::int, coalesce(f.fila, 0)::int
  FROM wine.horarios h
  LEFT JOIN wine.modalidades m ON m.id = h.modalidade_id
  LEFT JOIN r ON r.horario_id = h.id
  LEFT JOIN f ON f.horario_id = h.id
  WHERE r.horario_id IS NOT NULL OR f.horario_id IS NOT NULL;
$$;
REVOKE EXECUTE ON FUNCTION wine.indicadores_aulas(date) FROM PUBLIC, wine_anon;
GRANT EXECUTE ON FUNCTION wine.indicadores_aulas(date) TO wine_autenticado, wine_servico;
