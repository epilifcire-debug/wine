import { getRequest } from "@tanstack/react-start/server";

/** IP de quem pediu: o último do X-Forwarded-For, que o proxy da Shard põe (o primeiro o navegador pode inventar). */
export function ipReal() {
  const h = getRequest()?.headers;
  return (h?.get("x-forwarded-for") ?? "").split(",").map((v) => v.trim()).filter(Boolean).at(-1) ?? h?.get("x-real-ip") ?? "";
}
