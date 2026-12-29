import { f as useAuth } from "./router-BFC8nUvG.mjs";
import { l as EmptyState } from "./AppShell-CoCgTR3P.mjs";
import { x as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/notificacoes-CI__AooJ.js
var import_jsx_runtime = require_jsx_runtime();
function Notificacoes() {
	const { isAdmin, loading } = useAuth();
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		to: isAdmin ? "/admin/notificacoes" : "/app",
		replace: true
	});
}
export { Notificacoes as component };
