-- Recuperar senha por código de 6 números (padrão EFCsys, skill recuperar-senha).
-- Só o HMAC do código fica aqui; o código em si nunca é gravado.
-- Só o servidor (service_role) lê e grava: RLS ligado e nenhuma política.
create table if not exists public.codigos_senha (
  id          bigint generated always as identity primary key,
  profile_id  uuid not null references public.profiles(id) on delete cascade,
  codigo_hash text not null,
  expira_em   timestamptz not null,
  tentativas  integer not null default 0,
  usado       boolean not null default false,
  created_at  timestamptz not null default now()
);
create index if not exists codigos_senha_profile_idx on public.codigos_senha (profile_id, created_at desc);
alter table public.codigos_senha enable row level security;
revoke all on public.codigos_senha from anon, authenticated;
grant all on public.codigos_senha to service_role;
