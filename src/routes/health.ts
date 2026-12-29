import { createFileRoute } from "@tanstack/react-router";

/** Saúde para a Shard Cloud: 503 quando o banco (via PostgREST) ou o login não respondem. */
async function responde(url: string) {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(2000) });
    return r.ok;
  } catch {
    return false;
  }
}

export const Route = createFileRoute("/health")({
  server: {
    handlers: {
      GET: async () => {
        const pronto = process.env.WINE_PRONTO;
        const banco = pronto ? await responde(pronto) : true; // fora da Shard (dev) não há PostgREST local
        const login = process.env.WINE_AUTH ? await responde(`${process.env.WINE_AUTH}/health`) : true;
        const ok = banco && login;
        return new Response(JSON.stringify({ ok, banco, login, versao: __APP_VERSION__ }), {
          status: ok ? 200 : 503,
          headers: { "content-type": "application/json", "cache-control": "no-store" },
        });
      },
    },
  },
});
