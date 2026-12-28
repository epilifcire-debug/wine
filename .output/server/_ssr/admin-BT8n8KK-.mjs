import { t as useServerFn } from "./useServerFn-C4MBUhiH.mjs";
import { $ as qk, G as fetchTodosContratos, H as fetchPlanos, M as fetchHorarios, O as fetchDemandaListaEspera, T as fetchAssiduidade, Y as mapaContratos, b as diasAtrasISO, nt as statusContrato, z as fetchOcupacao } from "./router-BU5Luo4p.mjs";
import { n as listarAlunos } from "./admin-users.functions-DQMc8ThW.mjs";
import { o as formatDateLong, s as formatHora } from "./format-iArLZJhg.mjs";
import { t as AdminGuard } from "./AdminGuard-C6JmBkZw.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-BQAUnoSa.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { G as Bell, M as CreditCard, T as LayoutGrid, U as CalendarDays, W as CalendarClock, g as PartyPopper, j as Dumbbell, n as Wallet, q as Activity, r as Users } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin-BT8n8KK-.js
var import_jsx_runtime = require_jsx_runtime();
var secoes = [
	{
		to: "/admin/alunos",
		label: "Alunos",
		icon: Users
	},
	{
		to: "/admin/planos",
		label: "Planos",
		icon: CreditCard
	},
	{
		to: "/admin/eventos",
		label: "Eventos",
		icon: PartyPopper
	},
	{
		to: "/admin/assiduidade",
		label: "Assiduidade",
		icon: Activity
	},
	{
		to: "/admin/horarios",
		label: "Horários",
		icon: CalendarClock
	},
	{
		to: "/admin/financeiro",
		label: "Financeiro",
		icon: Wallet
	},
	{
		to: "/admin/agenda",
		label: "Agenda",
		icon: CalendarDays
	},
	{
		to: "/admin/modalidades",
		label: "Modalidades",
		icon: LayoutGrid
	},
	{
		to: "/admin/treinos",
		label: "Treinos",
		icon: Dumbbell
	},
	{
		to: "/admin/notificacoes",
		label: "Notificações",
		icon: Bell
	}
];
function AdminDashboard() {
	const carregarAlunos = useServerFn(listarAlunos);
	const { data: alunos = [] } = useQuery({
		queryKey: ["admin-alunos"],
		queryFn: () => carregarAlunos()
	});
	const { data: contratos = [] } = useQuery({
		queryKey: qk.contratos(),
		queryFn: fetchTodosContratos
	});
	const { data: planos = [] } = useQuery({
		queryKey: qk.planos,
		queryFn: fetchPlanos
	});
	const contratoPorAluno = mapaContratos(contratos);
	const { data: horarios = [] } = useQuery({
		queryKey: qk.horarios,
		queryFn: () => fetchHorarios(true)
	});
	const { data: ocupacao } = useQuery({
		queryKey: ["ocupacao"],
		queryFn: fetchOcupacao
	});
	const { data: reservas = [] } = useQuery({
		queryKey: ["assiduidade", 30],
		queryFn: () => fetchAssiduidade(diasAtrasISO(30))
	});
	const { data: demandaFila = [] } = useQuery({
		queryKey: ["demanda-lista-espera", 30],
		queryFn: () => fetchDemandaListaEspera(diasAtrasISO(30))
	});
	const lista = alunos.filter((a) => a.ativo !== false);
	const st = (a) => statusContrato(contratoPorAluno.get(a.id));
	const totalAlunos = lista.length;
	const ativos = lista.filter((a) => st(a) === "ativo").length;
	const semPlano = lista.filter((a) => {
		const s = st(a);
		return !a.plano_id && (!s || s === "cancelado");
	}).length;
	const proximos = lista.filter((a) => st(a) === "proximo_vencimento").length;
	const vencidos = lista.filter((a) => st(a) === "vencido").length;
	const pendentes = lista.filter((a) => !a.user_id).length;
	const porPlano = /* @__PURE__ */ new Map();
	for (const a of lista) {
		if (!a.plano_id) continue;
		porPlano.set(a.plano_id, (porPlano.get(a.plano_id) ?? 0) + 1);
	}
	const nomePlano = new Map(planos.map((p) => [p.id, p.nome]));
	porPlano.set("sem-plano", semPlano);
	const confirmadas = reservas.filter((r) => r.status === "confirmada" && !r.horarios?.cancelada);
	const presentes = confirmadas.filter((r) => r.presenca === "presente").length;
	const faltas = confirmadas.filter((r) => r.presenca === "falta").length;
	const frequencia = presentes + faltas > 0 ? Math.round(presentes / (presentes + faltas) * 100) : 0;
	const porAula = /* @__PURE__ */ new Map();
	for (const r of confirmadas) {
		const h = r.horarios;
		if (!h?.limite_vagas) continue;
		const at = porAula.get(r.horario_id) ?? {
			usados: 0,
			limite: h.limite_vagas
		};
		at.usados += 1;
		porAula.set(r.horario_id, at);
	}
	const aulas = [...porAula.values()];
	const ocupacaoMedia = aulas.length > 0 ? Math.round(aulas.reduce((acc, a) => acc + a.usados / a.limite, 0) / aulas.length * 100) : 0;
	const modalidadesProcuradas = /* @__PURE__ */ new Map();
	const horariosProcurados = /* @__PURE__ */ new Map();
	for (const r of confirmadas) {
		const modalidade = r.horarios?.modalidades?.nome ?? "Aula";
		const horario = r.horarios?.horario?.slice(0, 5) ?? "—";
		modalidadesProcuradas.set(modalidade, (modalidadesProcuradas.get(modalidade) ?? 0) + 1);
		horariosProcurados.set(horario, (horariosProcurados.get(horario) ?? 0) + 1);
	}
	for (const entrada of demandaFila) {
		const modalidade = entrada.horarios?.modalidades?.nome ?? "Aula";
		const horario = entrada.horarios?.horario?.slice(0, 5) ?? "—";
		modalidadesProcuradas.set(modalidade, (modalidadesProcuradas.get(modalidade) ?? 0) + 1);
		horariosProcurados.set(horario, (horariosProcurados.get(horario) ?? 0) + 1);
	}
	const topModalidades = [...modalidadesProcuradas.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
	const topHorarios = [...horariosProcurados.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
	const lotadas = horarios.filter((h) => (ocupacao?.get(h.id) ?? 0) >= h.limite_vagas).length;
	const proximasAulas = horarios.slice(0, 5);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
				eyebrow: "Administração",
				title: "Painel"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2",
				children: "Alunos"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Alunos (fichas ativas)",
						valor: totalAlunos,
						filtro: "todos"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Alunos ativos",
						valor: ativos,
						filtro: "ativos"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Sem plano",
						valor: semPlano,
						filtro: "sem_plano"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Próximos do vencimento",
						valor: proximos,
						filtro: "proximo_vencimento"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Planos vencidos",
						valor: vencidos,
						filtro: "vencidos"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Pendentes de conta",
						valor: pendentes,
						filtro: "sem_conta"
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2",
				children: "Assiduidade (30 dias)"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Frequência média",
						valor: `${frequencia}%`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Faltas",
						valor: faltas
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Ocupação média",
						valor: `${ocupacaoMedia}%`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Turmas lotadas",
						valor: lotadas
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2",
				children: "Alunos por plano"
			}), porPlano.size === 1 && semPlano === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum aluno com plano ativo." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "surface-panel divide-y divide-border",
				children: [...porPlano.entries()].sort((a, b) => b[1] - a[1]).map(([id, qtd]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between px-4 py-2.5 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate text-foreground",
						children: id === "sem-plano" ? "Sem plano" : nomePlano.get(id) ?? "Plano"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "shrink-0 text-xs font-semibold text-primary",
						children: [qtd, " aluno(s)"]
					})]
				}, id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2",
				children: "Mais procurados (30 dias)"
			}), topModalidades.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Sem reservas confirmadas no período." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ranking, {
					titulo: "Turmas",
					itens: topModalidades
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ranking, {
					titulo: "Horários",
					itens: topHorarios
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2",
				children: "Gestão"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-2",
				children: secoes.map(({ to, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to,
					className: "surface-panel flex flex-col items-center gap-1.5 px-1 py-3 text-center text-[10px] font-medium text-foreground transition-colors hover:border-primary/60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-primary" }), label]
				}, to))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2",
				children: "Próximas aulas"
			}), proximasAulas.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhuma aula agendada." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: proximasAulas.map((h) => {
					const usados = ocupacao?.get(h.id) ?? 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "surface-panel flex items-center justify-between px-4 py-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium text-foreground",
							children: h.modalidades?.nome
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								formatDateLong(h.data),
								" · ",
								formatHora(h.horario),
								" · ",
								h.instrutor
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: usados >= h.limite_vagas ? "text-xs font-semibold text-destructive" : "text-xs font-semibold text-primary",
							children: [
								usados,
								"/",
								h.limite_vagas
							]
						})]
					}, h.id);
				})
			})] })
		]
	});
}
function Ranking({ titulo, itens }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "surface-panel overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "border-b border-border px-4 py-2.5 text-xs font-semibold text-foreground",
			children: titulo
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "divide-y divide-border",
			children: itens.map(([nome, quantidade], indice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-3 px-4 py-2.5 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-lg text-primary",
						children: indice + 1
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "min-w-0 flex-1 truncate text-foreground",
						children: nome
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "shrink-0 text-xs text-muted-foreground",
						children: [
							quantidade,
							" interesse",
							quantidade === 1 ? "" : "s"
						]
					})
				]
			}, nome))
		})]
	});
}
function Stat({ label, valor, filtro }) {
	const conteudo = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "font-display text-3xl text-gold-gradient",
		children: valor
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-1 text-[10px] tracking-wide text-muted-foreground uppercase",
		children: label
	})] });
	if (!filtro) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "surface-panel px-3 py-4 text-center",
		children: conteudo
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/admin/alunos",
		search: {
			filtro,
			situacao: void 0
		},
		className: "surface-panel px-3 py-4 text-center transition-colors hover:border-primary/60",
		children: conteudo
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDashboard, {}) });
export { SplitComponent as component };
