-- O que o Supabase dava pronto, no mínimo que as migrações do Wine usam.
-- Schemas e papéis: scripts/papeis-admin.mjs (uma vez, com o usuário do painel).
-- Login (wine_auth.*): criado pelo GoTrue oficial ao subir, antes deste arquivo.

-- Permissões padrão do Supabase (tabelas novas já nascem com GRANT; quem decide é a policy)
grant usage on schema wine, wine_privado, wine_storage to wine_anon, wine_autenticado, wine_servico;
grant usage on schema wine_auth to wine_anon, wine_autenticado, wine_servico;
alter default privileges in schema wine grant all on tables to wine_anon, wine_autenticado, wine_servico;
alter default privileges in schema wine grant all on sequences to wine_anon, wine_autenticado, wine_servico;
alter default privileges in schema wine grant execute on functions to wine_anon, wine_autenticado, wine_servico;
alter default privileges in schema wine_privado grant execute on functions to wine_anon, wine_autenticado, wine_servico;
grant execute on all functions in schema wine_auth to wine_anon, wine_autenticado, wine_servico;
grant select on wine_auth.users to wine_servico;

-- Arquivos (Storage): mesmas colunas que as policies leem + os bytes
create table wine_storage.buckets (
  id text primary key, name text, public boolean not null default false,
  file_size_limit bigint, allowed_mime_types text[], created_at timestamptz not null default now()
);
create table wine_storage.objects (
  id uuid primary key default gen_random_uuid(),
  bucket_id text not null references wine_storage.buckets(id),
  name text not null,
  owner uuid,
  owner_id text,
  mime_type text,
  tamanho bigint,
  dados bytea not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (bucket_id, name)
);
alter table wine_storage.objects enable row level security;
grant select, insert, update, delete on wine_storage.objects to wine_anon, wine_autenticado, wine_servico;
grant select on wine_storage.buckets to wine_anon, wine_autenticado, wine_servico;
create function wine_storage.foldername(name text) returns text[] language sql immutable
as $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1] $$;
grant execute on function wine_storage.foldername(text) to wine_anon, wine_autenticado, wine_servico;
