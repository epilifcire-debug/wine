import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState, type ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
import { useAuth } from "@/lib/auth";
import { painelPronto } from "@/lib/bulldog";
import { SegundaEtapa, etapaPendente, type Etapa } from "@/components/SegundaEtapa";
import logo from "@/assets/wine-barbell-logo.png.asset.json";

/**
 * Administração entra com senha + Google Authenticator. Sessão de admin sem o código (abrir já logado,
 * Google, senha recuperada) ou admin que ainda não cadastrou para aqui, antes do painel. Aluno e professor passam direto.
 */
function DuasEtapas({ children }: { children: ReactNode }) {
  const { isAdmin, loading, session, signOut } = useAuth();
  const [etapa, setEtapa] = useState<Etapa | null>(null);
  const token = session?.access_token;
  useEffect(() => {
    if (loading) return;
    let vivo = true;
    // "codigo" só acontece em conta com autenticador (administração); o cadastro só é cobrado de admin.
    etapaPendente().then(
      (e) => vivo && setEtapa(e === "cadastrar" && !isAdmin ? "ok" : e),
      () => vivo && setEtapa(isAdmin ? "codigo" : "ok"),
    );
    return () => {
      vivo = false;
    };
  }, [loading, isAdmin, token]);
  useEffect(() => {
    if (etapa && etapa !== "ok") painelPronto({ anima: false });
  }, [etapa]);

  if (etapa === "ok") return <>{children}</>;
  if (etapa === null) return null; // a abertura do bulldog cobre a tela enquanto confere
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 py-8" style={{ backgroundColor: "#000000" }}>
      <div className="w-full max-w-sm">
        <img src={logo.url} alt="Wine Barbell Club" className="mx-auto h-28 w-auto" width={612} height={900} />
        <h1 className="mt-4 text-center font-display text-[40px] leading-none tracking-wide text-foreground">
          {etapa === "cadastrar" ? "Proteja seu acesso" : "Código"}
        </h1>
        <SegundaEtapa
          modo={etapa}
          onPronto={() => setEtapa("ok")}
          onSair={async () => {
            await signOut();
            window.location.replace("/auth");
          }}
        />
      </div>
    </main>
  );
}

/** Avisa a abertura quando o painel já tem o nome da pessoa. Sem resposta, abre assim mesmo. */
function PainelNaTela() {
  const { loading, perfil } = useAuth();
  const pronto = !loading && Boolean(perfil);
  useEffect(() => {
    const t = setTimeout(painelPronto, pronto ? 0 : loading ? 8000 : 2500);
    return () => clearTimeout(t);
  }, [pronto, loading]);
  return null;
}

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
    <DuasEtapas>
      <AppShell>
        <PainelNaTela />
        <Outlet />
      </AppShell>
    </DuasEtapas>
  ),
});
