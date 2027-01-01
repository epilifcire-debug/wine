# Wine: banco do Supabase para o Postgres da Shard
Status: aprovado (29/12, com o catálogo); construído na branch banco-shard, falta publicar
Nível: Completo (login, permissões, duas etapas)

## Problema e objetivo
Hoje o app (v1.28.0, `winebarbellclub.efcsys.com`, app "Wine Barbell Club" na Shard, 512 MB) usa o Supabase `srntmhfzajlrhdaipmno` para dados (supabase-js direto do navegador e das server functions, em 41 arquivos), login (Supabase Auth, com usuário ou e-mail, Google e duas etapas TOTP da v1.28.0) e Storage (bucket `avatars`). O Eric quer o Wine no banco `efcsys` da Shard, limpo, sem depender do Supabase.

Deu certo quando:
- o app roda sem nenhuma variável `SUPABASE_*` do Supabase de verdade;
- cada papel (Admin Master, admin, professor, aluno, visitante) vê e altera exatamente o que via antes, porque as mesmas policies (RLS) continuam valendo;
- login por usuário ou e-mail, Google, recuperar senha por código e duas etapas para admins funcionam;
- o bot de WhatsApp continua mandando confirmações e códigos sem mexer na VM;
- o app continua em 512 MB.

## O que tem no Supabase hoje (conferido em 29/12)
11 contas, todas de teste (Eric, Daniele, amigos, conta `caixa`, `winebarbellclub`), 4 aulas de novembro, 5 reservas, 6 pagamentos de R$ 0, 1 evento, 1 treino. O Eric confirmou (29/12) que não há dado real. Configuração que dá trabalho refazer: 8 planos com as regras, 2 modalidades e a configuração dos avisos do WhatsApp (`whatsapp_config`). Decisão do Eric: começar limpo ou copiar só esse catálogo (ver Decisões).

## Fora do escopo
- Mudança de tela ou de regra de negócio.
- A VM do bot no Oracle: o bot **não acessa o banco** (docs/whatsapp-bot.md); conversa só com as rotas `/api/public/whatsapp/*` do app com `x-bot-token`. Essas rotas não mudam de endereço nem de formato.
- Apagar o projeto no Supabase ou tirar as variáveis antigas do painel: só com o "pode" do Eric.
- Tempo real (Realtime): o único uso (`AppShell`, planos pendentes do admin) vira consulta a cada 60 s.

## Como funciona
### Ideia central: o app continua falando "Supabase", mas com o próprio servidor
O supabase-js no navegador e nas server functions passa a apontar para o próprio app (mesma origem). Dentro do container sobem, como processos filhos que só ouvem em `127.0.0.1`, as **mesmas peças oficiais que o Supabase usa por baixo**:
- **PostgREST** (`/rest/v1`, v14.2, binário estático ~20 MB, ~20 MB de RAM): os 100+ `.from()`, `.rpc()`, `!inner`, filtros e erros (`PGRST116`, `23505`) se comportam igual, sem reescrever consulta.
- **GoTrue / Supabase Auth** (`/auth/v1`, v2.180.0, binário ~39 MB, ~27 MB de RAM): senha, Google por id_token, duas etapas TOTP com `aal2`, refresh com rotação (aceita o refresh anterior por 10 s, para internet ruim), limites de tentativa e rotas de admin. Nada de login escrito à mão.
- **Storage** (`/storage/v1/object`): o único pedaço novo em Node, pequeno: upload com `x-upsert` (até 5 MB, só os tipos do bucket), `createSignedUrl` (`{signedURL: "/object/sign/avatars/...?token=..."}`, validade e caminho presos num HMAC) e download. Cada operação roda numa transação com `SET LOCAL ROLE` do papel do token + `request.jwt.claims`, então as policies de `storage.objects` (só admin grava, leitura do próprio e do banner) continuam valendo.

Teste local feito (29/12, Postgres 16): as 64 migrações aplicam no banco novo com os nomes trocados; GoTrue cria as tabelas de login no schema `wine_auth`; pelo supabase-js 2.111.0: aluno entra e vê só a própria ficha e o próprio papel, aluno não cria plano (42501), RPC funciona, cadastro do autenticador com QR, código confere, sessão `aal2`, Master só vê todos os alunos em `aal2`, sessão só com senha não apaga autenticador já cadastrado ("AAL2 required"), refresh mantém `aal2`, admin lista usuários e fatores.

