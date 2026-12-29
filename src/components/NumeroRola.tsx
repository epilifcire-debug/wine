import { useEffect, useState } from "react";

const DIGITOS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** Número que rola como hodômetro ao aparecer e ao mudar (só CSS; parado com "reduzir movimento"). */
export function NumeroRola({ valor, className }: { valor: number | string; className?: string }) {
  const texto = String(valor);
  const [mostrado, setMostrado] = useState(() => texto.replace(/\d/g, "0"));
  useEffect(() => {
    const id = requestAnimationFrame(() => setMostrado(texto));
    return () => cancelAnimationFrame(id);
  }, [texto]);
  return (
    <span className={`numero-rola ${className ?? ""}`} aria-label={texto} role="text">
      {[...mostrado].map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={`${mostrado.length}-${i}`} className="numero-rola-casa" aria-hidden="true">
            <span className="numero-rola-fita" style={{ transform: `translateY(-${Number(ch) * 10}%)` }}>
              {DIGITOS.map((d) => <span key={d}>{d}</span>)}
            </span>
          </span>
        ) : (
          <span key={`${mostrado.length}-${i}`} aria-hidden="true">{ch}</span>
        ),
      )}
    </span>
  );
}
