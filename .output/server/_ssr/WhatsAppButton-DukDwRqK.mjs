import { f as useAuth } from "./router-BGDucQXN.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { y as MessageCircle } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/WhatsAppButton-DukDwRqK.js
var import_jsx_runtime = require_jsx_runtime();
/** 5579999998877 a partir de "(79)99999-8877" (DDD + número; acrescenta o 55 do Brasil). */
function linkWhatsapp(telefone, mensagem) {
	let d = String(telefone ?? "").replace(/\D/g, "");
	if (d.length === 10 || d.length === 11) d = `55${d}`;
	if (d.length < 12 || d.length > 13) return null;
	const texto = mensagem ? `?text=${encodeURIComponent(mensagem)}` : "";
	return `https://wa.me/${d}${texto}`;
}
/**
* Botão que abre a conversa do WhatsApp com o número informado
* (app no celular, WhatsApp Web no computador). Sem número válido, não aparece.
*/
function WhatsAppButton({ telefone, nome, className = "" }) {
	const { perfil } = useAuth();
	const primeiro = (nome ?? "").trim().split(/\s+/)[0];
	const quem = (perfil?.nome ?? "").trim().split(/\s+/)[0];
	const href = linkWhatsapp(telefone, `${primeiro ? `Olá, ${primeiro}!` : "Olá!"} ${quem ? `Aqui é ${quem}, do Wine Barbell Club.` : "Aqui é do Wine Barbell Club."}`);
	if (!href) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		target: "_blank",
		rel: "noopener noreferrer",
		"aria-label": `Abrir conversa no WhatsApp${nome ? ` com ${nome}` : ""}`,
		title: "Abrir no WhatsApp",
		onClick: (e) => e.stopPropagation(),
		className: `inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-[#25D366]/50 text-[#25D366] transition-colors hover:bg-[#25D366]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-3.5" })
	});
}
export { linkWhatsapp as n, WhatsAppButton as t };
