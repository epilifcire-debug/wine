import { i as __toESM } from "../_runtime.mjs";
import { t as AppShell } from "./AppShell-C2uQ5k9T.mjs";
import { f as useAuth, l as painelPronto } from "./router-D7dXjI5J.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/route-D8CtOs1H.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PainelNaTela, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})] });
export { SplitComponent as component };
