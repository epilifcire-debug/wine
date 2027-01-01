import { o as __toESM } from "../_runtime.mjs";
import { t as NumeroRola } from "./NumeroRola-DkCzt1PO.mjs";
import { $ as resumirIndicadores, b as diasAtrasISO, j as fetchIndicadoresAulas, p as Button } from "./router-BMgBcPgx.mjs";
import { s as formatHora } from "./format-iArLZJhg.mjs";
import { t as AdminGuard } from "./AdminGuard-C-wa0iYm.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-DPLTSpyR.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
// node_modules/.nitro/vite/services/ssr/assets/assiduidade-C-9yhiUR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PERIODOS = [
	{
		dias: 30,
		label: "30 dias"
	},
	{
		dias: 90,
		label: "3 meses"
	},
	{
		dias: 365,
		label: "1 ano"
	}
];
function AdminAssiduidade() {
	const [dias, setDias] = (0, import_react.useState)(30);
	const desde = diasAtrasISO(dias);
	const { data: aulas = [], isLoading } = useQuery({
		queryKey: ["indicadores-aulas", dias],
		queryFn: () => fetchIndicadoresAulas(desde)
	});
	const { presentes, faltas, canceladas, confirmadas, frequencia, ocupacaoMedia, porModalidade, porHora } = resumirIndicadores(aulas);
	const top = (m) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
			eyebrow: "Administração",
			title: "Assiduidade",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-1",
				children: PERIODOS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: dias === p.dias ? "default" : "outline",
					onClick: () => setDias(p.dias),
					children: p.label
				}, p.dias))
			})
		}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Frequência média",
						valor: `${frequencia}%`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Faltas",
						valor: faltas
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Presenças",
						valor: presentes
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Ocupação média",
						valor: `${ocupacaoMedia}%`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Reservas confirmadas",
					valor: confirmadas
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Reservas canceladas",
					valor: canceladas
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lista, {
				titulo: "Turmas mais procuradas",
				itens: top(porModalidade)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lista, {
				titulo: "Horários mais procurados",
				itens: top(porHora).map(([h, n]) => [formatHora(h), n])
			})
		] })]
	});
}
function Lista({ titulo, itens }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "eyebrow mb-2",
		children: titulo
	}), itens.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Sem dados no período." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "surface-panel divide-y divide-border",
		children: itens.map(([nome, qtd]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex items-center justify-between px-4 py-2.5 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate text-foreground",
				children: nome
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "shrink-0 text-xs font-semibold text-primary",
				children: [qtd, " reservas"]
			})]
		}, nome))
	})] });
}
function Stat({ label, valor }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "surface-panel px-3 py-4 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-3xl text-gold-gradient",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumeroRola, { valor })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-[10px] tracking-wide text-muted-foreground uppercase",
			children: label
		})]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminAssiduidade, {}) });
export { SplitComponent as component };
