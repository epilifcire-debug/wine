-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20260901014047_fe812be8-0e2e-4223-a156-ce0b0cce24c3.sql. Não editar à mão.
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
