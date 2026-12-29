# Mapa de dados — Wine Barbell Club

Base da página `/privacidade` (skill `lgpd`). Orientação técnica, não parecer jurídico. Atualizado na v2.0.2 (29/12/2026).

**Controlador:** Wine Barbell Club Ltda. (CNPJ e endereço em `src/lib/site.ts`). **Operadores:** Shard Cloud (app e banco Postgres `efcsys`, schemas `wine*`), Google (login com Google), Resend (e-mail com código de senha, quando ligado), servidor Oracle do bot de WhatsApp (só fala com as rotas `/api/public/whatsapp/*` do app, não lê o banco).

## O que guardamos

| Onde (tabela) | Dados | Para quê | Quem vê | Quanto tempo |
|---|---|---|---|---|
| `wine_auth.users` | e-mail, senha (hash do GoTrue), dados do Google (nome, e-mail, foto), segredo do Google Authenticator dos admins | entrar no app | só o servidor | enquanto a conta existir |
| `profiles` | nome, nome de usuário, telefone (WhatsApp), foto | identificar a pessoa e avisar pelo WhatsApp | a própria pessoa e a administração | enquanto a conta existir |
| `alunos` | nome, telefone, e-mail, endereço, contato de emergência, observações, foto, situação | ficha do aluno no estúdio | o próprio aluno e a administração | enquanto for aluno; ficha inativa fica escondida, não apagada |
| `alunos_sensiveis` | CPF e data de nascimento | contrato e cobrança | só a administração (a ficha mostra mascarado) | enquanto for aluno |
| `aluno_planos`, `plano_historico`, `pagamentos` | plano, valores, situação de pagamento | gerir o plano | o próprio aluno e a administração | registros financeiros pelo prazo da lei |
| `reservas`, `presencas`, `checkin_codigos`, `lista_espera`, `day_uses` | reservas, presença, check-in, fila | agenda e frequência | o próprio aluno e a administração | enquanto a conta existir |
| `treinos`, `evento_inscricoes` | cargas, recordes, inscrições | evolução do aluno | o próprio aluno e professores/administração | enquanto a conta existir |
| `notificacoes*`, `whatsapp_notifications`, `whatsapp_avisos_admin` | texto dos avisos e telefone de destino | avisos de reserva e horário | administração e o bot (pelas rotas do app) | fila limpa depois do envio |
| `codigos_senha` | só o HMAC do código de 6 números, validade e tentativas | recuperar senha | só o servidor | 10 minutos de validade |
| `role_change_log` | quem trocou o papel de quem e quando | auditoria | administração | enquanto a conta existir |
| `wine_storage.objects` | fotos de perfil e de ficha | mostrar a foto | dono da foto e administração | até a pessoa trocar ou a conta ser apagada |

## Direitos do titular
- **Ver e corrigir:** tela Perfil (nome, usuário, telefone, foto).
- **Excluir conta:** tela Perfil → excluir conta. Histórico financeiro que precisa ficar troca a pessoa por "Conta excluída".
- **Baixar os dados:** ainda não tem botão; hoje é por pedido no WhatsApp do estúdio (prazo de 15 dias, art. 19).

## Pendências para o estúdio confirmar
- A política de privacidade não cita CPF, data de nascimento, endereço e contato de emergência, que a ficha do aluno pode guardar. Confirmar com o estúdio e acrescentar.
- Backup do banco `efcsys` é diário na Shard; uma exclusão feita depois de um backup restaurado precisa ser repetida.
