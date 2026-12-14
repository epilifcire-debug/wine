// Troca entrar ↔ criar conta com uma onda curva que cobre o card e recua.
// Cópia de efcsys-skills/skills/efeitos-site/login-onda.js. Uso: ondaTroca(card, { onMeio: () => setMode("signup") })
// O card precisa de position: relative e overflow: hidden.
// Cores: --onda (corpo da onda) e --onda-borda (filete) no card ou num ancestral.

const ROWS = 32;

// Início de cada faixa (0..1): um arco suave descendo a borda; fase nova a cada troca.
export function rowOffsets(): number[] {
  const a = Math.random() * Math.PI * 2;
  const raw = Array.from({ length: ROWS }, (_, i) => Math.sin(a + i * 0.1));
  const lo = Math.min(...raw), hi = Math.max(...raw);
  return raw.map((v) => (hi === lo ? 0.5 : (v - lo) / (hi - lo)));
}

const clamp = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

function forma(ta: number, tb: number, oa: number[], ob: number[], spread: number) {
  const x = (p: number, off: number) => 106 - 112 * ease(clamp((p - off * spread) / (1 - spread)));
  const a = clamp(ta * 2), b = clamp(tb * 2 - 1), ida: string[] = [], volta: string[] = [];
  for (let i = 0; i < ROWS; i++) {
    const y = ((i / (ROWS - 1)) * 102 - 1).toFixed(2);
    ida.push(`${x(a, oa[i]).toFixed(2)}% ${y}%`);
    volta.unshift(`${x(b, ob[i]).toFixed(2)}% ${y}%`);
  }
  return `polygon(${ida.concat(volta).join(",")})`;
}

function camada(card: HTMLElement, cls: string, cor: string, z: number) {
  let el = card.querySelector<HTMLDivElement>(":scope > ." + cls);
  if (!el) {
    el = document.createElement("div");
    el.className = cls;
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = `position:absolute;inset:0;z-index:${z};pointer-events:none;background:var(${cor});clip-path:polygon(110% 0,110% 0,110% 100%,110% 100%)`;
    card.appendChild(el);
  }
  return el;
}

/**
 * Roda a onda e chama onMeio quando o card está todo coberto (troque o conteúdo ali).
 * Com prefers-reduced-motion, só chama onMeio. Devolve uma Promise que resolve no fim.
 */
export function ondaTroca(
  card: HTMLElement,
  { onMeio = () => {}, duracao = 1300, spread = 0.38 }: { onMeio?: () => void | Promise<unknown>; duracao?: number; spread?: number } = {},
): Promise<boolean> {
  if (card.dataset.ondaRodando) return Promise.resolve(false);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve(onMeio()).then(() => true);
  card.dataset.ondaRodando = "1";
  const onda = camada(card, "onda-troca", "--onda", 50);
  const borda = camada(card, "onda-troca-borda", "--onda-borda", 49);
  const oa = rowOffsets(), ob = rowOffsets();
  let t0 = performance.now();
  let trocou = false;
  return new Promise<boolean>((fim) => {
    (function quadro(agora: number) {
      const t = clamp((agora - t0) / duracao);
      onda.style.clipPath = forma(t, t, oa, ob, spread);
      borda.style.clipPath = forma(t + 0.007, t - 0.007, oa, ob, spread);
      if (!trocou && t >= 0.5) {
        trocou = true;
        const r = onMeio();
        // onMeio assíncrono (ex.: carregar a próxima tela): a onda espera coberta e só depois recua.
        if (r instanceof Promise) {
          const pausa = performance.now();
          r.finally(() => { t0 += performance.now() - pausa; requestAnimationFrame(quadro); });
          return;
        }
      }
      if (t < 1) { requestAnimationFrame(quadro); return; }
      onda.remove(); borda.remove();
      delete card.dataset.ondaRodando;
      fim(true);
    })(t0);
  });
}

/** Onda na tela inteira: cobre tudo, roda onMeio (ex.: ir para o painel) e recua mostrando a tela nova. */
export function ondaTela(onMeio: () => void | Promise<unknown>, cores = { onda: "#000", borda: "#B49B63" }) {
  const tela = document.createElement("div");
  tela.style.cssText = `position:fixed;inset:0;z-index:2147483000;pointer-events:none;overflow:hidden;--onda:${cores.onda};--onda-borda:${cores.borda}`;
  document.body.appendChild(tela);
  return ondaTroca(tela, { onMeio }).finally(() => tela.remove());
}
