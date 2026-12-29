import type { ReactNode } from "react";
import foto from "@/assets/bulldog.webp";

/** 404 e erro de tela com a identidade do Wine: o bulldog fazendo repetições, versão e assinatura. */
export function TelaAviso({ titulo, numero, texto, children }: { titulo: string; numero?: string; texto: string; children: ReactNode }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-background px-5 py-10 text-center">
      <div className="aviso-cao-caixa" aria-hidden="true">
        <img src={foto} alt="" width={1008} height={715} className="aviso-cao" />
      </div>
      {numero && <p className="mt-4 font-display text-7xl leading-none text-gold-gradient">{numero}</p>}
      <h1 className="mt-3 font-display text-2xl uppercase tracking-wide text-foreground">{titulo}</h1>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">{texto}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">{children}</div>
      <footer className="mt-12 text-[11px] text-muted-foreground">
        <p>
          by:{" "}
          <a href="https://www.efcsys.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            efcsys
          </a>
        </p>
        <p className="mt-0.5 text-[10px]">v{__APP_VERSION__}</p>
      </footer>
    </main>
  );
}