### Roteamento no servidor
O `src/server.ts` (que já embrulha o `fetch` do app) repassa `/rest/v1/*` e `/auth/v1/*` para os processos filhos e atende `/storage/v1/*`. Antes de repassar:
- apaga `Accept-Profile`/`Content-Profile` (o supabase-js manda `public`; o schema é `wine`);
- grava `X-Forwarded-For` com o IP real (o que o proxy da Shard mandou); pedido vindo das server functions (127.0.0.1) mantém o IP do aluno, que elas repassam;
- em `/auth/v1` só passam as rotas que o app usa (`token`, `user`, `logout`, `factors*`, `health`, `settings`; `admin/*` só com a chave de serviço). `signup`, `otp`, `magiclink`, `recover`, `verify` e `invite` respondem 404: conta nova só pelo cadastro do app (server function) ou Google.

### Configuração do app
- `index.js` sobrescreve `SUPABASE_URL` (`http://127.0.0.1:PORT`), `SUPABASE_PUBLISHABLE_KEY` (`sb_publishable_wine`, texto fixo) e `SUPABASE_SERVICE_ROLE_KEY` (JWT `wine_servico` gerado na memória) **antes** de carregar o Nitro. Assim `client.server.ts`, `auth-middleware.ts`, `auth-usuario.functions.ts` e `codigo-senha.functions.ts` nunca chegam ao Supabase de verdade, mesmo com as variáveis antigas no painel.
- `client.ts` (navegador): URL = `location.origin`, chave `sb_publishable_wine`. O `createSupabaseFetch` que já existe tira o `Authorization` de chave nesse formato, então sem sessão o PostgREST usa `wine_anon`. Saem `previewAuthStorage`, `flowType: 'pkce'` e `detectSessionInUrl` (sobras do Lovable; o Google entra por id_token). `.env.production` passa a não ter URL do Supabase.
- `AppShell`: o canal de tempo real vira consulta a cada 60 s.
- Ordem ao subir (`index.js`): migrações do GoTrue (ele mesmo) → `db/*.sql` com `pg` (único pacote em `dependencies`) → Admin Master → PostgREST → Nitro. Se o PostgREST ou o GoTrue cair, o app encerra e a Shard reinicia (sem meio app no ar). Se o banco estiver fora na subida, tenta de novo com pausa crescente.

### Banco e permissões
- Schemas só do Wine no banco `database` do servidor `efcsys`: `wine` (era `public`), `wine_auth` (era `auth`, do GoTrue), `wine_storage`, `wine_privado` (era `private`). Papéis sem login: `wine_anon`, `wine_autenticado`, `wine_servico` (BYPASSRLS).
- `scripts/gerar-schema.mjs` junta as 62 migrações + `supabase/pendente/v1.24.0` e `v1.28.0_duas_etapas.sql` em `db/002_wine.sql` e o modo obrigatório em `db/003_duas_etapas_obrigatoria.sql`, trocando só: `public.`, `schema public`, `search_path ... public`, `auth.`, `storage.`, `private.` e os três papéis. Ficam como estão a coluna `public` de `buckets` e o papel `PUBLIC`. Sai `ALTER PUBLICATION supabase_realtime` e `CREATE SCHEMA private`.
- `db/001_base.sql`: permissões padrão do Supabase (`alter default privileges` para os três papéis, `usage` nos schemas), `wine_storage.buckets/objects` (com `dados bytea`) e `foldername()`. Sem pgcrypto (o GoTrue faz o hash da senha; o pgcrypto do banco já é do Técnica).
- Usuários de banco com login (nome com o id do banco e um ponto na frente, exigência do proxy da Shard): `wine_dono` (dono dos quatro schemas; roda migrações e o GoTrue) e `wine_postgrest` (NOINHERIT; só troca para os três papéis). Criados uma vez por `scripts/papeis-admin.mjs` com o usuário do painel. Nenhum dos dois enxerga schema de outro app.
- JWT HS256 com segredo derivado de `APP_SECRET`, o mesmo para GoTrue, PostgREST e Storage. PostgREST: `db-prepared-statements=false`, `db-channel-enabled=false`, `db-pool=4`; depois de migração o servidor manda `SIGUSR1` para recarregar o cache.

