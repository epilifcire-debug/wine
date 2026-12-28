import { i as __toESM } from "../_runtime.mjs";
import { t as useServerFn } from "./useServerFn-C4MBUhiH.mjs";
import { i as listarUsuarios } from "./admin-users.functions-B-vz-7LI.mjs";
import { t as supabase } from "./client-CO4HDJL2.mjs";
import { $ as qk, B as fetchPagamentos, D as fetchContratos, H as fetchPlanos, Q as precoBRL, S as eventoLabel, j as fetchHistoricoPlanos, nt as statusContrato, p as Button, rt as statusLabel, tt as situacaoRecorrencia, w as fetchAlunos } from "./router-BOx6tV90.mjs";
import { a as formatDateBR } from "./format-iArLZJhg.mjs";
import { t as AdminGuard } from "./AdminGuard-BYAlL3N8.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-Bo1A9qSt.mjs";
import { t as Input } from "./label-CBrCXHTP.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-qbUOcRKt.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
// node_modules/.nitro/vite/services/ssr/assets/financeiro-6mx5gT_X.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DayUsesPendentes() {
	const qc = useQueryClient();
	const { data = [] } = useQuery({
		queryKey: ["day-uses-admin"],
		queryFn: async () => {
			const { data, error } = await supabase.from("day_uses").select("id, status, valor_centavos, validade, created_at, alunos(nome, ativo)").in("status", ["aguardando_pagamento", "disponivel"]).order("created_at", { ascending: false });
			if (error) throw error;
			return (data ?? []).filter((d) => d.alunos?.ativo !== false);
		}
	});
	const atualizar = useMutation({
		mutationFn: async ({ id, status }) => {
			const { error } = await supabase.from("day_uses").update({ status }).eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Day Use atualizado.");
			qc.invalidateQueries({ queryKey: ["day-uses-admin"] });
		},
		onError: (e) => toast.error(e.message)
	});
	if (data.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "surface-panel mb-4 px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "eyebrow mb-2",
			children: "Day Use"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-2",
			children: data.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center justify-between gap-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 flex-1 truncate text-foreground",
						children: [d.alunos?.nome ?? "Aluno", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "ml-2 text-xs text-muted-foreground",
							children: [precoBRL(d.valor_centavos), d.validade ? ` · vale até ${formatDateBR(d.validade)}` : ""]
						})]
					}),
					d.status === "aguardando_pagamento" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						onClick: () => atualizar.mutate({
							id: d.id,
							status: "disponivel"
						}),
						children: "Confirmar pagamento"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-semibold text-primary",
						children: "Disponível"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "ghost",
						onClick: () => atualizar.mutate({
							id: d.id,
							status: "cancelado"
						}),
						children: "Cancelar"
					})
				]
			}, d.id))
		})]
	});
}
function AdminFinanceiro() {
	const qc = useQueryClient();
	const [busca, setBusca] = (0, import_react.useState)("");
	const [alunoId, setAlunoId] = (0, import_react.useState)(null);
	const [confirmarPagamento, setConfirmarPagamento] = (0, import_react.useState)(null);
	const { data: alunos = [] } = useQuery({
		queryKey: qk.alunos,
		queryFn: fetchAlunos
	});
	const { data: planos = [] } = useQuery({
		queryKey: qk.planos,
		queryFn: fetchPlanos
	});
	const { data: contratos = [] } = useQuery({
		queryKey: qk.contratos(alunoId ?? void 0),
		queryFn: () => fetchContratos(alunoId ?? void 0),
		enabled: Boolean(alunoId)
	});
	const { data: historico = [] } = useQuery({
		queryKey: qk.historicoPlanos(alunoId ?? void 0),
		queryFn: () => fetchHistoricoPlanos(alunoId ?? void 0),
		enabled: Boolean(alunoId)
	});
	const { data: pagamentos = [] } = useQuery({
		queryKey: qk.pagamentos(alunoId ?? void 0),
		queryFn: () => fetchPagamentos(alunoId ?? void 0),
		enabled: Boolean(alunoId)
	});
	const recorrencia = useMutation({
		mutationFn: async ({ contrato, ativa }) => {
			const { error } = await supabase.rpc("definir_recorrencia", {
				p_aluno_plano_id: contrato.id,
				p_ativa: ativa
			});
			if (error) throw error;
			return ativa;
		},
		onSuccess: async (ativa) => {
			await Promise.all([qc.invalidateQueries({ queryKey: qk.contratos(alunoId ?? void 0) }), qc.invalidateQueries({ queryKey: qk.contratos() })]);
			toast.success(ativa ? "Recorrência no cartão ativada." : "Recorrência desativada.");
		},
		onError: (e) => toast.error(e.message)
	});
	const pagar = useMutation({
		mutationFn: async (contrato) => {
			const { error } = await supabase.rpc("registrar_pagamento_presencial", { p_aluno_plano_id: contrato.id });
			if (error) {
				if (/PAYMENT_ALREADY_REGISTERED/.test(error.message)) throw new Error("Pagamento já registrado para esta mensalidade.");
				if (/PAYMENT_NOT_PENDING/.test(error.message)) throw new Error("Esta mensalidade não está aguardando pagamento.");
				throw error;
			}
		},
		onSuccess: async () => {
			setConfirmarPagamento(null);
			await Promise.all([
				qc.invalidateQueries({ queryKey: qk.contratos(alunoId ?? void 0) }),
				qc.invalidateQueries({ queryKey: qk.pagamentos(alunoId ?? void 0) }),
				qc.invalidateQueries({ queryKey: qk.historicoPlanos(alunoId ?? void 0) }),
				qc.invalidateQueries({ queryKey: qk.alunos }),
				qc.invalidateQueries({ queryKey: ["admin-alunos"] }),
				qc.invalidateQueries({ queryKey: qk.planos }),
				qc.invalidateQueries({ queryKey: qk.reservas })
			]);
			toast.success("Pagamento registrado e plano liberado.");
		},
		onError: (e) => toast.error(e.message)
	});
	const nomePlano = (id) => planos.find((p) => p.id === id)?.nome ?? "Sem plano";
	const listarContas = useServerFn(listarUsuarios);
	const { data: contas = [] } = useQuery({
		queryKey: ["admin-usuarios"],
		queryFn: () => listarContas(),
		enabled: Boolean(alunoId)
	});
	const nomeConta = (id) => {
		if (!id) return "—";
		if (contas.length === 0) return "…";
		const c = contas.find((u) => u.id === id);
		return c ? c.nome || c.email || "Conta sem nome" : "Conta removida";
	};
	const lista = alunos.filter((a) => a.ativo !== false).filter((a) => `${a.nome} ${a.email ?? ""} ${a.codigo_wbc ?? ""} ${a.telefone ?? ""}`.toLowerCase().includes(busca.toLowerCase()));
	const aluno = alunos.find((a) => a.id === alunoId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
			eyebrow: "Administração",
			title: "Financeiro"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayUsesPendentes, {}),
		!alunoId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				placeholder: "Buscar aluno…",
				value: busca,
				onChange: (e) => setBusca(e.target.value)
			}), lista.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum aluno encontrado." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: lista.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setAlunoId(a.id),
					className: "surface-panel flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:border-primary/60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm font-semibold text-foreground",
						children: [
							a.nome,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: a.codigo_wbc
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-primary",
						children: nomePlano(a.plano_id)
					})]
				}, a.id))
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Aluno"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl text-foreground",
							children: aluno?.nome
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: ["ID ", aluno?.codigo_wbc ?? "—"]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => setAlunoId(null),
						children: "Trocar"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: ["Último pagamento: ", pagamentos[0] ? formatDateBR(pagamentos[0].pago_em) : "Nenhum registrado"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow mb-2",
					children: "Contratos"
				}), contratos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum contrato registrado para este aluno." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: contratos.map((c) => {
						const st = statusContrato(c);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "surface-panel px-4 py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold text-foreground",
											children: c.planos?.nome ?? nomePlano(c.plano_id)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: [
												"Vigência: ",
												formatDateBR(c.data_inicio),
												" →",
												" ",
												formatDateBR(c.data_fim) || "—"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [
												"Vencimento: ",
												formatDateBR(c.proximo_vencimento) || "—",
												" ·",
												" ",
												precoBRL(c.valor_centavos)
											]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex shrink-0 items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-md bg-primary/15 px-2 py-1 text-[11px] font-semibold text-primary",
											children: statusLabel[st]
										}), c.status === "aguardando_pagamento" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											onClick: () => setConfirmarPagamento(c),
											children: "Confirmar pagamento presencial"
										})]
									})]
								}),
								c.status !== "cancelado" && (c.recorrencia_solicitada || c.recorrencia_ativa) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs font-semibold ${c.recorrencia_ativa ? "text-primary" : "text-muted-foreground"}`,
										children: situacaoRecorrencia(c)?.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: c.recorrencia_ativa ? "outline" : "default",
										disabled: recorrencia.isPending,
										onClick: () => recorrencia.mutate({
											contrato: c,
											ativa: !c.recorrencia_ativa
										}),
										children: c.recorrencia_ativa ? "Desativar recorrência" : "Ativar recorrência"
									})]
								}),
								c.observacao && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs text-muted-foreground",
									children: c.observacao
								})
							]
						}, c.id);
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow mb-2",
					children: "Histórico financeiro"
				}), pagamentos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum pagamento registrado." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: pagamentos.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "surface-panel px-4 py-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-semibold text-foreground",
							children: [
								formatDateBR(p.pago_em),
								" · ",
								nomePlano(p.plano_id),
								" · ",
								precoBRL(p.valor_centavos)
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-muted-foreground",
							children: [
								p.forma_pagamento === "presencial" ? "Presencial" : p.forma_pagamento,
								" · ",
								p.status === "pago" ? "Pago" : p.status,
								" · Registrado por: ",
								nomeConta(p.registrado_por)
							]
						})]
					}, p.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
					open: Boolean(confirmarPagamento),
					onOpenChange: (open) => !open && setConfirmarPagamento(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Confirmar pagamento da mensalidade?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Aluno: ", aluno?.nome] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["ID: ", aluno?.codigo_wbc ?? "—"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Plano: ", nomePlano(confirmarPagamento?.plano_id)] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Valor: ", precoBRL(confirmarPagamento?.valor_centavos)] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Forma: Presencial" })
							]
						})
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
						disabled: pagar.isPending,
						children: "Cancelar"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
						disabled: pagar.isPending,
						onClick: (event) => {
							event.preventDefault();
							if (confirmarPagamento) pagar.mutate(confirmarPagamento);
						},
						children: "Confirmar pagamento"
					})] })] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow mb-2",
					children: "Histórico de planos"
				}), historico.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhuma alteração registrada." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: historico.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "surface-panel px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-primary",
								children: eventoLabel[h.tipo] ?? h.tipo
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: formatDateBR(String(h.created_at))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								nomePlano(h.plano_anterior_id),
								" → ",
								nomePlano(h.plano_novo_id)
							]
						})]
					}, h.id))
				})] })
			]
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminFinanceiro, {}) });
export { SplitComponent as component };
