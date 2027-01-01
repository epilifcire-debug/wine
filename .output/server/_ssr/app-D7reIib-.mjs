import { o as __toESM } from "../_runtime.mjs";
import { t as NumeroRola } from "./NumeroRola-DkCzt1PO.mjs";
import { n as MSG_BEM_VINDO } from "./booking-CZ8eRn7g.mjs";
import { E as fetchContratos, F as fetchMinhasReservas, K as inicioAula, L as fetchNotificacoes, M as fetchMeuPlano, Q as qk, X as planoSemLimite, f as useAuth, nt as statusContrato, v as aulasRestantes } from "./router-BMgBcPgx.mjs";
import { f as todayISO, i as firstName, o as formatDateLong, p as tratamentoAluno, s as formatHora, u as saudacao } from "./format-iArLZJhg.mjs";
import { l as EmptyState } from "./AppShell-DPLTSpyR.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { N as Clock, T as LayoutGrid, U as CalendarDays, i as User, j as Dumbbell, s as TrendingUp } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/app-D7reIib-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var atalhos = [
	{
		to: "/agenda",
		label: "Agendar aula",
		icon: CalendarDays
	},
	{
		to: "/wod",
		label: "WOD do dia",
		icon: Dumbbell
	},
	{
		to: "/modalidades",
		label: "Modalidades",
		icon: LayoutGrid
	},
	{
		to: "/performance",
		label: "Performance",
		icon: TrendingUp
	},
	{
		to: "/perfil",
		label: "Perfil",
		icon: User
	}
];
function Dashboard() {
	const { perfil, aluno, isAdmin, isProfessor } = useAuth();
	const navigate = useNavigate();
	const avisado = (0, import_react.useRef)(false);
	const semPlano = !isAdmin && !isProfessor && Boolean(aluno?.id) && !aluno?.plano_id;
	const { data: reservas = [] } = useQuery({
		queryKey: [...qk.reservas, aluno?.id],
		queryFn: () => fetchMinhasReservas(aluno?.id),
		enabled: Boolean(aluno?.id)
	});
	const { data: plano } = useQuery({
		queryKey: [...qk.planos, aluno?.plano_id],
		queryFn: () => fetchMeuPlano(aluno?.plano_id),
		enabled: Boolean(aluno?.plano_id)
	});
	const { data: contratos = [], isLoading: carregandoContratos } = useQuery({
		queryKey: qk.contratos(aluno?.id),
		queryFn: () => fetchContratos(aluno?.id),
		enabled: Boolean(aluno?.id),
		refetchInterval: 15e3
	});
	const pendente = contratos.find((c) => c.status === "aguardando_pagamento");
	(0, import_react.useEffect)(() => {
		if (!semPlano || pendente || carregandoContratos || avisado.current) return;
		avisado.current = true;
		toast.info(MSG_BEM_VINDO);
		navigate({ to: "/planos" });
	}, [
		semPlano,
		pendente,
		carregandoContratos,
		navigate
	]);
	const planoAtivo = Boolean(plano?.ativo && contratos.some((c) => c.plano_id === aluno?.plano_id && (statusContrato(c) === "ativo" || statusContrato(c) === "proximo_vencimento") && Boolean(c.proximo_vencimento && c.proximo_vencimento >= todayISO())));
	const ilimitado = planoAtivo && planoSemLimite(plano);
	const restantes = aulasRestantes(plano, reservas);
	const { data: avisos = [] } = useQuery({
		queryKey: qk.notificacoes,
		queryFn: fetchNotificacoes
	});
	const proxima = reservas.filter((r) => r.status === "confirmada" && r.horarios && !r.horarios.cancelada && inicioAula(r.horarios.data, r.horarios.horario).getTime() > Date.now()).sort((a, b) => `${a.horarios.data}${a.horarios.horario}`.localeCompare(`${b.horarios.data}${b.horarios.horario}`))[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: saudacao()
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "font-display text-4xl leading-none text-foreground",
					children: [isAdmin ? "" : `${tratamentoAluno(aluno?.genero)} `, firstName(perfil?.nome ?? aluno?.nome)]
				}),
				isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/admin",
					className: "mt-2 inline-block text-xs font-semibold text-primary",
					children: "Você é administrador → abrir painel de gestão"
				})
			] }),
			!isAdmin && (planoAtivo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/financeiro",
				className: "surface-panel flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:border-primary/60",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Meu plano"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-display text-xl text-gold-gradient",
						children: plano?.nome
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl text-foreground",
						children: ilimitado ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-label": "ilimitadas",
							children: "∞"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumeroRola, { valor: restantes?.valor ?? 0 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-muted-foreground",
						children: ilimitado ? "aulas" : `aulas restantes ${restantes?.periodo === "mês" ? "no mês" : "na semana"}`
					})]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "surface-panel px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "Meu plano"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-xl text-gold-gradient",
								children: pendente ? `${pendente.planos?.nome ?? "Plano selecionado"} · Aguardando pagamento` : "Sem plano ativo"
							}),
							pendente && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [(pendente.valor_centavos / 100).toLocaleString("pt-BR", {
									style: "currency",
									currency: "BRL"
								}), " · Procure a administração para realizar o pagamento."]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shrink-0 text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl text-foreground",
							children: "0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: "aulas disponíveis"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/planos",
						className: "rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground",
						children: "Escolher plano"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/planos",
						className: "rounded-md border border-border px-3 py-2 text-xs font-semibold text-foreground",
						children: "Comprar Day Use"
					})]
				})]
			})),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "surface-panel overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-b border-border px-5 py-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Próxima aula"
					})
				}), proxima ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl text-gold-gradient",
						children: proxima.horarios.modalidades?.nome ?? "Aula"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-4" }), formatDateLong(proxima.horarios.data)]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4" }), formatHora(proxima.horarios.horario)]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Prof. ", proxima.horarios.instrutor] })
						]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-6 text-sm text-muted-foreground",
					children: [
						"Você ainda não tem aula reservada.",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/agenda",
							className: "font-semibold text-primary",
							children: "Ver agenda"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2",
				children: "Atalhos"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-3",
				children: atalhos.map(({ to, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to,
					className: "surface-panel flex flex-col items-center gap-2 px-2 py-4 text-center text-[11px] font-medium text-foreground transition-colors hover:border-primary/60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5 text-primary" }), label]
				}, to))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2",
				children: "Avisos recentes"
			}), avisos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum comunicado por enquanto." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: avisos.slice(0, 3).map((n) => n.evento_id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/eventos",
					className: "surface-panel block px-4 py-3 transition-colors hover:border-primary",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold text-foreground",
							children: n.titulo
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: n.mensagem
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs font-semibold text-primary",
							children: "Ver evento"
						})
					]
				}, n.id) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "surface-panel px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold text-foreground",
						children: n.titulo
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: n.mensagem
					})]
				}, n.id))
			})] })
		]
	});
}
export { Dashboard as component };
