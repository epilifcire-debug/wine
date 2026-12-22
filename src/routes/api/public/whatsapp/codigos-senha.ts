import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { botAuthorized, botJson, botPreflight, botUnauthorized } from "@/lib/whatsapp-bot";

const marcarSchema = z.object({ id: z.string().uuid() });

/**
 * Códigos de senha para o bot mandar no WhatsApp (a pessoa está esperando: buscar a cada poucos segundos).
 * GET: pendentes { id, telefone, codigo, texto } — mandar `texto` como está.
 * POST {id}: confirma o envio e o código sai da fila (404 se já saiu ou venceu).
 * A fila fica só na memória do app: o código nunca vai para o banco.
 */
export const Route = createFileRoute("/api/public/whatsapp/codigos-senha")({
  server: {
    handlers: {
      OPTIONS: async () => botPreflight(),
      GET: async ({ request }) => {
        if (!botAuthorized(request)) return botUnauthorized();
        const { pendentesWhatsapp } = await import("@/lib/codigo-senha.server");
        return new Response(JSON.stringify({ codigos: pendentesWhatsapp() }), {
          headers: { "content-type": "application/json", "cache-control": "no-store" },
        });
      },
      POST: async ({ request }) => {
        if (!botAuthorized(request)) return botUnauthorized();
        let raw: unknown;
        try {
          raw = await request.json();
        } catch {
          return botJson({ error: "invalid json" }, 400);
        }
        const parsed = marcarSchema.safeParse(raw);
        if (!parsed.success) return botJson({ error: "invalid body" }, 400);
        const { marcarWhatsappEnviado } = await import("@/lib/codigo-senha.server");
        return marcarWhatsappEnviado(parsed.data.id)
          ? botJson({ ok: true })
          : botJson({ error: "not found" }, 404);
      },
    },
  },
});
