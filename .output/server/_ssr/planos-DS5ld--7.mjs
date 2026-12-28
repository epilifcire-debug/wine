import { t as supabase } from "./client-CO4HDJL2.mjs";
import { $ as qk, H as fetchPlanos, L as fetchModalidades, p as Button } from "./router-BOx6tV90.mjs";
import { t as DIAS_SEMANA } from "./plano-format-DFjygXP3.mjs";
import { t as AdminGuard } from "./AdminGuard-BYAlL3N8.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-Bo1A9qSt.mjs";
import { t as RecordDialog } from "./RecordDialog-CSt04c5H.mjs";
import { t as PlanoDetails } from "./PlanoDetails-D5KmXjNu.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-qbUOcRKt.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as Trash2, h as Pencil, m as Plus } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/planos-DS5ld--7.js
var import_jsx_runtime = require_jsx_runtime();
var camposBase = [
	{
		name: "nome",
		label: "Nome do plano",
		required: true,
		maxLength: 80
	},
	{
		name: "descricao",
		label: "Descrição",
		type: "textarea"
	},
	{
		name: "preco",
		label: "Valor (R$)",
		type: "number"
	},
	{
		name: "preco_recorrencia",
		label: "Valor da recorrência (R$)",
		type: "number",
		hint: "Só para trimestrais com desconto na renovação. Deixe 0 nos demais."
	},
	{
		name: "forma_pagamento",
		label: "Forma de pagamento",
		placeholder: "PIX, cartão, dinheiro…",
		maxLength: 60
	},
	{
		name: "tipo",
		label: "Tipo",
		type: "select",
		options: [{
			value: "recorrente",
			label: "Recorrente (mensal/trimestral)"
		}, {
			value: "avulso",
			label: "Avulso (drop-in / evento)"
		}]
	},
	{
		name: "duracao_meses",
		label: "Duração em meses (0 = avulso)",
		type: "number"
	},
	{
		name: "limite_semanal",
		label: "Limite de aulas por semana (vazio = ilimitado)",
		type: "number"
	},
	{
		name: "limite_mensal",
		label: "Limite de aulas por mês (vazio = não se aplica)",
		type: "number"
	},
	{
		name: "ilimitado",
		label: "Aulas ilimitadas (ignora limite semanal e mensal)",
		type: "select",
		options: [{
			value: "nao",
			label: "Não"
		}, {
			value: "sim",
			label: "Sim"
		}]
	},
	{
		name: "dias_permitidos",
		label: "Dias liberados",
		type: "checkboxes",
		options: DIAS_SEMANA,
		hint: "Dias com reserva de aula. Nenhum marcado = todos os dias."
	},
	{
		name: "dias_acesso_livre",
		label: "Dias de acesso livre (sem reserva de aula)",
		type: "checkboxes",
		options: DIAS_SEMANA,
		hint: "Ex.: Flagship = sábado, para treino de força. Nesses dias o aluno não reserva aulas."
	},
	{
		name: "acesso_livre",
		label: "Acesso livre",
		type: "select",
		options: [{
			value: "nao",
			label: "Não"
		}, {
			value: "sim",
			label: "Sim"
		}]
	},
	{
		name: "regras_acesso",
		label: "Regras de acesso",
		type: "textarea",
		placeholder: "Ex.: segunda a quinta-feira."
	},
	{
		name: "beneficios",
		label: "Benefícios",
		type: "textarea",
		placeholder: "Separe por ponto e vírgula."
	},
	{
		name: "ordem",
		label: "Ordem de exibição",
		type: "number"
	},
	{
		name: "ativo",
		label: "Status",
		type: "select",
		options: [{
			value: "sim",
			label: "Ativo"
		}, {
			value: "nao",
			label: "Inativo"
		}]
	}
];
function AdminPlanos() {
	const qc = useQueryClient();
	const { data = [], isLoading } = useQuery({
		queryKey: qk.planos,
		queryFn: fetchPlanos
	});
	const { data: modalidades = [] } = useQuery({
		queryKey: qk.modalidades,
		queryFn: fetchModalidades
	});
	const campos = [
		...camposBase.slice(0, camposBase.findIndex((f) => f.name === "acesso_livre")),
		{
			name: "modalidades_permitidas",
			label: "Turmas liberadas",
			type: "checkboxes",
			options: modalidades.map((m) => ({
				value: m.id,
				label: m.nome
			})),
			hint: "Nenhuma marcada = todas as turmas. Ex.: Domingueira só a turma Domingueira."
		},
		...camposBase.slice(camposBase.findIndex((f) => f.name === "acesso_livre"))
	];
	const salvar = useMutation({
		mutationFn: async ({ id, values }) => {
			const payload = {
				nome: values.nome,
				descricao: values.descricao || null,
				limite_semanal: Number(values.limite_semanal) > 0 ? Number(values.limite_semanal) : null,
				limite_mensal: Number(values.limite_mensal) > 0 ? Number(values.limite_mensal) : null,
				preco_centavos: Math.round(Number(values.preco || 0) * 100),
				forma_pagamento: values.forma_pagamento || "PIX",
				duracao_meses: Number(values.duracao_meses || 0),
				acesso_livre: values.acesso_livre === "sim",
				ilimitado: values.ilimitado === "sim",
				beneficios: values.beneficios || null,
				regras_acesso: values.regras_acesso || null,
				tipo: values.tipo === "avulso" ? "avulso" : "recorrente",
				ordem: Number(values.ordem || 0),
				ativo: values.ativo !== "nao",
				preco_recorrencia_centavos: Number(values.preco_recorrencia) > 0 ? Math.round(Number(values.preco_recorrencia) * 100) : null,
				dias_permitidos: Array.isArray(values.dias_permitidos) && values.dias_permitidos.length > 0 ? values.dias_permitidos.map(Number).sort() : null,
				dias_acesso_livre: Array.isArray(values.dias_acesso_livre) && values.dias_acesso_livre.length > 0 ? values.dias_acesso_livre.map(Number).sort() : null,
				modalidades_permitidas: Array.isArray(values.modalidades_permitidas) && values.modalidades_permitidas.length > 0 ? values.modalidades_permitidas : null
			};
			const { error } = id ? await supabase.from("planos").update(payload).eq("id", id) : await supabase.from("planos").insert(payload);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Plano salvo.");
			qc.invalidateQueries({ queryKey: qk.planos });
			qc.invalidateQueries({ queryKey: qk.alunos });
		},
		onError: (e) => toast.error(e.message)
	});
	const excluir = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("planos").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Plano removido.");
			qc.invalidateQueries({ queryKey: qk.planos });
		},
		onError: (e) => toast.error(e.message)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
		eyebrow: "Administração",
		title: "Planos",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordDialog, {
			title: "Novo plano",
			fields: campos,
			initial: {
				ativo: "sim",
				ilimitado: "nao",
				ordem: 0,
				tipo: "recorrente",
				acesso_livre: "nao",
				forma_pagamento: "PIX",
				duracao_meses: 1
			},
			trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Novo"]
			}),
			onSubmit: (values) => salvar.mutateAsync({ values })
		})
	}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" }) : data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum plano cadastrado." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-2",
		children: data.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "surface-panel flex items-start gap-3 px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-w-0 flex-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlanoDetails, {
					plano: p,
					mostrarStatus: true
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordDialog, {
					title: "Editar plano",
					fields: campos,
					initial: {
						...p,
						preco: (p.preco_centavos ?? 0) / 100,
						preco_recorrencia: (p.preco_recorrencia_centavos ?? 0) / 100,
						dias_permitidos: (p.dias_permitidos ?? []).map(String),
						dias_acesso_livre: (p.dias_acesso_livre ?? []).map(String),
						modalidades_permitidas: p.modalidades_permitidas ?? [],
						acesso_livre: p.acesso_livre ? "sim" : "nao",
						ilimitado: p.ilimitado ? "sim" : "nao",
						ativo: p.ativo ? "sim" : "nao"
					},
					trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						"aria-label": "Editar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
					}),
					onSubmit: (values) => salvar.mutateAsync({
						id: p.id,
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
					p.nome,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "Alunos vinculados a este plano ficarão sem plano definido." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancelar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: () => excluir.mutate(p.id),
					children: "Excluir"
				})] })] })] })]
			})]
		}, p.id))
	})] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminPlanos, {}) });
export { SplitComponent as component };
