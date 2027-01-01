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
# Roda numa cópia sem .git, como o /app da Shard (no clone o index.js não move os programas de bin/).
APP_DIR=/tmp/wine-shard-app; LOG=$APP_DIR.log; APP=""; rm -rf $APP_DIR; mkdir -p $APP_DIR; : > $LOG
cd "$RAIZ"; cp -a index.js package.json .output bin db server $APP_DIR/; ln -s "$RAIZ/node_modules" $APP_DIR/node_modules
trap 'kill $APP 2>/dev/null; wait $APP 2>/dev/null || true; como $PGBIN/pg_ctl -D $D stop -m fast >/dev/null' EXIT
erro() { echo "FALHOU: $1"; tail -20 $LOG; exit 1; }
ligar() {
  (cd $APP_DIR && exec node index.js) >> $LOG 2>&1 & APP=$!
  for i in $(seq 1 90); do curl -sf -o /dev/null $APP_URL/health && break; sleep 1; done
  curl -sf -o /dev/null $APP_URL/health || erro "$1: /health não respondeu"
  for b in gotrue postgrest; do pgrep -P $APP -f "^$APP_DIR/run/$b " >/dev/null || erro "$1: $b não roda de run/"; [ ! -e $APP_DIR/bin/$b ] || erro "$1: $b ficou em bin/"; done
  echo "ok: $1"
}
desligar() { kill $APP; wait $APP || true; }
ligar "primeira subida"
node --test "$RAIZ/tests/shard/api.test.mjs"
# a Shard grava o repositório por cima do app ligado
cp bin/gotrue bin/postgrest $APP_DIR/bin/ || erro "gravar em bin/ com o app ligado"
curl -sf -o /dev/null $APP_URL/health || erro "app caiu ao gravar em bin/"
desligar; ligar "publicação nova"
desligar; ligar "reinício sem bin/"
desligar; ligar "segundo reinício sem bin/"
# se um programa cair, o app encerra (a Shard reinicia tudo)
pkill -P $APP -f "^$APP_DIR/run/postgrest "
for i in $(seq 1 10); do kill -0 $APP 2>/dev/null || break; sleep 1; done
kill -0 $APP 2>/dev/null && erro "app continuou de pé sem o postgrest"
echo "ok: app encerra se um programa cair"
