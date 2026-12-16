import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";

/* ───────────── Instalação ───────────── */

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

let promptGuardado: BeforeInstallPromptEvent | null = null;
const ouvintes = new Set<() => void>();
const avisar = () => ouvintes.forEach((f) => f());

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    promptGuardado = e as BeforeInstallPromptEvent;
    avisar();
  });
  window.addEventListener("appinstalled", () => {
    promptGuardado = null;
    avisar();
  });
}

function emModoApp() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function ehIOS() {
  if (typeof navigator === "undefined") return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

/** Estado da instalação: só oferece quando o navegador permite. */
export function useInstalarApp() {
  const disponivel = useSyncExternalStore(
    (f) => {
      ouvintes.add(f);
      return () => ouvintes.delete(f);
    },
    () => Boolean(promptGuardado),
    () => false,
  );
  const instalado = typeof window !== "undefined" && emModoApp();

  async function instalar() {
    if (!promptGuardado) return;
    await promptGuardado.prompt();
    await promptGuardado.userChoice;
    promptGuardado = null;
    avisar();
  }

  return {
    instalado,
    podeInstalar: disponivel && !instalado,
    /** iPhone não tem botão de instalar: mostra a instrução do Safari. */
    mostrarDicaIOS: !instalado && ehIOS(),
    instalar,
  };
}

/* ───────────── Service worker e atualização ───────────── */

/** Registra o service worker (só em produção) e mostra o cartão de versão nova. Só recarrega depois do "Atualizar agora". */
export function PwaManager() {
  const [nova, setNova] = useState<{ sw: ServiceWorker; versao: string } | null>(null);
  const [atualizando, setAtualizando] = useState(false);
  const pediu = useRef(false);

  useEffect(() => {
    if (import.meta.env.DEV || !("serviceWorker" in navigator)) return;

    const aoTrocar = () => {
      if (!pediu.current) return;
      pediu.current = false;
      window.location.reload();
    };
    navigator.serviceWorker.addEventListener("controllerchange", aoTrocar);

    const oferecer = (sw: ServiceWorker) => {
      const versao = new URL(sw.scriptURL).searchParams.get("v") ?? "";
      // A página já abriu na versão nova (ex.: depois do deploy): só troca o service worker, sem aviso.
      if (versao === __APP_VERSION__) sw.postMessage("SKIP_WAITING");
      else setNova({ sw, versao });
    };

    let timer: number | undefined;
    let verificar: (() => void) | undefined;
    navigator.serviceWorker
      .register(`/sw.js?v=${encodeURIComponent(__APP_VERSION__)}`, { scope: "/" })
      .then((reg) => {
        // Já havia uma versão esperando (aberta em outra aba, por exemplo).
        if (reg.waiting && navigator.serviceWorker.controller) oferecer(reg.waiting);
        reg.addEventListener("updatefound", () => {
          const novo = reg.installing;
          novo?.addEventListener("statechange", () => {
            if (novo.state === "installed" && navigator.serviceWorker.controller) oferecer(novo);
          });
        });
        // O sw.js leva a versão no endereço, então reg.update() sozinho nunca acha versão nova numa aba aberta.
        // Pergunta ao servidor qual versão está no ar e, se mudou, registra o sw.js da versão nova (dispara o cartão).
        const conferir = async () => {
          if (!navigator.onLine) return;
          try {
            const r = await fetch("/health", { cache: "no-store" });
            const { versao } = (await r.json()) as { versao?: string };
            if (versao && versao !== __APP_VERSION__) {
              await navigator.serviceWorker.register(`/sw.js?v=${encodeURIComponent(versao)}`, { scope: "/" });
            } else {
              await reg.update();
            }
          } catch {
            /* sem conexão: tenta na próxima */
          }
        };
        verificar = () => {
          if (document.visibilityState === "visible") void conferir();
        };
        document.addEventListener("visibilitychange", verificar);
        timer = window.setInterval(() => void conferir(), 30 * 60 * 1000);
      })
      .catch((err) => console.warn("Service worker não registrado:", err));

    return () => {
      navigator.serviceWorker.removeEventListener("controllerchange", aoTrocar);
      if (verificar) document.removeEventListener("visibilitychange", verificar);
      window.clearInterval(timer);
    };
  }, []);

  if (!nova) return null;
  return (
    <aside
      role="status"
      aria-live="polite"
      className="fixed inset-x-3 bottom-[calc(76px+env(safe-area-inset-bottom))] z-[60] rounded-2xl border border-[#B49B63]/40 bg-card p-4 text-card-foreground shadow-2xl md:inset-x-auto md:right-6 md:bottom-6 md:w-[340px]"
    >
      <p className="font-display text-xl tracking-wide text-[#B49B63]">VERSÃO NOVA DO APP</p>
      <p className="mt-0.5 text-sm text-muted-foreground">
        v{__APP_VERSION__} → v{nova.versao}
      </p>
      <div className="mt-3 flex gap-2">
        <Button
          className="flex-1"
          disabled={atualizando}
          onClick={() => {
            setAtualizando(true);
            pediu.current = true;
            nova.sw.postMessage("SKIP_WAITING");
          }}
        >
          {atualizando ? "Atualizando…" : "Atualizar agora"}
        </Button>
        {!atualizando && (
          <Button variant="outline" className="flex-1" onClick={() => setNova(null)}>
            Depois
          </Button>
        )}
      </div>
    </aside>
  );
}
