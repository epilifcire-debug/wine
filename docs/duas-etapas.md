# Duas etapas para a administração (v1.28.0)
Status: na branch `duas-etapas`, esperando o sim do Eric para publicar.

## Objetivo
Pedido do Eric (29/12/2026): Administrador e Admin Master entram com senha **e** código do Google Authenticator. Aluno e professor não mudam. Sem WhatsApp na segunda etapa.

## Como funciona
MFA TOTP do próprio Supabase (já vem ligado em todo projeto; nada a instalar).
- **Login (senha, usuário, Google ou senha recuperada):** se a conta tem autenticador, o card troca com a onda para "Código" e usa a tela de 6 caixas do app (`CodigoOtp`). Só depois do código entra o bulldog.
- **Admin que ainda não cadastrou:** depois do bulldog, `_authenticated` mostra o cadastro com QR, "Abrir no autenticador" e "Copiar chave" (no celular não dá para ler o próprio QR). O painel só abre depois do primeiro código.
- **Abrir já logado:** a mesma checagem em `_authenticated` pede o código se a sessão não passou por ele.
- **Servidor:** `assertAdmin` recusa sessão sem código de admin que já cadastrou (as rotas de admin usam a chave de serviço e não passam pelo RLS).
- **Banco:** `supabase/pendente/v1.28.0_duas_etapas.sql` faz `private.has_role` (papel de admin de quem está logado) e `private.is_admin_master` exigirem a sessão `aal2` de quem cadastrou. `private.is_admin` usa essas duas funções, então as policies de admin passam a exigir o código.
- **Obrigatória:** depois que todos os admins cadastrarem, `v1.28.0_duas_etapas_obrigatoria.sql` exige o código de todo admin. Rodar `v1.28.0_duas_etapas.sql` de novo volta.
- **Usuários:** o Admin Master tem "Zerar duas etapas" em outro administrador (celular perdido ou trocado).

## Fora do escopo
Códigos de reserva (o Supabase não tem); "lembrar aparelho"; trocar o próprio celular pela tela.

## Riscos e saída
- **Eric perdeu o celular:** no SQL Editor do Supabase:
  `delete from auth.mfa_factors where user_id = (select id from auth.users where email = 'epilif.cire@gmail.com');`
  Outro admin perdeu: "Zerar duas etapas" em Usuários.
- **Senha vazada antes do cadastro:** quem tiver a senha pode cadastrar o próprio celular primeiro. Os admins cadastram logo depois de publicar e então roda o SQL obrigatório.
- **Policy que lê `user_roles` direto** (sem as funções) não passa pela checagem. As de hoje no repositório usam as funções.
- **Voltar atrás:** restaurar o deploy anterior na Shard e recriar as duas funções como nas migrações de 03/08 e 26/08.

- **Limite de tentativas:** é o do próprio Supabase para conferir códigos (Authentication → Rate Limits). Conferir o valor antes de ligar o modo obrigatório.
- **Antes do modo obrigatório:** testar a saída do celular perdido (o `delete` acima) com uma conta de teste no projeto de verdade, e guardar fora do celular os códigos de recuperação da conta do Supabase, porque o painel do Supabase também pede o autenticador.
- **Recarregar no meio do cadastro** gera outro QR: ler o QR novo.

## Testes
`bash tests/db/duas-etapas.sh`: 15 casos do SQL num Postgres 16 local (admin e master com e sem autenticador e código, professor e aluno sem mudança, modo obrigatório e volta). Falta: build, Supabase de verdade e celular real.
