import { o as __toESM } from "../_runtime.mjs";
import { t as WhatsAppButton } from "./WhatsAppButton-DukDwRqK.mjs";
import { A as fetchHorarios, Q as qk, U as fetchReservasDetalhadas, Y as marcarPresenca, h as cn, p as Button } from "./router-BGDucQXN.mjs";
import { o as formatDateLong, p as tratamentoAluno, s as formatHora } from "./format-iArLZJhg.mjs";
import { t as AdminGuard } from "./AdminGuard-C7wwTXaj.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-CUDiQJQk.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Users, z as ChevronDown } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/agenda-DxKS5Qol.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminAgenda() {
	const [futuras, setFuturas] = (0, import_react.useState)(true);
	const [aberta, setAberta] = (0, import_react.useState)(null);
	const qc = useQueryClient();
	const presenca = useMutation({
		mutationFn: ({ id, valor }) => marcarPresenca(id, valor),
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["reservas-detalhadas"] });
			qc.invalidateQueries({ queryKey: ["indicadores-aulas"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const { data: horarios = [], isLoading } = useQuery({
		queryKey: [...qk.horarios, futuras],
		queryFn: () => fetchHorarios(futuras)
	});
	const { data: reservas = [] } = useQuery({
		queryKey: ["reservas-detalhadas"],
		queryFn: fetchReservasDetalhadas
	});
	const aulas = futuras ? horarios : [...horarios].reverse();
	const porHorario = /* @__PURE__ */ new Map();
	for (const r of reservas) {
		const lista = porHorario.get(r.horario_id) ?? [];
		lista.push(r);
		porHorario.set(r.horario_id, lista);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
		eyebrow: "Administração",
		title: "Agenda",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			size: "sm",
			variant: "outline",
			onClick: () => setFuturas((f) => !f),
			children: futuras ? "Ver todas" : "Só próximas"
		})
	}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" }) : horarios.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhuma aula cadastrada." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-2",
		children: aulas.map((h) => {
			const alunos = porHorario.get(h.id) ?? [];
			const open = aberta === h.id;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "surface-panel overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setAberta(open ? null : h.id),
					className: "flex w-full items-center gap-3 px-4 py-3 text-left",
					"aria-expanded": open,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate font-display text-lg text-foreground",
								children: [h.modalidades?.nome ?? "Aula", h.cancelada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 text-xs text-destructive",
									children: "cancelada"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate text-xs text-muted-foreground",
								children: [
									formatDateLong(h.data),
									" · ",
									formatHora(h.horario),
									" · ",
									h.instrutor
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: cn("flex items-center gap-1 text-xs font-semibold", alunos.length >= h.limite_vagas ? "text-destructive" : "text-primary"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-3.5" }),
								alunos.length,
								"/",
								h.limite_vagas
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: cn("size-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180") })
					]
				}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-border px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow mb-2",
							children: "Alunos reservados"
						}),
						alunos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Nenhum aluno reservou esta aula."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-1.5 text-sm",
							children: alunos.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "min-w-0 truncate text-foreground",
										children: r.alunos?.nome ?? tratamentoAluno(r.alunos?.genero)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex shrink-0 items-center gap-2 text-xs text-muted-foreground",
										children: [r.alunos?.telefone ?? r.alunos?.email ?? "—", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppButton, {
											telefone: r.alunos?.telefone,
											nome: r.alunos?.nome
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex w-full justify-end gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: r.presenca === "presente" ? "default" : "outline",
											disabled: presenca.isPending,
											"aria-pressed": r.presenca === "presente",
											onClick: () => presenca.mutate({
												id: r.id,
												valor: r.presenca === "presente" ? "pendente" : "presente"
											}),
											children: "Presente"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: r.presenca === "falta" ? "destructive" : "outline",
											disabled: presenca.isPending,
											"aria-pressed": r.presenca === "falta",
											onClick: () => presenca.mutate({
												id: r.id,
												valor: r.presenca === "falta" ? "pendente" : "falta"
											}),
											children: "Falta"
										})]
									})
								]
							}, r.id))
						}),
						h.observacoes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs text-muted-foreground",
							children: h.observacoes
						})
					]
				})]
			}, h.id);
		})
	})] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminAgenda, {}) });
export { SplitComponent as component };
