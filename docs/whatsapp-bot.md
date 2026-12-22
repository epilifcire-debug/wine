# Bot de WhatsApp — troca para o app novo

O bot roda numa VM no Oracle e guarda lá a sessão do WhatsApp. Ele **não acessa o
banco**: conversa com o app pelas rotas abaixo, sempre com o header
`x-bot-token: <WHATSAPP_BOT_TOKEN>`.

| Rota | Uso |
|---|---|
| `GET /api/public/whatsapp/health` | teste de conexão (responde `{"ok":true}`) |
| `GET /api/public/whatsapp/reservas?from=AAAA-MM-DD&to=AAAA-MM-DD` | reservas confirmadas do período |
| `POST /api/public/whatsapp/notificacoes` | registra o envio `{reserva_id, tipo: "confirmacao" \| "lembrete", telefone?}` |
| `GET /api/public/whatsapp/notificacoes/:reserva_id` | envios já feitos de uma reserva |
| `GET /api/public/whatsapp/oportunidades` | vagas da lista de espera |
| `GET /api/public/whatsapp/avisos` | avisos para a administração (novo cadastro / plano escolhido) e números de destino |
| `POST /api/public/whatsapp/avisos` | marca o aviso como enviado `{id}` (409 se já estava) |
| `GET /api/public/whatsapp/codigos-senha` | códigos de senha esperando envio `{codigos: [{id, telefone, codigo, texto}]}` |
| `POST /api/public/whatsapp/codigos-senha` | confirma o envio `{id}`: o código sai da fila (404 se já saiu ou venceu) |

**Enviar só uma vez:** `whatsapp_notifications` tem `UNIQUE (reserva_id, tipo)`.
O bot registra o envio; se já existir, recebe `409 {"duplicate": true}` e não reenvia.

## Passo a passo da troca (sem reconectar o WhatsApp)

1. Publicar o app novo (Shard) com a variável `WHATSAPP_BOT_TOKEN`
   (pode ser o mesmo valor usado hoje no Lovable).
2. Testar de qualquer terminal:
   ```bash
   curl -H "x-bot-token: SEU_TOKEN" https://SEU-DOMINIO/api/public/whatsapp/health
   ```
   Esperado: `{"ok":true}`.
3. Na VM do Oracle, trocar no `.env` do bot só o endereço do app
   (a variável que guarda a URL base do Wine) para o domínio novo.
   Não apagar a pasta da sessão do WhatsApp.
4. Reiniciar só o processo do bot (ex.: `pm2 restart <nome>` ou `docker restart <nome>`).
5. Fazer uma reserva de teste e conferir a mensagem de confirmação.

## Voltar atrás

Recolocar a URL antiga no `.env` do bot e reiniciar. A sessão do WhatsApp não muda.

## Código de recuperar senha (v1.25.0)

A pessoa pede o código no app e fica esperando, então o bot busca esta rota a cada **5 segundos**
(as outras rotas podem continuar no ritmo de sempre). Para cada item: manda `texto` como está para
`telefone` (mesmo formato das outras rotas) e depois confirma com `POST {id}`.
Não gravar o código em log nem em arquivo. A fila fica só na memória do app e cada código vence em 10 minutos.

Exemplo (Node, dentro do bot que já tem `APP_URL`, `TOKEN` e `enviarTexto(telefone, texto)`):

```js
async function buscarCodigosSenha() {
  const h = { 'x-bot-token': TOKEN, 'content-type': 'application/json' }
  try {
    const r = await fetch(`${APP_URL}/api/public/whatsapp/codigos-senha`, { headers: h })
    if (!r.ok) return
    const { codigos } = await r.json()
    for (const c of codigos) {
      try {
        await enviarTexto(c.telefone, c.texto)
        await fetch(`${APP_URL}/api/public/whatsapp/codigos-senha`, { method: 'POST', headers: h, body: JSON.stringify({ id: c.id }) })
      } catch (e) { console.error('codigo-senha: falha ao enviar', e.message) }
    }
  } catch (e) { console.error('codigo-senha: app fora', e.message) }
}
setInterval(buscarCodigosSenha, 5000)
```
