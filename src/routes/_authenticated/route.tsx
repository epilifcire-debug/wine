import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  // Área logada: fora dos resultados do Google.
  head: () => ({ meta: [{ name: "robots", content: "noindex, nofollow" }] }),
  beforeLoad: async () => {
    // Somente teste local (npm run dev com VITE_PREVIEW_BYPASS=1). Nunca vale em produção.
    if (import.meta.env.DEV && import.meta.env.VITE_PREVIEW_BYPASS === "1") {
      return { user: { id: "preview" } as never };
    }
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth" });
    // Senha provisória da administração: troca obrigatória no primeiro acesso; vencida (48 h), sai.
    const meta = data.user.app_metadata ?? {};
    if (meta.trocar_senha) {
      if (meta.provisoria_expira_em && new Date(meta.provisoria_expira_em) < new Date()) {
        await supabase.auth.signOut();
        throw redirect({ to: "/auth" });
      }
      throw redirect({ to: "/reset-password" });
    }
    return { user: data.user };
  },
  component: () => (
    <AppShell>
      <Outlet />
    </AppShell>
  ),
});
