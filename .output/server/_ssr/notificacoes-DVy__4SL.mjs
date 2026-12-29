import { t as AdminGuard } from "./AdminGuard-BIq4fYOO.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-D_bAXl-h.mjs";
import { $ as qk, R as fetchNotificacoes } from "./router-BAeHU0OR.mjs";
import { a as formatDateBR } from "./format-iArLZJhg.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
// node_modules/.nitro/vite/services/ssr/assets/notificacoes-DVy__4SL.js
var import_jsx_runtime = require_jsx_runtime();
function NotificacoesAdmin() {
	const { data: notificacoes = [], isLoading } = useQuery({
		queryKey: qk.notificacoes,
		queryFn: fetchNotificacoes,
		refetchInterval: 15e3
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
			eyebrow: "Administração",
			title: "Notificações"
		}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando notificações…" }) : notificacoes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhuma notificação ainda." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-2",
			children: notificacoes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "surface-panel px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium text-foreground",
						children: n.titulo
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "shrink-0 text-xs text-muted-foreground",
						children: formatDateBR(n.data_envio)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: n.mensagem
				})]
			}, n.id))
		})]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificacoesAdmin, {}) });
export { SplitComponent as component };
