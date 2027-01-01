import { o as __toESM } from "../_runtime.mjs";
import { t as AppShell } from "./AppShell-CkabgXvb.mjs";
import { f as useAuth, l as painelPronto } from "./router-DnI6Ua6-.mjs";
import { n as SegundaEtapa, r as etapaPendente } from "./SegundaEtapa-BQ_D_O8F.mjs";
import { t as wine_barbell_logo_png_asset_default } from "./wine-barbell-logo.png.asset-BPNT0Zck.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/route--42XG7J0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Administração entra com senha + Google Authenticator. Sessão de admin sem o código (abrir já logado,
* Google, senha recuperada) ou admin que ainda não cadastrou para aqui, antes do painel. Aluno e professor passam direto.
*/
function DuasEtapas({ children }) {
	const { isAdmin, loading, session, signOut } = useAuth();
	const [etapa, setEtapa] = (0, import_react.useState)(null);
	const token = session?.access_token;
	(0, import_react.useEffect)(() => {
		if (loading) return;
		let vivo = true;
		etapaPendente().then((e) => vivo && setEtapa(e === "cadastrar" && !isAdmin ? "ok" : e), () => vivo && setEtapa(isAdmin ? "codigo" : "ok"));
		return () => {
			vivo = false;
		};
	}, [
		loading,
		isAdmin,
		token
	]);
	(0, import_react.useEffect)(() => {
		if (etapa && etapa !== "ok") painelPronto({ anima: false });
	}, [etapa]);
	if (etapa === "ok") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
	if (etapa === null) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "flex min-h-dvh flex-col items-center justify-center px-4 py-8",
		style: { backgroundColor: "#000000" },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: wine_barbell_logo_png_asset_default.url,
					alt: "Wine Barbell Club",
					className: "mx-auto h-28 w-auto",
					width: 612,
					height: 900
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 text-center font-display text-[40px] leading-none tracking-wide text-foreground",
					children: etapa === "cadastrar" ? "Proteja seu acesso" : "Código"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SegundaEtapa, {
					modo: etapa,
					onPronto: () => setEtapa("ok"),
					onSair: async () => {
						await signOut();
						window.location.replace("/auth");
					}
				})
			]
		})
	});
}
/** Avisa a abertura quando o painel já tem o nome da pessoa. Sem resposta, abre assim mesmo. */
function PainelNaTela() {
	const { loading, perfil } = useAuth();
	const pronto = !loading && Boolean(perfil);
	(0, import_react.useEffect)(() => {
		const t = setTimeout(painelPronto, pronto ? 0 : loading ? 8e3 : 2500);
		return () => clearTimeout(t);
	}, [pronto, loading]);
	return null;
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DuasEtapas, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PainelNaTela, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})] }) });
export { SplitComponent as component };
