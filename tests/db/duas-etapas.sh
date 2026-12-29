set -u
# Testes do SQL de duas etapas num Postgres 16 local (nunca no Supabase de produção): bash tests/db/duas-etapas.sh
AQUI="$(cd "$(dirname "$0")" && pwd)"
PGBIN=/usr/lib/postgresql/16/bin; D=/tmp/pg-wine; PORTA=5548
como() { if [ "$(id -u)" = 0 ]; then runuser -u postgres -- "$@"; else "$@"; fi; }
como $PGBIN/pg_ctl -D $D stop -m fast >/dev/null 2>&1; rm -rf $D; mkdir -p $D; chown postgres $D
como $PGBIN/initdb -D $D -U postgres -A trust >/dev/null; como $PGBIN/pg_ctl -D $D -o "-k /tmp -p $PORTA" -l $D.log start >/dev/null; sleep 1
trap 'como $PGBIN/pg_ctl -D $D stop -m fast >/dev/null' EXIT
P="psql -h /tmp -p $PORTA -U postgres -X -q -v ON_ERROR_STOP=1 -d postgres"
$P <<'S'
create role anon nologin; create role authenticated nologin; create role service_role nologin;
create schema auth; create schema private;
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
create table auth.users (id uuid primary key, email text);
create table auth.mfa_factors (id uuid primary key default gen_random_uuid(), user_id uuid not null, status text not null);
grant usage on schema auth, private to anon, authenticated; grant execute on all functions in schema auth to anon, authenticated;
create type public.app_role as enum ('admin','aluno','professor','admin_master');
create table public.user_roles (user_id uuid, role public.app_role);
-- versões de hoje (migrações 20260730, 20260803, 20260826, 20260903)
CREATE FUNCTION public.has_role(_user_id uuid, _role public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;
CREATE FUNCTION public.is_admin() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT public.has_role(auth.uid(), 'admin') $$;
CREATE FUNCTION private.has_role(_user_id uuid, _role public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;
CREATE FUNCTION private.is_admin_master() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public' AS $$ SELECT EXISTS (SELECT 1 FROM auth.users u WHERE u.id = auth.uid() AND lower(u.email) = 'epilif.cire@gmail.com') $$;
CREATE FUNCTION private.is_admin() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public' AS $$ SELECT private.has_role(auth.uid(), 'admin') OR private.is_admin_master() $$;
grant execute on all functions in schema public, private to authenticated, anon;
create table public.alunos (id int, user_id uuid);
alter table public.alunos enable row level security; grant all on public.alunos to authenticated;
create policy sel on public.alunos for select to authenticated using (user_id = auth.uid() OR private.is_admin());
create table public.x (id int); alter table public.x enable row level security; grant all on public.x to authenticated;
create policy sel on public.x for select to authenticated using (public.is_admin());
insert into auth.users values ('00000000-0000-0000-0000-00000000000e','epilif.cire@gmail.com'),('00000000-0000-0000-0000-00000000000a','dono@x.com'),('00000000-0000-0000-0000-00000000000b','prof@x.com');
insert into public.user_roles values ('00000000-0000-0000-0000-00000000000a','admin'),('00000000-0000-0000-0000-00000000000e','admin'),('00000000-0000-0000-0000-00000000000b','professor');
insert into public.alunos values (1, null),(2,'00000000-0000-0000-0000-00000000000b'); insert into public.x values (1);
S
$P -f "${1:-$AQUI/../../supabase/pendente/v1.28.0_duas_etapas.sql}" >/dev/null || exit 1
ok=0; falha=0
t() { r=$($P -tA -c "set role authenticated; set request.jwt.claim.sub='$2'; set request.jwt.claims='{\"aal\":\"$3\"}'; $4" 2>&1 | tail -1); if [ "$r" = t ]; then ok=$((ok+1)); echo "ok    $1"; else falha=$((falha+1)); echo "FALHA $1 -> $r"; fi; }
A=00000000-0000-0000-0000-00000000000a; E=00000000-0000-0000-0000-00000000000e; B=00000000-0000-0000-0000-00000000000b
t "admin sem autenticador: senha basta" $A aal1 "select count(*)=2 from public.alunos"
t "master sem autenticador: senha basta" $E aal1 "select private.is_admin_master()"
$P -c "insert into auth.mfa_factors (user_id,status) values ('$A','verified'),('$E','verified'),('$B','verified')"
t "admin com autenticador, só senha: não vê alunos dos outros" $A aal1 "select count(*)=0 from public.alunos"
t "admin com autenticador, só senha: public.is_admin falso" $A aal1 "select count(*)=0 from public.x"
t "admin com código: vê tudo" $A aal2 "select count(*)=2 from public.alunos"
t "admin com código: public.is_admin" $A aal2 "select count(*)=1 from public.x"
t "master com autenticador, só senha: não é master nem admin" $E aal1 "select not private.is_admin_master() and not private.is_admin()"
t "master com código: é master" $E aal2 "select private.is_admin_master() and private.is_admin()"
t "professor com fator e só senha continua professor" $B aal1 "select private.has_role(auth.uid(),'professor')"
t "aluno/professor continua vendo o que é dele" $B aal1 "select count(*)=1 from public.alunos"
t "papel de outra pessoa não muda (gatilhos e listas)" $B aal1 "select private.has_role('$A','admin')"
$P -c "delete from auth.mfa_factors"
$P -f "${2:-$AQUI/../../supabase/pendente/v1.28.0_duas_etapas_obrigatoria.sql}" >/dev/null
t "obrigatória: admin sem autenticador precisa do código" $A aal1 "select count(*)=0 from public.x"
t "obrigatória: com código entra" $A aal2 "select count(*)=1 from public.x"
t "obrigatória: professor não muda" $B aal1 "select count(*)=1 from public.alunos"
$P -f "${1:-$AQUI/../../supabase/pendente/v1.28.0_duas_etapas.sql}" >/dev/null
t "rodar de novo volta ao modo inicial" $A aal1 "select count(*)=1 from public.x"
echo "$ok passaram, $falha falharam"
