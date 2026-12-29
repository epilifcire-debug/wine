import { t as supabase } from "./client-Dp2CVmuw.mjs";
import { $ as qk, L as fetchModalidades, p as Button } from "./router-BFC8nUvG.mjs";
import { t as AdminGuard } from "./AdminGuard-ClFUhYaM.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-CoCgTR3P.mjs";
import { t as RecordDialog } from "./RecordDialog-DAmHS4oE.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-qbUOcRKt.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as Trash2, h as Pencil, m as Plus } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/modalidades-BqofOCoY.js
var import_jsx_runtime = require_jsx_runtime();
var campos = [
	{
		name: "nome",
		label: "Nome",
		required: true,
		maxLength: 80
	},
	{
		name: "descricao",
		label: "Descrição curta",
		maxLength: 200
	},
	{
		name: "o_que_e",
		label: "O que é",
		type: "textarea"
	},
	{
		name: "como_funciona",
		label: "Como funciona uma aula",
		type: "textarea"
	},
	{
		name: "beneficios",
		label: "Benefícios",
		type: "textarea"
	},
	{
		name: "exercicios",
		label: "Exercícios / movimentos",
		type: "textarea"
	},
	{
		name: "video_youtube_url",
		label: "Vídeo do YouTube (URL)",
		maxLength: 500
	},
	{
		name: "galeria",
		label: "Galeria (URLs separadas por vírgula)",
		type: "textarea"
	}
];
function AdminModalidades() {
	const qc = useQueryClient();
	const { data = [], isLoading } = useQuery({
		queryKey: qk.modalidades,
		queryFn: fetchModalidades
	});
	const salvar = useMutation({
		mutationFn: async ({ id, values }) => {
			const { galeria, ...rest } = values;
			const payload = {
				...rest,
				galeria_imagens: String(galeria ?? "").split(",").map((s) => s.trim()).filter(Boolean)
			};
			const { error } = id ? await supabase.from("modalidades").update(payload).eq("id", id) : await supabase.from("modalidades").insert(payload);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Modalidade salva.");
			qc.invalidateQueries({ queryKey: qk.modalidades });
		},
		onError: (e) => toast.error(e.message)
	});
	const excluir = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("modalidades").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Modalidade removida.");
			qc.invalidateQueries({ queryKey: qk.modalidades });
		},
		onError: (e) => toast.error(e.message)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
		eyebrow: "Administração",
		title: "Modalidades",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordDialog, {
			title: "Nova modalidade",
			fields: campos,
			trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Nova"]
			}),
			onSubmit: (values) => salvar.mutateAsync({ values })
		})
	}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" }) : data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhuma modalidade cadastrada." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-2",
		children: data.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "surface-panel flex items-start gap-3 px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xl text-gold-gradient",
					children: m.nome
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "line-clamp-2 text-xs text-muted-foreground",
					children: m.descricao
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordDialog, {
					title: "Editar modalidade",
					fields: campos,
					initial: {
						...m,
						galeria: (m.galeria_imagens ?? []).join(", ")
					},
					trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						"aria-label": "Editar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
					}),
					onSubmit: (values) => salvar.mutateAsync({
						id: m.id,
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
					m.nome,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "Horários e treinos vinculados a esta modalidade também serão removidos." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancelar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: () => excluir.mutate(m.id),
					children: "Excluir"
				})] })] })] })]
			})]
		}, m.id))
	})] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminModalidades, {}) });
export { SplitComponent as component };
