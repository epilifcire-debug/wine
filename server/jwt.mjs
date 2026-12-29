// JWT HS256 (mesmo formato do Supabase) e o segredo dele, derivado de APP_SECRET.
import { createHmac, hkdfSync, timingSafeEqual } from "node:crypto";

export const segredoJwt = (appSecret) => Buffer.from(hkdfSync("sha256", appSecret, "", "wine-jwt", 32)).toString("hex");

const b64 = (v) => Buffer.from(typeof v === "string" ? v : JSON.stringify(v)).toString("base64url");

export function assinar(payload, segredo) {
  const corpo = `${b64({ alg: "HS256", typ: "JWT" })}.${b64(payload)}`;
  return `${corpo}.${createHmac("sha256", segredo).update(corpo).digest("base64url")}`;
}

/** Devolve o payload se a assinatura confere e não venceu; senão null. */
export function conferir(token, segredo) {
  const [h, p, s] = String(token ?? "").split(".");
  if (!h || !p || !s) return null;
  const esperado = createHmac("sha256", segredo).update(`${h}.${p}`).digest();
  const veio = Buffer.from(s, "base64url");
  if (veio.length !== esperado.length || !timingSafeEqual(veio, esperado)) return null;
  try {
    const cab = JSON.parse(Buffer.from(h, "base64url").toString());
    if (cab.alg !== "HS256") return null;
    const corpo = JSON.parse(Buffer.from(p, "base64url").toString());
    if (typeof corpo.exp === "number" && corpo.exp * 1000 < Date.now()) return null;
    return corpo;
  } catch {
    return null;
  }
}
