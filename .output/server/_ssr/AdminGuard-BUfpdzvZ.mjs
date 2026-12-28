import { f as useAuth } from "./router-D7dXjI5J.mjs";
import { l as EmptyState } from "./AppShell-C2uQ5k9T.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/AdminGuard-BUfpdzvZ.js
var import_jsx_runtime = require_jsx_runtime();
function AdminGuard({ children }) {
	const { isAdmin, loading } = useAuth();
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Verificando permissões…" });
	if (!isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(EmptyState, { children: [
		"Esta área é exclusiva da administração.",
		" ",
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/app",
			className: "font-semibold text-primary",
			children: "Voltar ao início"
		})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
export { AdminGuard as t };