### Contas
- **Admin Master:** o e-mail é fixo no SQL (`is_admin_master`), então não há `MASTER_EMAIL`. Ao subir, se a conta do Eric nunca existiu, o servidor cria pela API de admin do GoTrue com `MASTER_SENHA` (6 números que o Eric digita no painel), marca `trocar_senha` + validade de 48 h (fluxo que o app já tem) e roda o `docs/admin/admin-master.sql` (papel `admin_master`). Se já existiu uma vez, não recria. Depois do 1º acesso, a variável sai do painel.
- **E-mails reservados:** o cadastro do app (`cadastrarConta`) recusa `epilif.cire@gmail.com` e `winebarbellclub@gmail.com` (o gatilho dá admin a esse). Pelo Google, quem prova ser dono do Gmail entra normalmente.
- **Duas etapas:** o banco já nasce no modo obrigatório (`db/003`): admin sem autenticador cadastra no primeiro acesso e só então o painel abre. Zerar o autenticador de outro admin continua em Usuários (só o Master).
- **Google:** o GoTrue confere a assinatura do Google, o `aud` (`GOTRUE_EXTERNAL_GOOGLE_CLIENT_ID` = o client id do `auth.tsx`) e o nonce (o app manda o sha256 ao Google e o original ao login, que é o que o GoTrue espera). E-mail novo vira aluno pelo gatilho, como hoje.
- **Recuperar senha por código:** não muda (fila na memória + bot pelas rotas de sempre).

## Onde mexer
- Novos: `bin/postgrest`, `bin/gotrue` + `bin/gotrue-migrations/` (oficiais, linux x64, hash conferido), `db/001_base.sql`, `db/002_wine.sql` e `db/003_duas_etapas_obrigatoria.sql` (gerados), `scripts/gerar-schema.mjs`, `scripts/papeis-admin.mjs`, `src/lib/storage.server.ts`, `tests/db/shard.sh` (banco local + GoTrue + PostgREST + testes por papel).
- Alterados: `index.js`, `src/server.ts`, `src/integrations/supabase/client.ts`, `src/components/AppShell.tsx`, `src/lib/auth-usuario.functions.ts` (e-mails reservados, IP), `src/lib/codigo-senha.functions.ts` (IP), `package.json` (`pg` em `dependencies`, versão 2.0.0), `.env.production`.
- Variáveis novas: `DATABASE_URL` (wine_dono), `POSTGREST_DB_URL` (wine_postgrest), `APP_SECRET`, `APP_URL`, `MASTER_SENHA`, `GOOGLE_CLIENT_ID`. Ficam: `WHATSAPP_BOT_TOKEN`, `SEGREDO_CODIGO`, `VITE_GOOGLE_LOGIN`. As `SUPABASE_*` antigas ficam no painel até o Eric mandar tirar (o app novo ignora).

## Decisões
- **PostgREST e GoTrue oficiais dentro do app** em vez de reescrever consultas ou escrever login e tradutor próprios. Motivo: comportamento igual ao de hoje, nada de código de segurança novo. Custo: ~60 MB de binários no repositório e ~50 MB de RAM a mais (o app hoje usa ~40 MB; teto 512 MB).
- **Descartado o banco tipo "supabase" da Shard:** pede 2 GB de RAM, e o plano não tem essa folga.
- **Policies continuam no banco**, como no Técnica.
- **Começar limpo**, como o Eric pediu. Escolha aberta: copiar ou não só o catálogo (8 planos, 2 modalidades, configuração dos avisos do WhatsApp).
- **Duas etapas obrigatória desde o início** (regra do Eric para admins). Escolha aberta para confirmação.
- **Limite de 10 erros por e-mail** (do Técnica) fica de fora: o GoTrue limita por IP, como o Supabase faz hoje.
- **Mesmo app da Shard, branch `banco-shard`**; publicar só com o sim do Eric.

## Riscos e como voltar atrás
- **Proxy da Shard:** PostgREST e GoTrue ainda não foram testados nele. Antes da troca, rodar os dois binários de dentro do container da Shard contra os schemas novos (não mexe no app no ar). Se o proxy não aceitar o GoTrue ou o PostgREST, o projeto para aqui e volta para o Eric.
- **Permissão errada:** `tests/db/shard.sh` roda os testes de banco existentes (`run_tests.py`, regras de reserva) e os testes por papel pela API real.
- **Memória:** medir na subida, parado e em uso; teto 512 MB.
- **Volta:** `restore_deploy` para a v1.28.0; o Supabase e as variáveis dele continuam no painel. O que for criado depois da troca ficaria só na Shard.

## Testes de aceite
1. Migrações em banco vazio e de novo sem erro.
2. `run_tests.py` e `duas-etapas.sh` trocados passam inteiros.
3. Pela API, com uma conta de cada papel: aluno só vê as próprias reservas e pagamentos; professor não mexe em plano; admin não mexe no Master; visitante só vê a vitrine.
4. Entrar com usuário e com e-mail; provisória obriga troca; 10 erros travam por 15 min.
5. Admin com autenticador: sem código não abre o painel nem as policies de admin; com código abre.
6. Rotas do bot respondem igual (reservas, notificações, avisos, códigos de senha).
7. Build sem `supabase.co`; `/health` mostra 2.0.0 e banco ok; app abaixo de 512 MB.

