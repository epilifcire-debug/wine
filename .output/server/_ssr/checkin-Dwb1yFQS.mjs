import { $ as qk, C as fazerCheckin, I as fetchMinhasReservas, J as janelaCheckin, f as useAuth, p as Button } from "./router-D7dXjI5J.mjs";
import { f as todayISO, o as formatDateLong, s as formatHora } from "./format-iArLZJhg.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-qbUOcRKt.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-C2uQ5k9T.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { F as CircleCheck, N as Clock } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/checkin-Dwb1yFQS.js
var import_jsx_runtime = require_jsx_runtime();
function CheckinPage() {
	const { aluno } = useAuth();
	const qc = useQueryClient();
	const { data: reservas = [], isLoading } = useQuery({
		queryKey: [
			...qk.reservas,
			"checkin",
			aluno?.id
		],
		queryFn: () => fetchMinhasReservas(aluno?.id),
		enabled: Boolean(aluno?.id)
	});
	const checkin = useMutation({
		mutationFn: (id) => fazerCheckin(id),
		onSuccess: () => {
			toast.success("Presença confirmada!");
			qc.invalidateQueries({ queryKey: qk.reservas });
		},
		onError: (e) => toast.error(e?.message ?? "Não foi possível fazer o check-in.")
	});
	const hoje = todayISO();
	const ativas = reservas.filter((r) => r.status === "confirmada" && r.horarios && !r.horarios.cancelada && r.horarios.data >= hoje).sort((a, b) => `${a.horarios.data}${a.horarios.horario}`.localeCompare(`${b.horarios.data}${b.horarios.horario}`));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
		eyebrow: "Presença",
		title: "Check-in"
	}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando suas aulas…" }) : ativas.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Você não possui reservas confirmadas." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-3",
		children: ativas.map((r) => {
			const h = r.horarios;
			const janela = janelaCheckin(h.data, h.horario);
			const feito = Boolean(r.checkin_em);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "surface-panel px-4 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: h.modalidades?.nome ?? "Aula"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-xl text-foreground",
						children: [
							formatDateLong(h.data),
							" · ",
							formatHora(h.horario)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 flex items-center gap-1.5 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" }), " Check-in liberado de 3h antes até 1h após o início."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3",
						children: feito ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-1.5 text-sm font-semibold text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }), " Presença confirmada"]
						}) : janela === "cedo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: true,
							variant: "secondary",
							className: "w-full",
							children: "Ainda não liberado"
						}) : janela === "encerrada" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: true,
							variant: "secondary",
							className: "w-full",
							children: "Janela encerrada"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "w-full",
								children: "Fazer check-in"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Confirmar presença?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
							"Você confirmará sua presença na aula de",
							" ",
							h.modalidades?.nome ?? "treino",
							" em ",
							formatDateLong(h.data),
							" às",
							" ",
							formatHora(h.horario),
							"."
						] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Voltar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
							onClick: () => checkin.mutate(r.id),
							children: "Confirmar"
						})] })] })] })
					})
				]
			}, r.id);
		})
	})] });
}
export { CheckinPage as component };
