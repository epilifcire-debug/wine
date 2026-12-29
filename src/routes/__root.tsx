import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { avisarErroTela } from "../lib/avisar-erro";
import { AuthProvider } from "@/lib/auth";
import { ThemeProvider } from "@/lib/theme";
import { supabase } from "@/integrations/supabase/client";
import { PwaManager } from "@/lib/pwa";
import { ABERTURA_SCRIPT, painelPronto } from "@/lib/bulldog";
import { TelaAviso } from "@/components/TelaAviso";

const BOTAO = "inline-flex min-h-11 items-center justify-center rounded-md px-5 text-sm font-medium transition-colors";

function NotFoundComponent() {
  useEffect(() => { painelPronto({ anima: false }); }, []);
  return (
    <TelaAviso numero="404" titulo="Página não encontrada" texto="O bulldog procurou em todo o box e não achou esta página. Ela pode ter mudado de lugar.">
      <Link to="/" className={`${BOTAO} bg-primary text-primary-foreground hover:opacity-90`}>
        Voltar ao início
      </Link>
    </TelaAviso>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    painelPronto({ anima: false });
    avisarErroTela(error);
  }, [error]);

  return (
    <TelaAviso titulo="Esta página não carregou" texto="Algo deu errado do nosso lado. Tente de novo ou volte para o início.">
      {import.meta.env.DEV && (
        <pre className="mb-2 max-h-40 w-full overflow-auto whitespace-pre-wrap break-words rounded-md border border-border p-2 text-left text-xs text-muted-foreground">
          {error instanceof Error ? `${error.name}: ${error.message}\n${error.stack ?? ""}` : String(error)}
        </pre>
      )}
      <button
        onClick={() => {
          router.invalidate();
          reset();
        }}
        className={`${BOTAO} bg-primary text-primary-foreground hover:opacity-90`}
      >
        Tentar novamente
      </button>
      <a href="/" className={`${BOTAO} border border-input bg-background text-foreground hover:bg-accent`}>
        Início
      </a>
    </TelaAviso>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content" },
      { title: "Wine Barbell Club — LPO e Treino Híbrido" },
      {
        name: "description",
        content:
          "App do Wine Barbell Club: agende aulas de LPO e híbrido, acompanhe o WOD do dia e reserve seu horário.",
      },
      { name: "theme-color", content: "#0A0A0A" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "Wine Barbell Club" },
      { property: "og:title", content: "Wine Barbell Club — LPO e Treino Híbrido" },
      {
        property: "og:description",
        content: "App do Wine Barbell Club: agende aulas de LPO e híbrido, acompanhe o WOD do dia e reserve seu horário.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Wine Barbell Club — LPO e Treino Híbrido" },
      { name: "twitter:description", content: "App do Wine Barbell Club: agende aulas de LPO e híbrido, acompanhe o WOD do dia e reserve seu horário." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;600&display=swap",
      },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: ABERTURA_SCRIPT }} />
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function AuthSync() {
  const router = useRouter();
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      router.invalidate();
    });
    return () => data.subscription.unsubscribe();
  }, [router]);
  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <AuthSync />
          <PwaManager />
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
          <Toaster position="top-center" theme="dark" richColors />
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
