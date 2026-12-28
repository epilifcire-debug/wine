import { i as __toESM } from "../_runtime.mjs";
import { t as WhatsAppButton } from "./WhatsAppButton-Yzay6LK3.mjs";
import { t as useServerFn } from "./useServerFn-C4MBUhiH.mjs";
import { t as Switch } from "./switch-Dd_vT8Ly.mjs";
import { a as SelectTrigger, i as SelectItem, n as Select, o as SelectValue, r as SelectContent, t as RedefinirSenhaButton } from "./select-C-r32UYr.mjs";
import { t as supabase } from "./client-CO4HDJL2.mjs";
import { $ as qk, G as fetchTodosContratos, H as fetchPlanos, Y as mapaContratos, f as useAuth, nt as statusContrato, p as Button, r as Route$21, tt as situacaoRecorrencia } from "./router-D7dXjI5J.mjs";
import { n as listarAlunos, o as relatorioAlunos, r as listarContasSemFicha, s as vincularAlunoConta } from "./admin-users.functions-CMoNBs3b.mjs";
import { a as formatDateBR, d as telefoneValido, p as tratamentoAluno } from "./format-iArLZJhg.mjs";
import { t as AdminGuard } from "./AdminGuard-BUfpdzvZ.mjs";
import { c as DialogTrigger, l as EmptyState, n as Dialog, o as DialogHeader, r as DialogContent, s as DialogTitle, u as PageTitle } from "./AppShell-C2uQ5k9T.mjs";
import { n as somenteCampos, t as RecordDialog } from "./RecordDialog-BeINjmy5.mjs";
import { t as Input } from "./label-CBrCXHTP.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-qbUOcRKt.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { h as Pencil, k as Eye, m as Plus, w as Link2 } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/alunos-BsZwUQh0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function camposAluno(planos) {
	return [...campos, {
		name: "plano_id",
		label: "Plano",
		type: "select",
		options: planos.map((p) => ({
			value: p.id,
			label: p.nome
		}))
	}];
}
var campos = [
	{
		name: "nome",
		label: "Nome completo",
		required: true,
		maxLength: 120
	},
	{
		name: "data_nascimento",
		label: "Data de nascimento",
		type: "date"
	},
	{
		name: "telefone",
		label: "Telefone",
		placeholder: "(99)99999-9999",
		maxLength: 14,
		mask: "telefone"
	},
	{
		name: "email",
		label: "E-mail",
		type: "email",
		maxLength: 255
	},
	{
		name: "genero",
		label: "Gênero",
		type: "select",
		options: [
			{
				value: "masculino",
				label: "Masculino"
			},
			{
				value: "feminino",
				label: "Feminino"
			},
			{
				value: "neutro",
				label: "Neutro"
			}
		]
	},
	{
		name: "endereco",
		label: "Endereço",
		maxLength: 255
	},
	{
		name: "contato_emergencia",
		label: "Contato de emergência",
		maxLength: 255
	},
	{
		name: "observacoes",
		label: "Observações",
		type: "textarea"
	},
	{
		name: "foto_url",
		label: "Foto do aluno",
		type: "image"
	}
];
var FILTROS = [
	{
		value: "todos",
		label: "Todos"
	},
	{
		value: "ativos",
		label: "Com plano ativo"
	},
	{
		value: "sem_plano",
		label: "Sem plano"
	},
	{
		value: "proximo_vencimento",
		label: "Próximos do vencimento"
	},
	{
		value: "vencidos",
		label: "Planos vencidos"
	},
	{
		value: "sem_conta",
		label: "Conta não vinculada"
	}
];
function AdminAlunos() {
	const qc = useQueryClient();
	const { isAdmin } = useAuth();
	const navigate = Route$21.useNavigate();
	const { filtro: filtroUrl, situacao: situacaoUrl } = Route$21.useSearch();
	const situacao = situacaoUrl === "inativos" ? "inativos" : "ativos";
	const setSituacao = (v) => navigate({
		search: (s) => ({
			...s,
			situacao: v === "inativos" ? "inativos" : void 0
		}),
		replace: true
	});
	const [busca, setBusca] = (0, import_react.useState)("");
	const filtro = FILTROS.some((f) => f.value === filtroUrl) ? filtroUrl : "todos";
	const setFiltro = (v) => navigate({
		search: (s) => ({
			...s,
			filtro: v === "todos" ? void 0 : v
		}),
		replace: true
	});
	const [revelado, setRevelado] = (0, import_react.useState)({});
	const carregarAlunos = useServerFn(listarAlunos);
	const { data = [], isLoading, error: erroLista } = useQuery({
		queryKey: ["admin-alunos"],
		queryFn: () => carregarAlunos()
	});
	const { data: planos = [] } = useQuery({
		queryKey: qk.planos,
		queryFn: fetchPlanos
	});
	const { data: contratos = [] } = useQuery({
		queryKey: qk.contratos(),
		queryFn: fetchTodosContratos
	});
	const contratoPorAluno = mapaContratos(contratos);
	const recorrenciaPorAluno = /* @__PURE__ */ new Map();
	for (const c of contratos) {
		if (recorrenciaPorAluno.has(c.aluno_id) || c.status === "cancelado") continue;
		const sit = situacaoRecorrencia(c);
		if (sit) recorrenciaPorAluno.set(c.aluno_id, sit);
	}
	const listarContas = useServerFn(listarContasSemFicha);
	const relatorio = useServerFn(relatorioAlunos);
	const vincular = useServerFn(vincularAlunoConta);
	const { data: contasSemFicha = [] } = useQuery({
		queryKey: ["admin-contas-sem-ficha"],
		queryFn: () => listarContas(),
		enabled: isAdmin
	});
	const { data: numeros } = useQuery({
		queryKey: ["admin-relatorio-alunos"],
		queryFn: () => relatorio(),
		enabled: isAdmin
	});
	const vincularConta = useMutation({
		mutationFn: (v) => vincular({ data: v }),
		onSuccess: () => {
			toast.success("Conta vinculada à ficha.");
			qc.invalidateQueries({ queryKey: qk.alunos });
			qc.invalidateQueries({ queryKey: ["admin-alunos"] });
			qc.invalidateQueries({ queryKey: ["admin-contas-sem-ficha"] });
			qc.invalidateQueries({ queryKey: ["admin-relatorio-alunos"] });
		},
		onError: (e) => toast.error(e?.message ?? "Não foi possível vincular a conta.")
	});
	const planosSelecao = (atual) => planos.filter((p) => p.ativo || p.id === atual);
	const fields = camposAluno(planosSelecao());
	const nomePlano = (id) => planos.find((p) => p.id === id)?.nome ?? null;
	const salvar = useMutation({
		mutationFn: async ({ id, values }) => {
			const { data_nascimento, ...rest } = somenteCampos(values, camposAluno([]));
			const ficha = {
				...rest,
				plano_id: rest.plano_id || null
			};
			let alunoId = id;
			if (id) {
				const { error } = await supabase.from("alunos").update(ficha).eq("id", id);
				if (error) throw error;
			} else {
				const { data, error } = await supabase.from("alunos").insert({
					...ficha,
					whatsapp_optin: telefoneValido(rest.telefone)
				}).select("id").single();
				if (error) throw error;
				alunoId = data.id;
			}
			if (data_nascimento) {
				const { error } = await supabase.from("alunos_sensiveis").upsert({
					aluno_id: alunoId,
					data_nascimento: data_nascimento || null
				}, { onConflict: "aluno_id" });
				if (error) throw error;
			}
		},
		onSuccess: () => {
			toast.success("Ficha salva.");
			qc.invalidateQueries({ queryKey: qk.alunos });
			qc.invalidateQueries({ queryKey: ["admin-alunos"] });
			qc.invalidateQueries({ queryKey: ["admin-relatorio-alunos"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const alterarAtivo = useMutation({
		mutationFn: async ({ id, ativo }) => {
			const { error } = await supabase.from("alunos").update({ ativo }).eq("id", id);
			if (error) throw error;
		},
		onSuccess: (_d, v) => {
			toast.success(v.ativo ? "Ficha reativada." : "Ficha desativada.");
			qc.invalidateQueries({ queryKey: qk.alunos });
			qc.invalidateQueries({ queryKey: ["admin-alunos"] });
			qc.invalidateQueries({ queryKey: ["admin-relatorio-alunos"] });
		},
		onError: () => toast.error("Não foi possível alterar a situação da ficha.")
	});
	async function revelar(alunoId) {
		const { data, error } = await supabase.from("alunos_sensiveis").select("data_nascimento").eq("aluno_id", alunoId).maybeSingle();
		if (error) {
			toast.error("Sem permissão para ver estes dados.");
			return;
		}
		setRevelado((r) => ({
			...r,
			[alunoId]: { nasc: formatDateBR(data?.data_nascimento) }
		}));
		toast.info("Dados exibidos temporariamente nesta tela.");
	}
	function passaFiltro(a) {
		const st = statusContrato(contratoPorAluno.get(a.id));
		const inativa = a.ativo === false;
		if (situacao === "inativos" ? !inativa : inativa) return false;
		switch (filtro) {
			case "ativos": return st === "ativo";
			case "sem_plano": return !a.plano_id && (!st || st === "cancelado");
			case "proximo_vencimento": return st === "proximo_vencimento";
			case "vencidos": return st === "vencido";
			case "sem_conta": return !a.user_id;
			default: return true;
		}
	}
	const totalAtivos = data.filter((a) => a.ativo !== false).length;
	const totalInativos = data.length - totalAtivos;
	const termo = busca.trim().toLowerCase();
	const lista = data.filter((a) => `${a.nome} ${a.email ?? ""} ${a.telefone ?? ""} ${a.codigo_wbc ?? ""}`.toLowerCase().includes(termo)).filter(passaFiltro);
	function rotuloStatus(a) {
		if (a.ativo === false) return "Inativo";
		const st = statusContrato(contratoPorAluno.get(a.id));
		if (!st || st === "cancelado") return "Sem plano";
		if (st === "vencido") return "Plano vencido";
		if (st === "proximo_vencimento") return "Próximo do vencimento";
		return "Ativo";
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
			eyebrow: "Administração",
			title: "Alunos",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordDialog, {
				title: "Novo aluno",
				fields,
				trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Novo"]
				}),
				onSubmit: (values) => salvar.mutateAsync({ values })
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "tablist",
			"aria-label": "Situação das fichas",
			className: "mb-3 grid grid-cols-2 gap-2 sm:w-96",
			children: [[
				"ativos",
				"Ativos",
				totalAtivos
			], [
				"inativos",
				"Inativos",
				totalInativos
			]].map(([valor, rotulo, total]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				role: "tab",
				"aria-selected": situacao === valor,
				onClick: () => setSituacao(valor),
				className: `h-10 rounded-md border px-3 text-sm transition-colors ${situacao === valor ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:border-primary/60"}`,
				children: [
					rotulo,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "opacity-70",
						children: [
							"(",
							total,
							")"
						]
					})
				]
			}, valor))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-col gap-2 sm:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: busca,
				onChange: (e) => setBusca(e.target.value),
				placeholder: "Buscar por ID WBC, nome, telefone ou e-mail…",
				"aria-label": "Buscar aluno"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: filtro,
				onValueChange: (v) => setFiltro(v),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
					className: "sm:w-64",
					"aria-label": "Filtrar alunos",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: FILTROS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: f.value,
					children: f.label
				}, f.value)) })]
			})]
		}),
		isAdmin && numeros && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "surface-panel mb-4 grid grid-cols-2 gap-3 px-4 py-3 text-xs sm:grid-cols-5",
			children: [
				["Fichas ativas", numeros.total],
				["Sem plano", numeros.semPlano],
				["Sem conta vinculada", numeros.semUserId],
				["Contas sem ficha", numeros.contasSemFicha],
				["Duplicidades", numeros.duplicidades]
			].map(([label, valor]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xl text-primary",
				children: valor
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground",
				children: label
			})] }, String(label)))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-2 text-xs text-muted-foreground",
			children: [
				lista.length,
				" aluno(s) exibido(s) de ",
				data.length,
				"."
			]
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" }) : lista.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum aluno cadastrado." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-2",
			children: lista.map((a) => {
				const rev = revelado[a.id];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
					className: "surface-panel px-4 py-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "truncate font-display text-lg text-foreground",
									children: [
										a.nome,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "align-middle text-[10px] uppercase tracking-wide text-primary",
											children: tratamentoAluno(a.genero)
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex flex-wrap items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-full border border-primary/40 px-2 py-0.5 font-mono text-[10px] tracking-wide text-primary",
											children: a.codigo_wbc ?? "sem ID"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground",
											children: rotuloStatus(a)
										}),
										a.id && recorrenciaPorAluno.get(a.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wide ${recorrenciaPorAluno.get(a.id).ativa ? "bg-primary/15 text-primary" : "border border-primary/40 text-primary"}`,
											children: recorrenciaPorAluno.get(a.id).label
										}),
										!a.user_id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-full border border-primary/40 px-2 py-0.5 text-[10px] uppercase tracking-wide text-primary",
											children: "Conta não vinculada"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex min-w-0 items-center gap-2 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "truncate",
										children: [
											a.email ?? "Não informado",
											" · ",
											a.telefone ?? "Não informado"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppButton, {
										telefone: a.telefone,
										nome: a.nome
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1.5 flex flex-wrap gap-x-4 text-[11px] text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Plano:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-primary",
												children: nomePlano(a.plano_id) ?? "Sem plano"
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Cadastro:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-primary",
												children: formatDateBR(a.created_at) || "Não informado"
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Nasc.:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-primary",
												children: rev?.nasc ?? (a.nascimento_mascarado ? "00/00/*****" : "—")
											})
										] })
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex shrink-0 gap-1",
							children: [isAdmin && !a.user_id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									"aria-label": "Vincular conta",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "size-4" })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Vincular conta a ", a.nome] }) }), contasSemFicha.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Nenhuma conta de acesso disponível para vinculação."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								onValueChange: (userId) => vincularConta.mutate({
									alunoId: a.id,
									userId
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Escolha a conta" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: contasSemFicha.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
									value: c.id,
									children: [
										c.nome,
										" — ",
										c.email
									]
								}, c.id)) })]
							})] })] }), a.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										variant: "ghost",
										"aria-label": "Revelar dados",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" })
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Revelar dados sensíveis?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "A data de nascimento é um dado protegido. Exiba somente quando necessário e evite fazê-lo em locais públicos." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancelar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
									onClick: () => revelar(a.id),
									children: "Revelar"
								})] })] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordDialog, {
									title: "Editar aluno",
									fields: camposAluno(planosSelecao(a.plano_id)),
									initial: a,
									trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										variant: "ghost",
										"aria-label": "Editar",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
									}),
									onSubmit: (values) => salvar.mutateAsync({
										id: a.id,
										values
									})
								}),
								a.user_id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedefinirSenhaButton, {
									userId: a.user_id,
									nome: a.nome
								}),
								a.ativo === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 px-1 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: false,
										disabled: alterarAtivo.isPending,
										"aria-label": `Reativar ficha de ${a.nome}`,
										onCheckedChange: () => alterarAtivo.mutate({
											id: a.id,
											ativo: true
										})
									}), "Inativo"]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex cursor-pointer items-center gap-2 px-1 text-xs text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
											checked: true,
											"aria-label": `Desativar ficha de ${a.nome}`
										}), "Ativo"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
									"Desativar a ficha de ",
									a.nome,
									"?"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "O aluno deixa de reservar aulas. O histórico, o plano e o ID WBC ficam guardados. Se ele voltar, é só reativar em Inativos, sem criar conta nova." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancelar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
									onClick: () => alterarAtivo.mutate({
										id: a.id,
										ativo: false
									}),
									children: "Desativar"
								})] })] })] })
							] })]
						})]
					})
				}, a.id);
			})
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminAlunos, {}) });
export { SplitComponent as component };
