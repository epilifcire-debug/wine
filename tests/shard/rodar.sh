#!/bin/bash
# Sobe um Postgres 16 local, cria papéis e schemas como na Shard, liga o app (GoTrue + PostgREST + Nitro) e roda os testes.
# Precisa de: npm ci --include=dev && npm run build. Nunca aponta para o banco da Shard.
set -e
PGBIN=/usr/lib/postgresql/16/bin; D=/tmp/pg-wine-shard; P=5561; RAIZ="$(cd "$(dirname "$0")/../.." && pwd)"
como() { if [ "$(id -u)" = 0 ]; then runuser -u postgres -- "$@"; else "$@"; fi; }
como $PGBIN/pg_ctl -D $D stop -m fast >/dev/null 2>&1 || true; rm -rf $D; mkdir -p $D; [ "$(id -u)" = 0 ] && chown postgres $D
como $PGBIN/initdb -D $D -U postgres -A trust >/dev/null; como $PGBIN/pg_ctl -D $D -o "-k /tmp -p $P -c listen_addresses=127.0.0.1" -l $D.log start >/dev/null; sleep 1
psql -h 127.0.0.1 -p $P -U postgres -X -q -c "create database database"
export DATABASE_SSL=false
DATABASE_ADMIN_URL=postgres://postgres@127.0.0.1:$P/database DONO_SENHA=dono-local-com-mais-de-24-caracteres POSTGREST_SENHA=rest-local-com-mais-de-24-caracteres node "$RAIZ/scripts/papeis-admin.mjs"
export DATABASE_URL=postgres://wine_dono:dono-local-com-mais-de-24-caracteres@127.0.0.1:$P/database
export POSTGREST_DB_URL=postgres://wine_postgrest:rest-local-com-mais-de-24-caracteres@127.0.0.1:$P/database
export APP_SECRET=segredo-local-de-teste-com-bem-mais-de-32-caracteres APP_URL=http://127.0.0.1:8088 PORT=8088 HOST=127.0.0.1
export MASTER_SENHA=123456 WHATSAPP_BOT_TOKEN=token-bot-teste SEGREDO_CODIGO=segredo-codigo-teste-com-32-caracteres
cd "$RAIZ"; node index.js > /tmp/wine-shard-app.log 2>&1 & APP=$!
trap 'kill $APP 2>/dev/null; como $PGBIN/pg_ctl -D $D stop -m fast >/dev/null' EXIT
for i in $(seq 1 90); do curl -s -o /dev/null 127.0.0.1:8088/ && break; sleep 1; done
node --test tests/shard/api.test.mjs
