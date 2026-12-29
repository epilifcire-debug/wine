/** Check dourado com uma chuva curta de lascas de ouro sobre o cartão da aula reservada. Some sozinho. */
const LASCAS = Array.from({ length: 14 }, (_, i) => i);

export function Comemora() {
  return (
    <span className="comemora" aria-hidden="true">
      {LASCAS.map((i) => (
        <i key={i} style={{ "--a": `${(i * 360) / LASCAS.length + (i % 2 ? 9 : -9)}deg`, "--d": `${46 + (i % 3) * 16}px` } as React.CSSProperties} />
      ))}
      <svg viewBox="0 0 24 24" className="comemora-check">
        <circle cx="12" cy="12" r="11" />
        <path d="M7 12.5l3.2 3.2L17 9" />
      </svg>
    </span>
  );
}
