import { t as WhatsAppButton } from "./WhatsAppButton-NtepmOfl.mjs";
import { t as supabase } from "./client-Dp2CVmuw.mjs";
import { D as fetchEventos, O as fetchEventosOcupacao, Q as qk, i as EventoImagem, p as Button } from "./router-BMgBcPgx.mjs";
import { a as formatDateBR, f as todayISO, l as maskTelefone, s as formatHora } from "./format-iArLZJhg.mjs";
import { t as AdminGuard } from "./AdminGuard-C-wa0iYm.mjs";
import { c as DialogTrigger, i as DialogDescription, l as EmptyState, n as Dialog, o as DialogHeader, r as DialogContent, s as DialogTitle, u as PageTitle } from "./AppShell-DPLTSpyR.mjs";
import { t as RecordDialog } from "./RecordDialog-fE6l5XeK.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-qbUOcRKt.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { A as EyeOff, c as Trash2, h as Pencil, k as Eye, m as Plus, r as Users, t as X } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/eventos-B217NWIH.js
var import_jsx_runtime = require_jsx_runtime();
var campos = [
	{
		name: "titulo",
		label: "Título",
		required: true,
		maxLength: 120
	},
	{
		name: "imagem_url",
		label: "Imagem do evento",
		type: "image"
	},
	{
		name: "data",
		label: "Data",
		type: "date",
		required: true
	},
	{
		name: "horario",
		label: "Horário",
		type: "time"
	},
	{
		name: "local",
		label: "Local",
		maxLength: 160
	},
	{
		name: "limite_vagas",
		label: "Limite de vagas",
		type: "number",
		required: true,
		hint: "Quantos alunos podem se inscrever neste evento."
	},
	{
		name: "inscricoes_abertas",
		label: "Inscrições",
		type: "select",
		options: [{
			value: "sim",
			label: "Abertas"
		}, {
			value: "nao",
			label: "Encerradas"
		}]
	},
	{
		name: "descricao",
		label: "Descrição",
		type: "textarea"
	},
	{
		name: "informacoes",
		label: "Informações adicionais",
		type: "textarea"
	}
];
function AdminEventos() {
	const qc = useQueryClient();
	const { data = [], isLoading } = useQuery({
		queryKey: qk.eventos,
		queryFn: fetchEventos
	});
	const { data: ocupacao } = useQuery({
		queryKey: qk.eventosOcupacao,
		queryFn: fetchEventosOcupacao
	});
	const hoje = todayISO();
	const salvar = useMutation({
		mutationFn: async ({ id, values }) => {
			const payload = {
				titulo: values.titulo,
				imagem_url: values.imagem_url || null,
				data: values.data,
				horario: values.horario || null,
				local: values.local || null,
				descricao: values.descricao || null,
				informacoes: values.informacoes || null,
				limite_vagas: Math.max(1, Number(values.limite_vagas) || 1),
				inscricoes_abertas: values.inscricoes_abertas !== "nao"
			};
			const { error } = id ? await supabase.from("eventos").update(payload).eq("id", id) : await supabase.from("eventos").insert(payload);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Evento salvo.");
			qc.invalidateQueries({ queryKey: qk.eventos });
		},
		onError: (e) => toast.error(e.message)
	});
	const publicar = useMutation({
		mutationFn: async ({ id, publicado }) => {
			const { error } = await supabase.from("eventos").update({ publicado }).eq("id", id);
			if (error) throw error;
		},
		onSuccess: (_d, v) => {
			toast.success(v.publicado ? "Evento publicado." : "Evento despublicado.");
			qc.invalidateQueries({ queryKey: qk.eventos });
		},
		onError: (e) => toast.error(e.message)
	});
	const excluir = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("eventos").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Evento removido.");
			qc.invalidateQueries({ queryKey: qk.eventos });
		},
		onError: (e) => toast.error(e.message)
	});
	function initialDe(e) {
		return {
			titulo: e.titulo,
			imagem_url: e.imagem_url ?? "",
			data: e.data?.slice(0, 10) ?? "",
			horario: e.horario?.slice(0, 5) ?? "",
			local: e.local ?? "",
			descricao: e.descricao ?? "",
			informacoes: e.informacoes ?? "",
			limite_vagas: e.limite_vagas ?? "",
			inscricoes_abertas: e.inscricoes_abertas === false ? "nao" : "sim"
		};
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
		eyebrow: "Administração",
		title: "Eventos",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordDialog, {
			title: "Novo evento",
			fields: campos,
			initial: {
				limite_vagas: 20,
				inscricoes_abertas: "sim"
			},
			trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Novo"]
			}),
			onSubmit: (values) => salvar.mutateAsync({ values })
		})
	}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" }) : data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum evento cadastrado." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-3",
		children: data.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "surface-panel overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventoImagem, {
				path: e.imagem_url,
				alt: `Imagem do evento ${e.titulo}`
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xl leading-none text-gold-gradient",
							children: e.titulo
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								formatDateBR(e.data),
								e.horario ? ` · ${formatHora(e.horario)}` : "",
								e.local ? ` · ${e.local}` : ""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1.5 flex gap-2 text-[10px] font-medium tracking-wide uppercase",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: e.publicado ? "text-primary" : "text-muted-foreground",
									children: e.publicado ? "Publicado" : "Rascunho"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: e.data >= hoje ? "Próximo" : "Anterior"
								}),
								e.inscricoes_abertas === false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Inscrições encerradas"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InscritosDialog, {
							evento: e,
							inscritos: ocupacao?.get(e.id) ?? 0
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "icon",
							variant: "ghost",
							"aria-label": e.publicado ? "Despublicar" : "Publicar",
							onClick: () => publicar.mutate({
								id: e.id,
								publicado: !e.publicado
							}),
							children: e.publicado ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordDialog, {
							title: "Editar evento",
							fields: campos,
							initial: initialDe(e),
							trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								"aria-label": "Editar",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
							}),
							onSubmit: (values) => salvar.mutateAsync({
								id: e.id,
								values
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								"aria-label": "Excluir",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
							"Excluir ",
							e.titulo,
							"?"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "Esta ação não pode ser desfeita." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancelar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
							onClick: () => excluir.mutate(e.id),
							children: "Excluir"
						})] })] })] })
					]
				})]
			})]
		}, e.id))
	})] });
}
/** Contador de vagas + lista de inscritos (o admin pode remover uma inscrição). */
function InscritosDialog({ evento, inscritos }) {
	const qc = useQueryClient();
	const { data = [], isLoading } = useQuery({
		queryKey: ["evento-inscritos", evento.id],
		queryFn: async () => {
			const { data, error } = await supabase.from("evento_inscricoes").select("id, created_at, alunos(nome, telefone, codigo_wbc)").eq("evento_id", evento.id).eq("status", "confirmada").order("created_at", { ascending: true });
			if (error) throw error;
			return data ?? [];
		}
	});
	const remover = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("evento_inscricoes").update({ status: "cancelada" }).eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Inscrição removida.");
			qc.invalidateQueries({ queryKey: ["evento-inscritos", evento.id] });
			qc.invalidateQueries({ queryKey: qk.eventosOcupacao });
		},
		onError: () => toast.error("Não foi possível remover a inscrição.")
	});
	const limite = evento.limite_vagas ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "mt-2 flex items-center gap-1.5 text-xs text-primary underline-offset-2 hover:underline",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-3.5" }), limite != null ? `${inscritos}/${limite} inscritos` : `${inscritos} inscritos · sem limite`]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
		className: "max-h-[85vh] overflow-y-auto",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
			className: "font-display text-2xl",
			children: ["Inscritos · ", evento.titulo]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: limite != null ? `${inscritos} de ${limite} vagas preenchidas.` : `${inscritos} inscritos. Defina um limite de vagas em Editar.` })] }), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Carregando…"
		}) : data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Ninguém inscrito ainda."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "space-y-2",
			children: data.map((i, n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-3 rounded-md border border-border px-3 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "w-6 text-right font-mono text-xs text-muted-foreground",
						children: n + 1
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm text-foreground",
							children: i.alunos?.nome ?? "Aluno"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [i.alunos?.codigo_wbc ?? "sem ID", i.alunos?.telefone ? ` · ${maskTelefone(i.alunos.telefone)}` : ""]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppButton, {
						telefone: i.alunos?.telefone,
						nome: i.alunos?.nome
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						"aria-label": `Remover inscrição de ${i.alunos?.nome ?? "aluno"}`,
						disabled: remover.isPending,
						onClick: () => remover.mutate(i.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})
				]
			}, i.id))
		})]
	})] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminEventos, {}) });
export { SplitComponent as component };
