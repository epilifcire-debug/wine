-- GERADO por scripts/gerar-schema.mjs a partir de supabase/migrations/20261222000100_codigos_senha.sql. Não editar à mão.
-- Recuperar senha por código de 6 números (padrão EFCsys, skill recuperar-senha).
-- Só o HMAC do código fica aqui; o código em si nunca é gravado.
-- Só o servidor (wine_servico) lê e grava: RLS ligado e nenhuma política.
create table if not exists wine.codigos_senha (
  id          bigint generated always as identity primary key,
  profile_id  uuid not null references wine.profiles(id) on delete cascade,
  codigo_hash text not null,
  expira_em   timestamptz not null,
  tentativas  integer not null default 0,
  usado       boolean not null default false,
  created_at  timestamptz not null default now()
);
create index if not exists codigos_senha_profile_idx on wine.codigos_senha (profile_id, created_at desc);
alter table wine.codigos_senha enable row level security;
revoke all on wine.codigos_senha from wine_anon, wine_autenticado;
grant all on wine.codigos_senha to wine_servico;

