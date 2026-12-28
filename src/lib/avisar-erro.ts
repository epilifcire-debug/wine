// Manda o erro que quebrou a tela para o log do servidor (/api/erro-tela).
export function avisarErroTela(error: unknown) {
  if (typeof window === "undefined") return;
  const e = error instanceof Error ? error : new Error(String(error));
  fetch("/api/erro-tela", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ mensagem: e.message, pilha: e.stack, rota: window.location.pathname }),
    keepalive: true,
  }).catch(() => {});
}
