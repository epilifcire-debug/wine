import { createFileRoute } from "@tanstack/react-router";

// Erro que quebrou a tela de alguém chega ao log da Shard (padrão EFCsys).
// Sem sessão de propósito: a tela de login também pode quebrar.
const LIMITE_BYTES = 5_000;
const POR_MINUTO = 10;
// shortcut: contador em memória (zera ao reiniciar); serve para log, não para login.
const tentativas = new Map<string, { n: number; desde: number }>();

function limitar(ip: string): boolean {
  const agora = Date.now();
  const t = tentativas.get(ip);
  if (!t || agora - t.desde > 60_000) {
    if (tentativas.size > 5_000) tentativas.clear();
    tentativas.set(ip, { n: 1, desde: agora });
    return true;
  }
  return ++t.n <= POR_MINUTO;
}

const corta = (v: unknown, max: number) => String(v ?? "").slice(0, max);

export const Route = createFileRoute("/api/erro-tela")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origem = request.headers.get("origin");
        if (origem && origem !== new URL(request.url).origin) return new Response(null, { status: 403 });
        // IP real contado do fim do X-Forwarded-For (o começo qualquer um inventa).
        // Shard com domínio próprio = Cloudflare + proxy da Shard: PROXIES=2.
        const ips = (request.headers.get("x-forwarded-for") ?? "").split(",").map((v) => v.trim());
        const ip = ips[Math.max(0, ips.length - (Number(process.env.PROXIES) || 2))] || "?";
        if (!limitar(ip)) return new Response(null, { status: 429 });
        const texto = await request.text();
        if (texto.length > LIMITE_BYTES) return new Response(null, { status: 413 });
        let dados: Record<string, unknown> = {};
        try {
          dados = JSON.parse(texto);
        } catch {
          return new Response(null, { status: 400 });
        }
        if (!dados.mensagem) return new Response(null, { status: 204 });
        console.error(
          "[erro-tela]",
          JSON.stringify({
            mensagem: corta(dados.mensagem, 500),
            rota: corta(dados.rota, 200),
            pilha: corta(dados.pilha, 2_000),
            versao: __APP_VERSION__,
          }),
        );
        return new Response(null, { status: 204 });
      },
    },
  },
});
