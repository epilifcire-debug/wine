import { $ as qk, L as fetchModalidades } from "./router-2weM5sJw.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-Cvchw9Yb.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { L as ChevronRight } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/modalidades-CvzCq9i6.js
var import_jsx_runtime = require_jsx_runtime();
function Modalidades() {
	const { data = [], isLoading } = useQuery({
		queryKey: qk.modalidades,
		queryFn: fetchModalidades
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
		eyebrow: "Treinos do estúdio",
		title: "Modalidades"
	}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" }) : data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhuma modalidade cadastrada ainda." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-3 sm:grid-cols-2",
		children: data.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/modalidades/$id",
			params: { id: m.id },
			className: "surface-panel group overflow-hidden transition-colors hover:border-primary/60",
			children: [m.galeria_imagens?.[0] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: m.galeria_imagens[0],
				alt: `Foto da modalidade ${m.nome}`,
				className: "h-32 w-full object-cover",
				loading: "lazy"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 px-4 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl text-gold-gradient",
						children: m.nome
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "line-clamp-2 text-xs text-muted-foreground",
						children: m.descricao
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-5 shrink-0 text-primary" })]
			})]
		}, m.id))
	})] });
}
export { Modalidades as component };
