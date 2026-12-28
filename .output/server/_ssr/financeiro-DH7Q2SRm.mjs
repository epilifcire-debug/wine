import { $ as qk, D as fetchContratos, H as fetchPlanos, N as fetchMeuPlano, Q as precoBRL, S as eventoLabel, f as useAuth, j as fetchHistoricoPlanos, nt as statusContrato, rt as statusLabel, y as contratoAtual } from "./router-BOx6tV90.mjs";
import { a as formatDateBR, f as todayISO } from "./format-iArLZJhg.mjs";
import { s as itensPlano } from "./plano-format-DFjygXP3.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-Bo1A9qSt.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { B as Check } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/financeiro-DH7Q2SRm.js
var import_jsx_runtime = require_jsx_runtime();
var statusTone = {
	ativo: "bg-primary/15 text-primary",
	proximo_vencimento: "bg-amber-500/15 text-amber-500",
	vencido: "bg-destructive/15 text-destructive",
	cancelado: "bg-muted text-muted-foreground",
	aguardando_pagamento: "bg-primary/15 text-primary"
};
function MeuPlanoFinanceiro() {
	const { aluno } = useAuth();
	const alunoId = aluno?.id;
	const planoId = aluno?.plano_id;
	const { data: contratos = [], isLoading } = useQuery({
		queryKey: qk.contratos(alunoId),
		queryFn: () => fetchContratos(alunoId),
		enabled: Boolean(alunoId)
	});
	const { data: historico = [] } = useQuery({
		queryKey: qk.historicoPlanos(alunoId),
		queryFn: () => fetchHistoricoPlanos(alunoId),
		enabled: Boolean(alunoId)
	});
	const { data: plano } = useQuery({
		queryKey: [...qk.planos, planoId],
		queryFn: () => fetchMeuPlano(planoId),
		enabled: Boolean(planoId)
	});
	const { data: planos = [] } = useQuery({
		queryKey: qk.planos,
		queryFn: fetchPlanos
	});
	const nomePlano = (id) => planos.find((p) => p.id === id)?.nome ?? "Sem plano";
	const contrato = contratoAtual(contratos);
	const pendente = contratos.find((c) => c.status === "aguardando_pagamento");
	const status = statusContrato(contrato);
	const planoAtivo = Boolean(plano?.ativo && contrato && (status === "ativo" || status === "proximo_vencimento") && contrato.proximo_vencimento && contrato.proximo_vencimento >= todayISO());
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
				eyebrow: "Financeiro",
				title: "Meu plano"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "surface-panel px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "Plano atual"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl text-gold-gradient",
								children: planoAtivo ? plano?.nome : "Sem plano ativo"
							})]
						}), planoAtivo && status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold ${statusTone[status]}`,
							children: statusLabel[status]
						})]
					}),
					pendente && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 border-t border-border pt-3 text-sm",
						"aria-live": "polite",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-semibold text-primary",
								children: [
									nomePlano(pendente.plano_id),
									" · ",
									precoBRL(pendente.valor_centavos)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-foreground",
								children: "Status: Aguardando pagamento"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-muted-foreground",
								children: "Para liberar totalmente o seu plano, por gentileza faça primeiro o pagamento. Procure a administração do Wine Barbell Club."
							})
						]
					}),
					!planoAtivo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Você ainda não tem um plano ativo — 0 aulas disponíveis."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [!pendente && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/planos",
								className: "rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground",
								children: "Escolher plano"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/planos",
								className: "rounded-md border border-border px-3 py-2 text-xs font-semibold text-foreground",
								children: "Comprar Day Use"
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: "Início da vigência"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-foreground",
								children: formatDateBR(contrato?.data_inicio) || "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: "Fim da vigência"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-foreground",
								children: formatDateBR(contrato?.data_fim) || "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: "Próximo vencimento"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-foreground",
								children: formatDateBR(contrato?.proximo_vencimento) || "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: "Valor"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-foreground",
								children: precoBRL(contrato?.valor_centavos ?? plano?.preco_centavos)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: "Limite de aulas"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-foreground",
								children: plano?.acesso_livre ? "Acesso livre" : plano?.ilimitado ? "Ilimitado" : plano?.limite_semanal ? `${plano.limite_semanal}/semana${plano.limite_mensal ? ` · ${plano.limite_mensal}/mês` : ""}` : plano?.limite_mensal ? `${plano.limite_mensal}/mês` : "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: "Forma de pagamento"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-foreground",
								children: plano?.forma_pagamento ?? "—"
							})] })
						]
					}),
					planoAtivo && contrato?.observacao && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-muted-foreground",
						children: contrato.observacao
					})
				]
			}),
			plano?.beneficios && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2",
				children: "Benefícios do plano"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "surface-panel space-y-1 px-5 py-4 text-sm text-muted-foreground",
				children: itensPlano(plano.beneficios).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5 text-primary" }), b]
				}, b))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2",
				children: "Histórico de planos"
			}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" }) : historico.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhuma alteração de plano registrada." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: historico.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "surface-panel px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-primary",
								children: eventoLabel[h.tipo] ?? h.tipo
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: formatDateBR(String(h.created_at))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								nomePlano(h.plano_anterior_id),
								" → ",
								nomePlano(h.plano_novo_id)
							]
						}),
						h.observacao && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: h.observacao
						})
					]
				}, h.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: [
					"Quer mudar de plano?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/planos",
						className: "font-semibold text-primary",
						children: "Ver opções"
					})
				]
			})
		]
	});
}
export { MeuPlanoFinanceiro as component };
