import { t as supabase } from "./client-Dp2CVmuw.mjs";
import { $ as qk, K as fetchTreinos, L as fetchModalidades, p as Button } from "./router-BH0sOT7Z.mjs";
import { a as formatDateBR, f as todayISO } from "./format-iArLZJhg.mjs";
import { t as AdminGuard } from "./AdminGuard-BGBu7dUr.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-CmlPYB90.mjs";
import { n as somenteCampos, t as RecordDialog } from "./RecordDialog-DdAZ5Yj6.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-qbUOcRKt.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as Trash2, h as Pencil, m as Plus } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/treinos-BQGJPDsX.js
var import_jsx_runtime = require_jsx_runtime();
function AdminTreinos() {
	const qc = useQueryClient();
	const { data: modalidades = [] } = useQuery({
		queryKey: qk.modalidades,
		queryFn: fetchModalidades
	});
	const { data: treinos = [], isLoading } = useQuery({
		queryKey: qk.treinos,
		queryFn: fetchTreinos
	});
	const campos = [
		{
			name: "modalidade_id",
			label: "Modalidade",
			type: "select",
			required: true,
			options: modalidades.map((m) => ({
				value: m.id,
				label: m.nome
			}))
		},
		{
			name: "nome",
			label: "Nome do treino",
			required: true,
			maxLength: 120
		},
		{
			name: "data",
			label: "Data",
			type: "date",
			required: true
		},
		{
			name: "objetivo",
			label: "Objetivo",
			type: "textarea"
		},
		{
			name: "exercicios",
			label: "Exercícios",
			type: "textarea"
		},
		{
			name: "series",
			label: "Séries",
			maxLength: 60
		},
		{
			name: "repeticoes",
			label: "Repetições",
			maxLength: 60
		},
		{
			name: "tempo",
			label: "Tempo",
			maxLength: 60
		},
		{
			name: "observacoes",
			label: "Observações",
			type: "textarea"
		},
		{
			name: "video_youtube_url",
			label: "Vídeo do YouTube (opcional)",
			maxLength: 500
		}
	];
	const salvar = useMutation({
		mutationFn: async ({ id, values }) => {
			const payload = somenteCampos(values, campos);
			const { error } = id ? await supabase.from("treinos").update(payload).eq("id", id) : await supabase.from("treinos").insert(payload);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Treino salvo.");
			qc.invalidateQueries({ queryKey: qk.treinos });
		},
		onError: (e) => toast.error(e.message)
	});
	const excluir = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("treinos").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Treino removido.");
			qc.invalidateQueries({ queryKey: qk.treinos });
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
		eyebrow: "Administração",
		title: "Treinos",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordDialog, {
			title: "Novo WOD",
			fields: campos,
			initial: { data: todayISO() },
			trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Novo"]
			}),
			onSubmit: (values) => salvar.mutateAsync({ values })
		})
	}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" }) : treinos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum treino publicado." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-2",
		children: treinos.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "surface-panel flex items-start gap-3 px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: t.modalidades?.nome
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-display text-lg text-foreground",
						children: t.nome
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: formatDateBR(t.data)
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordDialog, {
					title: "Editar treino",
					fields: campos,
					initial: t,
					trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						"aria-label": "Editar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
					}),
					onSubmit: (values) => salvar.mutateAsync({
						id: t.id,
						values
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						"aria-label": "Excluir",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Excluir ",
					t.nome,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "Esta ação não pode ser desfeita." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancelar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: () => excluir.mutate(t.id),
					children: "Excluir"
				})] })] })] })]
			})]
		}, t.id))
	})] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminTreinos, {}) });
export { SplitComponent as component };
