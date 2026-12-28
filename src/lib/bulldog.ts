// Abertura do Wine: o bulldog da logo faz repetições chegando perto enquanto carrega e avança até cobrir a tela.
//   ABERTURA_SCRIPT         roda no começo do <body> (app aberto já logado ou página atualizada);
//   entrarComBulldog(ir)    depois do login: cobre a tela, chama ir() e espera o painel;
//   painelPronto()          quem está na tela avisa, e o bulldog abre caminho.
// A parte de espera é só CSS (.abertura em styles.css), para não travar enquanto o app carrega.
import foto from "@/assets/bulldog.webp";

const MIOLO = `<div class="ab-perto"><div class="ab-chega"><img class="ab-cao" src="${foto}" alt="Abrindo o Wine Barbell Club" width="1008" height="715"></div></div>`;
const DEMORA = `<p class="abertura-demora">Está demorando mais que o normal. Confira a internet.<br><a href="">Tentar de novo</a></p>`;

/** Só com sessão salva no aparelho: visitante da página inicial nunca vê a abertura. */
export const ABERTURA_SCRIPT = `try{if(!/^\\/(privacidade|reset-password)/.test(location.pathname)&&Object.keys(localStorage).some(function(k){return/^sb-.*-auth-token$/.test(k)})){var a=document.createElement("div");a.id="abertura";a.className="abertura";a.innerHTML=${JSON.stringify(MIOLO + DEMORA)};document.documentElement.appendChild(a)}}catch(e){}`;

// Medidas na imagem de 1008 x 715. CENTRO é o ponto que o CSS põe no meio da tela.
const LARGURA = 1008;
const CENTRO = [504, 330];
const PUPILA = [363, 374];
const RAIO = 18;
const ESPERA_MAX = 8000; // painel não respondeu: abre assim mesmo

const parado = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const espera = (ms: number) => new Promise<void>((ok) => setTimeout(ok, ms));
const quadros = (ms: number, desenha: (p: number) => void) =>
  new Promise<void>((fim) => {
    let t0: number | undefined;
    requestAnimationFrame(function quadro(agora) {
      t0 ??= agora;
      const p = Math.min(1, (agora - t0) / ms);
      desenha(p);
      if (p < 1) requestAnimationFrame(quadro);
      else fim();
    });
  });

let avisar: (() => void) | null = null; // entrada em andamento, esperando o painel

/** Do ponto em que o bulldog está, a pupila vai para o meio e cresce até a tela ficar preta; depois o painel aparece. */
async function avancar(camada: HTMLElement) {
  const cao = camada.querySelector<HTMLImageElement>(".ab-cao")!;
  camada.style.pointerEvents = "none"; // já dá para tocar no painel
  // termina a chegada depressa, em vez de cortar o bulldog no meio
  const chegada = camada.querySelector(".ab-chega")!.getAnimations();
  await Promise.all(chegada.map((a) => { a.playbackRate = 2.5; return a.finished.catch(() => {}); }));

  const tela = document.createElement("canvas");
  const x = tela.getContext("2d");
  if (x && cao.complete && cao.naturalWidth) {
    const L = camada.clientWidth, A = camada.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
    const m = [".ab-perto", ".ab-chega", ".ab-cao"].reduce(
      (t, c) => t.multiply(new DOMMatrix(getComputedStyle(camada.querySelector(c)!).transform)),
      new DOMMatrix(),
    );
    const base = cao.offsetWidth / LARGURA;
    const dx = (PUPILA[0] - CENTRO[0]) * base, dy = (PUPILA[1] - CENTRO[1]) * base;
    const x0 = m.a * dx + m.c * dy + m.e, y0 = m.b * dx + m.d * dy + m.f; // pupila, a partir do meio da tela
    const s0 = Math.hypot(m.a, m.b) * base, giro = Math.atan2(m.b, m.a);
    const s1 = (1.1 * Math.hypot(L, A)) / 2 / RAIO;
    tela.width = L * d; tela.height = A * d;
    tela.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
    camada.append(tela);
    await quadros(780, (p) => {
      const q = (1 - p) ** 1.5, s = s0 * (s1 / s0) ** (p ** 1.9);
      x.setTransform(d, 0, 0, d, 0, 0);
      x.fillStyle = "#000";
      x.fillRect(0, 0, L, A);
      x.translate(L / 2 + x0 * q, A / 2 + y0 * q);
      x.rotate(giro * q);
      x.scale(s, s);
      x.drawImage(cao, -PUPILA[0], -PUPILA[1], LARGURA, 715);
    });
  }
  await quadros(260, (p) => { camada.style.opacity = String(1 - p); });
}

/** Baixa a foto antes, para o bulldog já aparecer inteiro no primeiro login. */
export const prepararBulldog = () => { new Image().src = foto; };

export async function entrarComBulldog(ir: () => unknown) {
  if (avisar || parado()) { await ir(); return; }
  const camada = document.createElement("div");
  camada.className = "abertura abertura-entrar";
  camada.innerHTML = MIOLO;
  const pronto = new Promise<void>((ok) => { avisar = ok; });
  document.body.append(camada);
  try {
    await espera(280); // cobriu: troca a tela por baixo
    await ir();
    await Promise.all([espera(1100), Promise.race([pronto, espera(ESPERA_MAX)])]); // pelo menos uma repetição
    await avancar(camada);
  } finally { avisar = null; camada.remove(); }
}

/** anima: false no login e nas telas de erro. Chamar de novo não faz nada. */
export async function painelPronto({ anima = true } = {}) {
  if (avisar) return avisar();
  const camada = document.getElementById("abertura");
  if (!camada || camada.dataset.saindo) return;
  const apareceu = getComputedStyle(camada).visibility === "visible"; // abriu em menos de 300 ms: nem chegou a mostrar
  if (!anima || !apareceu || parado()) return camada.remove();
  camada.dataset.saindo = "1";
  try { await avancar(camada); } finally { camada.remove(); }
}
