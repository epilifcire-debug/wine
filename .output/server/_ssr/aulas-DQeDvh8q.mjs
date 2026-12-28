import { i as __toESM } from "../_runtime.mjs";
import { E as fetchAulasProfessor, U as fetchReservasDaAula, X as marcarPresenca, f as useAuth, p as Button } from "./router-BOx6tV90.mjs";
import { o as formatDateLong, p as tratamentoAluno, s as formatHora } from "./format-iArLZJhg.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-Bo1A9qSt.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
// node_modules/.nitro/vite/services/ssr/assets/aulas-DQeDvh8q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AulasProfessor() {
	const { user, isProfessor, isAdmin, loading } = useAuth();
	const [aberta, setAberta] = (0, import_react.useState)(null);
	const { data: aulas = [], isLoading } = useQuery({
		queryKey: ["aulas-professor", user?.id],
		queryFn: () => fetchAulasProfessor(user?.id),
		enabled: Boolean(user?.id)
	});
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Verificando permissões…" });
	if (!isProfessor && !isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Esta área é exclusiva de professores." });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
		eyebrow: "Professor",
		title: "Minhas turmas"
	}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando turmas…" }) : aulas.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Você ainda não é responsável por nenhuma aula." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-3",
		children: aulas.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "surface-panel px-4 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "flex w-full items-center justify-between gap-3 text-left",
				onClick: () => setAberta(aberta === a.id ? null : a.id),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: a.modalidades?.nome ?? "Aula"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-xl text-foreground",
					children: [
						formatDateLong(a.data),
						" · ",
						formatHora(a.horario)
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: aberta === a.id ? "Fechar" : "Ver turma"
				})]
			}), aberta === a.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Turma, { horarioId: a.id })]
		}, a.id))
	})] });
}
function Turma({ horarioId }) {
	const qc = useQueryClient();
	const { data: reservas = [], isLoading } = useQuery({
		queryKey: ["turma", horarioId],
		queryFn: () => fetchReservasDaAula(horarioId)
	});
	const presenca = useMutation({
		mutationFn: ({ id, valor }) => marcarPresenca(id, valor),
		onSuccess: () => {
			toast.success("Presença atualizada.");
			qc.invalidateQueries({ queryKey: ["turma", horarioId] });
		},
		onError: (e) => toast.error(e?.message ?? "Não foi possível atualizar.")
	});
	const ativas = reservas.filter((r) => r.status === "confirmada");
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-3 text-sm text-muted-foreground",
		children: "Carregando turma…"
	});
	if (ativas.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-3 text-sm text-muted-foreground",
		children: "Nenhuma reserva confirmada."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-4 space-y-2 border-t border-border pt-4",
		children: ativas.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate text-sm font-semibold text-foreground",
					children: r.alunos?.nome
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						tratamentoAluno(r.alunos?.genero),
						" ·",
						" ",
						r.checkin_em ? "check-in feito" : "sem check-in",
						" · ",
						r.presenca
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: r.presenca === "presente" ? "default" : "secondary",
					onClick: () => presenca.mutate({
						id: r.id,
						valor: "presente"
					}),
					children: "Presente"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: r.presenca === "falta" ? "destructive" : "secondary",
					onClick: () => presenca.mutate({
						id: r.id,
						valor: "falta"
					}),
					children: "Falta"
				})]
			})]
		}, r.id))
	});
}
export { AulasProfessor as component };
