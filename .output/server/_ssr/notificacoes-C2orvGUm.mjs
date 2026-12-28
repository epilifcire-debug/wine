import { f as useAuth } from "./router-BU5Luo4p.mjs";
import { l as EmptyState } from "./AppShell-BQAUnoSa.mjs";
import { x as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/notificacoes-C2orvGUm.js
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
