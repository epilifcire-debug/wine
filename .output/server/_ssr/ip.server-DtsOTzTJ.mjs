import { o as getRequest } from "./server-C6T9PmcU.mjs";
// node_modules/.nitro/vite/services/ssr/assets/ip.server-DtsOTzTJ.js
/** IP de quem pediu: o último do X-Forwarded-For, que o proxy da Shard põe (o primeiro o navegador pode inventar). */
function ipReal() {
	const h = getRequest()?.headers;
	return (h?.get("x-forwarded-for") ?? "").split(",").map((v) => v.trim()).filter(Boolean).at(-1) ?? h?.get("x-real-ip") ?? "";
}
export { ipReal };