## Andamento
- 29/12: Eric aprovou com o catálogo. Papéis e schemas criados na Shard (`scripts/papeis-admin.mjs`); GoTrue e PostgREST testados pelo proxy da Shard (login responde, PostgREST troca para `wine_anon`). Código feito: `index.js` (sobe GoTrue, migrações, Admin Master, PostgREST, portão interno 127.0.0.1:54321 para as server functions), `src/lib/gateway.server.ts` (porta do navegador, lista de rotas do login, Storage), `client.ts`, `AppShell` (consulta a cada 60 s), e-mails reservados e IP real no login por usuário. Migrações: um arquivo por migração do Supabase (`db/002_NNN_*.sql`; `ALTER TYPE ... ADD VALUE` exige transação própria) e `db/100_duas_etapas_obrigatoria.sql`.
- Testes: `bash tests/shard/rodar.sh` (Postgres 16 local + app inteiro): 7 de 7 (visitante, rotas do login fechadas, cadastro com gatilho, aluno vê só o dele, foto com policies e link assinado, Master sem código não vê alunos e com código vê, senha sozinha não apaga o autenticador, refresh mantém `aal2`, rotas do bot). `npm test` 6 de 6. Limite do GoTrue: 30 senhas erradas por IP e depois 429. Memória local: Node ~95 MB + GoTrue ~28 MB + PostgREST ~27 MB.
- Falta: migrações e catálogo no banco da Shard (`scripts/migrar.mjs`, `scripts/copiar-catalogo.mjs`), variáveis no painel, sim do Eric para a main, MASTER_SENHA e cadastro do autenticador.

## Revisão dos peixinhos
Rodada 1 (Leitor, Crítico, Simplificador), 29/12:
- pgcrypto já é do Técnica no mesmo banco (BLOQUEIA, 3 peixinhos) → corrigida: sem pgcrypto; senha com o GoTrue.
- `auth-usuario.functions.ts` e `codigo-senha.functions.ts` leem `SUPABASE_URL` direto (BLOQUEIA, 2) → corrigida: `index.js` sobrescreve as três variáveis antes do Nitro.
- `Accept-Profile: public` do supabase-js (BLOQUEIA) → corrigida: o servidor apaga o cabeçalho.
- E-mails que viram admin num banco limpo (BLOQUEIA) → corrigida: Master criado ao subir, cadastro recusa os e-mails reservados, `signup` direto bloqueado.
- Pular duas etapas apagando o autenticador com sessão só de senha (BLOQUEIA) → corrigida pelo GoTrue (testado: "AAL2 required").
- Login escrito à mão é o maior risco (Simplificador) → aceita: GoTrue oficial, testado localmente.
- `index.js` não atende "antes do Nitro" → corrigida: roteamento no `src/server.ts`.
- GRANTs padrão do Supabase, troca de nomes com exceções, Storage com policies, `scope` do logout, nonce do Google, QR em SVG, refresh com internet ruim, IP 127.0.0.1 nos limites, `pg` fora do bundle, Master sem `MASTER_EMAIL`, modo obrigatório, Realtime, `.env.production`, sobras do Lovable no `client.ts` → corrigidas no documento.
- Reiniciar o PostgREST sozinho → trocado por encerrar o app e deixar a Shard reiniciar.
- 29/12: v2.0.2 (publicada na main com o sim do Eric, 01:39): o Admin Master é promovido sempre ao subir (entrou pelo Google antes e ficou aluno), `/health` confere banco e login, o banco interno fecha 8 s depois do pedido de parada, indicadores do painel contados no banco (`wine.indicadores_aulas`), `docs/dados.md`, logo sem fundo, 404/erro com o bulldog, planos em carrossel, reserva comemorada e números que rolam.
- 01/01/2027: v2.0.3 (no código de 6 números, as bolinhas viram o V). A Shard parou a cópia no meio, em `bin/`: não consegue gravar por cima do `gotrue` e do `postgrest` enquanto rodam. Naquele dia foi preciso liberar `bin/` à mão.
- 01/01/2027: v2.0.4, conserto definitivo. Ao subir, o `index.js` move os dois de `bin/` para `run/` (fora do Git, mesmo disco) e roda de lá; `bin/` fica livre e a publicação seguinte entra inteira, **sem nada à mão**. Num reinício sem publicação, vale o que está em `run/`: não apagar essa pasta no app. No clone (com `.git`) nada é movido. Cópia para `/tmp` só se faltar escrita na pasta ou permissão de executar. `tests/shard/rodar.sh` confere tudo isso numa cópia sem `.git`.
