import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-Dp2CVmuw.mjs";
import { $ as qk, D as fetchContratos, H as fetchPlanos, Q as precoBRL, f as useAuth, nt as statusContrato, p as Button, tt as situacaoRecorrencia } from "./router-2weM5sJw.mjs";
import "./booking-_8CB_gHB.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-qbUOcRKt.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-Cvchw9Yb.mjs";
import { t as PlanoDetails } from "./PlanoDetails-DyVXnhdN.mjs";
import { a as formatDateBR, f as todayISO } from "./format-iArLZJhg.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
// node_modules/.nitro/vite/services/ssr/assets/planos-BxLnNYwi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS_DAY_USE = {
	aguardando_pagamento: "Aguardando pagamento",
	disponivel: "Disponível",
	reservado: "Reservado em uma aula",
	utilizado: "Utilizado",
	vencido: "Vencido",
	cancelado: "Cancelado"
};
function PlanosAluno() {
	const { aluno, isAdmin, refresh } = useAuth();
	const meuPlanoId = aluno?.plano_id ?? void 0;
	const qc = useQueryClient();
	const [confirmar, setConfirmar] = (0, import_react.useState)(null);
	const [querRecorrencia, setQuerRecorrencia] = (0, import_react.useState)(false);
	const { data: contratos = [] } = useQuery({
		queryKey: qk.contratos(aluno?.id),
		queryFn: () => fetchContratos(aluno?.id),
		enabled: Boolean(aluno?.id),
		refetchInterval: 15e3
	});
	const pendente = contratos.find((c) => c.status === "aguardando_pagamento");
	const vigente = contratos.find((c) => c.plano_id === meuPlanoId && (statusContrato(c) === "ativo" || statusContrato(c) === "proximo_vencimento") && Boolean(c.proximo_vencimento && c.proximo_vencimento >= todayISO()));
	const aderir = useMutation({
		mutationFn: async ({ plano, recorrencia }) => {
			const { data: contratoId, error } = await supabase.rpc("ativar_plano", { p_plano_id: plano.id });
			if (error) {
				if (/PLAN_NOT_AVAILABLE/.test(error.message)) throw new Error("Este plano não está disponível no momento.");
				if (/NO_STUDENT_RECORD/.test(error.message)) throw new Error("Não foi possível localizar sua ficha de aluno.");
				throw error;
			}
			if (contratoId) {
				const { error: recErr } = await supabase.rpc("solicitar_recorrencia", {
					p_aluno_plano_id: contratoId,
					p_solicitar: recorrencia
				});
				if (recErr) throw new Error("Plano selecionado, mas não foi possível registrar a recorrência. Fale com a administração.");
			}
		},
		onSuccess: async () => {
			await refresh();
			await qc.invalidateQueries({ queryKey: qk.contratos(aluno?.id) });
			qc.invalidateQueries({ queryKey: qk.planos });
			qc.invalidateQueries({ queryKey: qk.reservas });
			toast.success("Plano selecionado com sucesso. Para liberar totalmente o seu plano, por gentileza realize primeiro o pagamento. Procure a administração do Wine Barbell Club para realizar/confirmar o pagamento.", { duration: 9e3 });
		},
		onError: (e) => toast.error(e.message)
	});
	const { data: planos = [], isLoading } = useQuery({
		queryKey: qk.planos,
		queryFn: fetchPlanos
	});
	const ativos = planos.filter((p) => p.ativo);
	const recorrentes = ativos.filter((p) => p.tipo !== "avulso");
	const avulsos = ativos.filter((p) => p.tipo === "avulso");
	const { data: dayUses = [] } = useQuery({
		queryKey: [
			"day-uses",
			"lista",
			aluno?.id
		],
		enabled: Boolean(aluno?.id),
		queryFn: async () => {
			const { data, error } = await supabase.from("day_uses").select("id, status, validade, valor_centavos, created_at").order("created_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const disponiveis = dayUses.filter((d) => d.status === "disponivel").length;
	const aguardando = dayUses.filter((d) => d.status === "aguardando_pagamento").length;
	const comprarDayUse = useMutation({
		mutationFn: async (plano) => {
			const { error } = await supabase.rpc("comprar_day_use", { p_plano_id: plano.id });
			if (error) {
				if (/PLAN_NOT_AVAILABLE/.test(error.message)) throw new Error("Este Day Use não está disponível no momento.");
				throw error;
			}
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["day-uses"] });
			toast.success("Day Use solicitado! Assim que o pagamento for confirmado ele fica disponível.");
		},
		onError: (e) => toast.error(e.message)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
			eyebrow: "Escolha seu ritmo",
			title: "Planos"
		}),
		pendente && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "surface-panel mb-4 px-4 py-4",
			"aria-live": "polite",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Plano selecionado · Aguardando pagamento"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-display text-xl text-foreground",
					children: pendente.planos?.nome ?? planos.find((p) => p.id === pendente.plano_id)?.nome
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-primary",
					children: precoBRL(pendente.valor_centavos)
				}),
				situacaoRecorrencia(pendente) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs font-semibold text-primary",
					children: situacaoRecorrencia(pendente).label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Para liberar totalmente o seu plano, por gentileza faça primeiro o pagamento. Procure a administração do Wine Barbell Club para realizar/confirmar o pagamento."
				})
			]
		}),
		vigente && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "surface-panel mb-4 px-4 py-4",
			"aria-live": "polite",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Plano ativo"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-display text-xl text-foreground",
					children: vigente.planos?.nome
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Início: ",
						formatDateBR(vigente.data_inicio),
						" · Vencimento: ",
						formatDateBR(vigente.proximo_vencimento)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-primary",
					children: precoBRL(vigente.valor_centavos)
				}),
				situacaoRecorrencia(vigente) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs font-semibold text-primary",
					children: situacaoRecorrencia(vigente).label
				})
			]
		}),
		!isAdmin && !meuPlanoId && !pendente && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "surface-panel mb-4 px-4 py-3 text-sm text-muted-foreground",
			children: "Você ainda não possui um plano ativo. Escolha um plano para poder reservar suas aulas."
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando planos…" }) : ativos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum plano disponível no momento." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 sm:grid-cols-2",
			children: recorrentes.map((p) => {
				const atual = p.id === meuPlanoId;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: `surface-panel flex flex-col px-4 py-4 ${atual || pendente?.plano_id === p.id ? "ring-1 ring-primary" : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlanoDetails, {
						plano: p,
						atual
					}), !isAdmin && aluno?.id && !atual && pendente?.plano_id !== p.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-auto w-full",
						disabled: aderir.isPending,
						onClick: () => {
							setQuerRecorrencia(false);
							setConfirmar(p);
						},
						children: meuPlanoId ? "Mudar para este plano" : "Escolher este plano"
					})]
				}, p.id);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
			open: Boolean(confirmar),
			onOpenChange: (o) => !o && setConfirmar(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Selecionar o plano ",
					confirmar?.nome,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [precoBRL(confirmar?.preco_centavos), " · O plano ficará aguardando pagamento. Procure a administração do Wine Barbell Club para confirmar o pagamento antes de reservar aulas."] })] }),
				confirmar?.preco_recorrencia_centavos ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex cursor-pointer items-start gap-3 rounded-md border border-border px-3 py-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						className: "mt-0.5 accent-[var(--primary)]",
						checked: querRecorrencia,
						onChange: (e) => setQuerRecorrencia(e.target.checked)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium text-foreground",
						children: "Deixar recorrente no cartão de crédito"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block text-xs text-muted-foreground",
						children: [
							"Renovação por ",
							precoBRL(confirmar.preco_recorrencia_centavos),
							". A administração ativa a recorrência depois de configurar a cobrança."
						]
					})] })]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Voltar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: () => {
						if (confirmar) aderir.mutate({
							plano: confirmar,
							recorrencia: querRecorrencia
						});
						setConfirmar(null);
					},
					children: "Selecionar plano"
				})] })
			] })
		}),
		avulsos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl text-foreground",
					children: "Day Use"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: [
						"Aula avulsa, sem plano. Você tem ",
						disponiveis,
						" disponível(is)",
						aguardando > 0 ? ` e ${aguardando} aguardando pagamento` : "",
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid gap-3 sm:grid-cols-2",
					children: avulsos.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "surface-panel px-4 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlanoDetails, { plano: p }), !isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							className: "mt-4 w-full",
							disabled: comprarDayUse.isPending,
							onClick: () => comprarDayUse.mutate(p),
							children: "Comprar Day Use"
						})]
					}, p.id))
				}),
				dayUses.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-1 text-xs text-muted-foreground",
					children: dayUses.slice(0, 6).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: precoBRL(d.valor_centavos) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: STATUS_DAY_USE[d.status] ?? d.status })]
					}, d.id))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-sm text-muted-foreground",
			children: "A liberação de um plano novo ou renovação acontece após a confirmação do pagamento pela administração."
		})
	] });
}
export { PlanosAluno as component };
