import { useLayoutEffect, useRef, type RefObject } from "react";

type Box = { t: number; l: number; r: number; b: number };

/**
 * Move o `.stretch-ind` (filho direto do container) até o item ativo.
 * A borda da frente sai primeiro (300 ms) e a de trás alcança depois (520 ms): o indicador "estica".
 * Escreve --t/--l/--w/--h no indicador; o CSS de cada app decide o formato.
 */
export function useStretchIndicator(
  container: RefObject<HTMLElement | null>,
  key: unknown,
  activeSelector = '[aria-current="page"]',
) {
  const st = useRef<Box | null>(null);
  const raf = useRef<Record<string, number>>({});

  useLayoutEffect(() => {
    const box = container.current;
    const ind = box?.querySelector<HTMLElement>(":scope > .stretch-ind");
    if (!box || !ind) return;

    const paint = () => {
      const s = st.current!;
      ind.style.setProperty("--t", `${s.t}px`);
      ind.style.setProperty("--l", `${s.l}px`);
      ind.style.setProperty("--w", `${s.r - s.l}px`);
      ind.style.setProperty("--h", `${s.b - s.t}px`);
    };

    const tween = (k: keyof Box, to: number, ms: number) => {
      const s = st.current!;
      const from = s[k];
      const t0 = performance.now();
      cancelAnimationFrame(raf.current[k] ?? 0);
      const step = (n: number) => {
        const p = Math.min(1, (n - t0) / ms);
        s[k] = from + (to - from) * (1 - (1 - p) ** 3);
        paint();
        if (p < 1) raf.current[k] = requestAnimationFrame(step);
      };
      raf.current[k] = requestAnimationFrame(step);
    };

    const place = (instant: boolean) => {
      const el = box.querySelector<HTMLElement>(activeSelector);
      ind.style.opacity = el ? "1" : "0";
      if (!el) return;
      const b = box.getBoundingClientRect();
      const e = el.getBoundingClientRect();
      const t = e.top - b.top + box.scrollTop;
      const l = e.left - b.left + box.scrollLeft;
      const to: Box = { t, l, r: l + e.width, b: t + e.height };
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!st.current || instant || reduce) {
        Object.values(raf.current).forEach(cancelAnimationFrame);
        st.current = to;
        paint();
        return;
      }
      const s = st.current;
      const vertical = Math.abs(to.t - s.t) >= Math.abs(to.l - s.l);
      const fwd = vertical ? to.t > s.t : to.l > s.l;
      const [lead, trail, a, c]: [keyof Box, keyof Box, keyof Box, keyof Box] = vertical
        ? fwd ? ["b", "t", "l", "r"] : ["t", "b", "l", "r"]
        : fwd ? ["r", "l", "t", "b"] : ["l", "r", "t", "b"];
      tween(lead, to[lead], 300);
      tween(a, to[a], 300);
      tween(c, to[c], 300);
      tween(trail, to[trail], 520);
    };

    place(false);
    // O ResizeObserver dispara logo ao observar: ignora essa primeira chamada para não cortar a animação.
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) first = false;
      else place(true);
    });
    ro.observe(box);
    return () => ro.disconnect();
  }, [container, key, activeSelector]);
}
