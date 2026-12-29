import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useAuth } from "@/lib/auth";
import { carregarVitrine, type PlanoVitrine, type Vitrine } from "@/lib/vitrine.functions";
import { itensPlano } from "@/lib/plano-format";
import { SITE, dadosEstruturados, linkMapa } from "@/lib/site";
import { linkWhatsapp } from "@/components/WhatsAppButton";
import logo from "@/assets/wine-barbell-logo.png.asset.json";

// Página inicial pública. Visitantes (e o Google) veem a apresentação da
// academia; quem já está logado vai direto para o app. Aberto como app
// instalado (PWA) e sem login, vai para a tela de entrar.

export const Route = createFileRoute("/")({
  loader: () => carregarVitrine(),
  component: Index,
  head: () => ({
    meta: [
      { title: SITE.titulo },
      { name: "description", content: SITE.descricao },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: SITE.titulo },
      { property: "og:description", content: SITE.descricao },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/` },
      { property: "og:image", content: `${SITE.url}${SITE.imagem}` },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: SITE.nome },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE.titulo },
      { name: "twitter:description", content: SITE.descricao },
      { name: "twitter:image", content: `${SITE.url}${SITE.imagem}` },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(dadosEstruturados()) }],
  }),
});

const MODALIDADES_PADRAO = [
  {
    nome: "LPO",
    texto:
      "Levantamento de Peso Olímpico: arranco (snatch) e arremesso (clean & jerk) com técnica, progressão de carga e acompanhamento de perto.",
  },
  {
    nome: "Treino Híbrido",
    texto: "Força e condicionamento no mesmo treino, com o WOD do dia publicado no app.",
  },
  {
    nome: "Calistenia",
    texto: "Controle do corpo, mobilidade e força com o peso do corpo, no Studio WBC.",
  },
];

function reais(centavos: number) {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function periodo(p: PlanoVitrine) {
  if (p.tipo === "avulso" || p.duracao_meses <= 0) return "avulso";
  if (p.duracao_meses === 1) return "por mês";
  if (p.duracao_meses === 3) return "trimestral";
  return `${p.duracao_meses} meses`;
}

function emAppInstalado() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia?.("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function Index() {
  const { session, loading } = useAuth();
  const navigate = useNavigate();
  const vitrine = Route.useLoaderData() as Vitrine;
  const [mostrar, setMostrar] = useState(true);
  const tinhaSessao = useRef(false);

  // Antes de pintar: app instalado ou sessão salva no aparelho não precisam
  // ver a apresentação (evita piscar a landing antes de ir para o app).
  useLayoutEffect(() => {
    try {
      const temSessao = Object.keys(localStorage).some(
        (k) => k.startsWith("sb-") && k.endsWith("-auth-token"),
      );
      if (temSessao || emAppInstalado()) {
        tinhaSessao.current = temSessao;
        setMostrar(false);
      }
    } catch {
      /* sem acesso ao armazenamento: segue normal */
    }
  }, []);

  useEffect(() => {
    if (loading) return;
    if (session) {
      setMostrar(false);
      navigate({ to: "/app", replace: true });
    } else if (emAppInstalado() || tinhaSessao.current) {
      // App instalado, ou sessão salva que expirou: vai para a tela de entrar.
      setMostrar(false);
      navigate({ to: "/auth", replace: true });
    }
  }, [loading, session, navigate]);

  if (!mostrar) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-black px-6">
        <img src={logo.url} alt={SITE.nome} className="w-56 max-w-[70vw]" width={612} height={900} />
        <p className="eyebrow">Carregando…</p>
      </main>
    );
  }

  const modalidades = vitrine.modalidades.length
    ? vitrine.modalidades.map((m) => ({ nome: m.nome, texto: m.descricao || m.o_que_e || "" }))
    : MODALIDADES_PADRAO;
  const local = `${SITE.cidade} – ${SITE.uf}`;
  const whats = linkWhatsapp(SITE.whatsapp, `Olá! Vim pelo site e quero conhecer o ${SITE.nome}.`);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0A0A0A]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <a href="/" className="flex items-center gap-3" aria-label={SITE.nome}>
            <img src={logo.url} alt="" className="h-10 w-auto" width={612} height={900} />
            <span className="font-display text-xl text-[#B49B63]">{SITE.nome}</span>
          </a>
          <Link
            to="/auth"
            className="rounded-md bg-[#B49B63] px-4 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-90"
          >
            Entrar
          </Link>
        </div>
      </header>

      <main>
        {/* Apresentação */}
        <section className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-5 pb-16 pt-12 text-center md:flex-row md:text-left">
          <div className="flex-1">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B49B63]">{local}</p>
            <h1 className="font-display mt-3 text-5xl leading-none md:text-7xl">
              Levantamento Olímpico e Treino Híbrido em {SITE.cidade}
            </h1>
            <p className="mt-5 max-w-xl text-base text-white/75 md:text-lg">
              O {SITE.nome} é um clube de força em {local}: LPO, treino híbrido e calistenia com
              técnica de verdade. Reserve suas aulas pelo app, veja o WOD do dia e acompanhe sua evolução.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
              {whats ? (
                <a
                  href={whats}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md bg-[#B49B63] px-5 py-3 font-semibold text-black transition-opacity hover:opacity-90"
                >
                  Agendar aula experimental
                </a>
              ) : (
                <Link
                  to="/auth"
                  className="rounded-md bg-[#B49B63] px-5 py-3 font-semibold text-black transition-opacity hover:opacity-90"
                >
                  Criar minha conta
                </Link>
              )}
              {vitrine.planos.length > 0 && (
                <a
                  href="#planos"
                  className="rounded-md border border-white/20 px-5 py-3 font-semibold text-white transition-colors hover:border-[#B49B63]"
                >
                  Ver planos
                </a>
              )}
            </div>
          </div>
          <img
            src={logo.url}
            alt={`Logo do ${SITE.nome}`}
            className="w-48 md:w-72"
            width={612}
            height={900}
          />
        </section>

        {/* Modalidades */}
        <section className="border-t border-white/10 bg-[#111] py-16" aria-labelledby="modalidades">
          <div className="mx-auto max-w-5xl px-5">
            <h2 id="modalidades" className="font-display text-4xl text-[#B49B63]">
              Modalidades
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {modalidades.map((m) => (
                <article key={m.nome} className="rounded-xl border border-white/10 bg-[#0A0A0A] p-5">
                  <h3 className="font-display text-2xl">{m.nome}</h3>
                  {m.texto && <p className="mt-2 text-sm leading-relaxed text-white/70">{m.texto}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Planos */}
        {vitrine.planos.length > 0 && (
          <section id="planos" className="py-16" aria-labelledby="titulo-planos">
            <div className="mx-auto max-w-5xl px-5">
              <h2 id="titulo-planos" className="font-display text-4xl text-[#B49B63]">
                Planos
              </h2>
              {vitrine.planos.length > 1 && (
                <p className="mt-2 text-sm text-white/50 sm:hidden">
                  Deslize para o lado para ver os {vitrine.planos.length} planos.
                </p>
              )}
              {/* Celular: carrossel que encaixa um plano por vez. Telas maiores: grade. */}
              <div className="planos-trilho mt-6 sm:mt-8">
                {vitrine.planos.map((p, i) => {
                  const itens = itensPlano(p.beneficios).slice(0, 5);
                  return (
                    <article
                      key={p.id}
                      className={`plano-cartao flex flex-col rounded-xl border bg-[#111] p-5 ${i === 0 ? "border-[#B49B63]" : "border-white/10"}`}
                    >
                      {i === 0 && (
                        <span className="mb-2 self-start rounded-full bg-[#B49B63] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-black">
                          Destaque
                        </span>
                      )}
                      <h3 className="font-display text-2xl">{p.nome}</h3>
                      <p className="mt-1 text-2xl font-semibold text-[#B49B63]">
                        {reais(p.preco_centavos)}{" "}
                        <span className="text-sm font-normal text-white/60">{periodo(p)}</span>
                      </p>
                      {p.descricao && <p className="mt-3 text-sm text-white/70">{p.descricao}</p>}
                      {itens.length > 0 && (
                        <ul className="mt-3 space-y-1 text-sm text-white/70">
                          {itens.map((i) => (
                            <li key={i}>• {i}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* App */}
        <section className="border-t border-white/10 bg-[#111] py-16" aria-labelledby="app">
          <div className="mx-auto max-w-5xl px-5">
            <h2 id="app" className="font-display text-4xl text-[#B49B63]">
              Tudo pelo app
            </h2>
            <ul className="mt-6 grid gap-3 text-white/80 md:grid-cols-3">
              <li className="rounded-xl border border-white/10 bg-[#0A0A0A] p-5">
                <strong className="block text-white">Reserve sua aula</strong>
                Escolha o dia e o horário e garanta sua vaga.
              </li>
              <li className="rounded-xl border border-white/10 bg-[#0A0A0A] p-5">
                <strong className="block text-white">WOD do dia</strong>
                Veja o treino antes de chegar.
              </li>
              <li className="rounded-xl border border-white/10 bg-[#0A0A0A] p-5">
                <strong className="block text-white">Sua evolução</strong>
                Registre cargas e recordes e acompanhe seu progresso.
              </li>
            </ul>
            <Link
              to="/auth"
              className="mt-8 inline-block rounded-md bg-[#B49B63] px-5 py-3 font-semibold text-black transition-opacity hover:opacity-90"
            >
              Entrar ou criar conta
            </Link>
          </div>
        </section>

        {/* Onde estamos */}
        <section className="py-16" aria-labelledby="onde">
          <div className="mx-auto max-w-5xl px-5">
            <h2 id="onde" className="font-display text-4xl text-[#B49B63]">
              Onde estamos
            </h2>
            <address className="mt-4 not-italic text-white/80">
              {SITE.enderecoConfirmado && (
                <>
                  {SITE.endereco.rua} – {SITE.endereco.bairro}
                  <br />
                </>
              )}
              {local}
            </address>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={linkMapa()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-white/20 px-5 py-3 font-semibold transition-colors hover:border-[#B49B63]"
              >
                Ver no Google Maps
              </a>
              {SITE.instagram && (
                <a
                  href={`https://www.instagram.com/${SITE.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-white/20 px-5 py-3 font-semibold transition-colors hover:border-[#B49B63]"
                >
                  Instagram @{SITE.instagram}
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-white/50">
        <p>
          © {new Date().getFullYear()} {SITE.nome} · {local}
        </p>
        <p className="mt-1">
          {SITE.razaoSocial} · CNPJ {SITE.cnpj}
        </p>
        <p className="mt-1">
          <a href="/privacidade" className="hover:text-white">
            Política de privacidade
          </a>
        </p>
        <p className="mt-2">
          by:{" "}
          <a href="https://www.efcsys.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            efcsys
          </a>
        </p>
        <p className="mt-1 text-[11px]">v{__APP_VERSION__}</p>
      </footer>
    </div>
  );
}
