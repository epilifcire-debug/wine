import { o as __toESM } from "../_runtime.mjs";
import { t as NumeroRola } from "./NumeroRola-DkCzt1PO.mjs";
import { t as supabase } from "./client-Dp2CVmuw.mjs";
import { A as fetchHorarios, E as fetchContratos, F as fetchMinhasReservas, M as fetchMeuPlano, N as fetchMinhaListaEspera, Q as qk, R as fetchOcupacao, f as useAuth, nt as statusContrato, p as Button } from "./router-DnI6Ua6-.mjs";
import { a as MSG_CLASS_CANCELLED, c as MSG_NO_PLAN, d as canBookClass, f as msgDiaNaoPermitido, g as reasonFromError, h as msgPlanoVenceAntes, i as MSG_CLASS_ALREADY_STARTED, l as MSG_PLAN_EXPIRED, m as msgLimiteSemanal, o as MSG_CLASS_FULL, p as msgLimiteMensal, r as MSG_CANCEL_NOT_ALLOWED, s as MSG_DUPLICATE_BOOKING, t as MSG_ACESSO_LIVRE, u as MSG_TURMA_NAO_PERMITIDA } from "./booking-DT-VjI8n.mjs";
import { f as todayISO, o as formatDateLong, s as formatHora } from "./format-iArLZJhg.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-qbUOcRKt.mjs";
import { a as DialogFooter, i as DialogDescription, l as EmptyState, n as Dialog, o as DialogHeader, r as DialogContent, s as DialogTitle, u as PageTitle } from "./AppShell-CkabgXvb.mjs";
import { n as diaIsoSemana, o as ehDiaAcessoLivre } from "./plano-format-DFjygXP3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { H as CalendarPlus, N as Clock, a as UserRound } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/agenda-C7e4fmdP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Check dourado com uma chuva curta de lascas de ouro sobre o cartão da aula reservada. Some sozinho. */
var LASCAS = Array.from({ length: 14 }, (_, i) => i);
function Comemora() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "comemora",
		"aria-hidden": "true",
		children: [LASCAS.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: {
			"--a": `${i * 360 / LASCAS.length + (i % 2 ? 9 : -9)}deg`,
			"--d": `${46 + i % 3 * 16}px`
		} }, i)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 24 24",
			className: "comemora-check",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "11"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7 12.5l3.2 3.2L17 9" })]
		})]
	});
}
function pad(n) {
	return String(n).padStart(2, "0");
}
function stamp(date, hora, addMinutes = 0) {
	const [y, m, d] = date.split("-").map(Number);
	const [hh, mm] = (hora ?? "00:00").split(":").map(Number);
	const dt = new Date(y, (m ?? 1) - 1, d ?? 1, hh ?? 0, mm ?? 0);
	dt.setMinutes(dt.getMinutes() + addMinutes);
	return `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(dt.getHours())}${pad(dt.getMinutes())}00`;
}
/** Monta o link de criação de evento no Google Agenda para uma aula. */
function googleCalendarUrl(opts) {
	const inicio = stamp(opts.data, opts.horario);
	const fim = stamp(opts.data, opts.horario, opts.duracaoMin ?? 60);
	const params = new URLSearchParams({
		action: "TEMPLATE",
		text: opts.titulo,
		dates: `${inicio}/${fim}`
	});
	if (opts.detalhes) params.set("details", opts.detalhes);
	if (opts.local) params.set("location", opts.local);
	return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
function Agenda() {
	const { aluno } = useAuth();
	const qc = useQueryClient();
	const navigate = useNavigate();
	const { data: horarios = [], isLoading } = useQuery({
		queryKey: qk.horarios,
		queryFn: () => fetchHorarios(true)
	});
	const { data: ocupacao } = useQuery({
		queryKey: ["ocupacao"],
		queryFn: fetchOcupacao
	});
	const { data: reservas = [] } = useQuery({
		queryKey: [...qk.reservas, aluno?.id],
		queryFn: () => fetchMinhasReservas(aluno?.id),
		enabled: Boolean(aluno?.id)
	});
	const { data: plano, isPending: planoPendente } = useQuery({
		queryKey: [...qk.planos, aluno?.plano_id],
		queryFn: () => fetchMeuPlano(aluno?.plano_id),
		enabled: Boolean(aluno?.plano_id)
	});
	const { data: contratos = [], isPending: contratosPendentes } = useQuery({
		queryKey: qk.contratos(aluno?.id),
		queryFn: () => fetchContratos(aluno?.id),
		enabled: Boolean(aluno?.id),
		refetchInterval: 15e3
	});
	const contratosVigentes = contratos.filter((c) => c.plano_id === aluno?.plano_id && (statusContrato(c) === "ativo" || statusContrato(c) === "proximo_vencimento") && Boolean(c.proximo_vencimento && c.proximo_vencimento >= todayISO()));
	const contratoVigente = contratosVigentes.length > 0;
	const vencimento = contratosVigentes.map((c) => c.proximo_vencimento).sort().at(-1) ?? null;
	const { data: dayUsesLista = [], isPending: dayUsesPendentes } = useQuery({
		queryKey: [
			"day-uses",
			"disponiveis",
			aluno?.id
		],
		enabled: Boolean(aluno?.id),
		queryFn: async () => {
			const { data, error } = await supabase.from("day_uses").select("id, validade, planos(dias_permitidos, modalidades_permitidas)").eq("aluno_id", aluno?.id ?? "").eq("status", "disponivel");
			if (error) throw error;
			return data ?? [];
		}
	});
	const dayUsesDisponiveis = dayUsesLista.length;
	/** Day Uses que valem para esta aula: dentro da validade e nos dias/turmas do plano do Day Use. */
	const dayUsesParaAula = (h) => dayUsesLista.filter((d) => {
		if (d.validade && h.data && d.validade < h.data.slice(0, 10)) return false;
		const dias = (d.planos?.dias_permitidos ?? []).map(Number);
		if (h.data && dias.length > 0 && !dias.includes(diaIsoSemana(h.data))) return false;
		const turmas = d.planos?.modalidades_permitidas ?? [];
		if (h.modalidade_id && turmas.length > 0 && !turmas.includes(h.modalidade_id)) return false;
		return true;
	}).length;
	const { data: espera = [] } = useQuery({
		queryKey: ["lista-espera", aluno?.id],
		enabled: Boolean(aluno?.id),
		queryFn: () => fetchMinhaListaEspera(aluno?.id)
	});
	const esperaPorAula = new Map(espera.map((e) => [e.horario_id, e]));
	const entrarEspera = useMutation({
		mutationFn: async (h) => {
			const { error } = await supabase.rpc("entrar_lista_espera", { p_horario_id: h.id });
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Você entrou na lista de espera. Avisaremos se abrir vaga.");
			qc.invalidateQueries({ queryKey: ["lista-espera"] });
		},
		onError: (e) => {
			const msg = e.message ?? "";
			if (/CLASS_HAS_SPOTS/.test(msg)) return toast.error("Esta turma voltou a ter vagas. Reserve normalmente.");
			if (/ALREADY_BOOKED/.test(msg)) return toast.error("Você já tem reserva nesta aula.");
			toast.error("Não foi possível entrar na lista de espera.");
		}
	});
	const sairEspera = useMutation({
		mutationFn: async (h) => {
			const { error } = await supabase.rpc("sair_lista_espera", { p_horario_id: h.id });
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Você saiu da lista de espera.");
			qc.invalidateQueries({ queryKey: ["lista-espera"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const acessoCarregando = !aluno?.id || contratosPendentes || dayUsesPendentes || Boolean(aluno?.plano_id) && planoPendente;
	const semPlano = !acessoCarregando && !contratoVigente && dayUsesDisponiveis === 0;
	const minhas = new Map(reservas.map((r) => [r.horario_id, r]));
	const [confirmarReserva, setConfirmarReserva] = (0, import_react.useState)(null);
	const [confirmarCancelar, setConfirmarCancelar] = (0, import_react.useState)(null);
	const [aulaCalendario, setAulaCalendario] = (0, import_react.useState)(null);
	const [limiteMsg, setLimiteMsg] = (0, import_react.useState)(null);
	const [semPlanoMsg, setSemPlanoMsg] = (0, import_react.useState)(null);
	function verificarEReservar(h) {
		if (acessoCarregando) return;
		const check = canBookClass({
			aluno,
			plano,
			contratoVigente,
			vencimento,
			reservas,
			dayUsesDisponiveis: dayUsesParaAula(h),
			horario: h,
			ocupadas: ocupacao?.get(h.id) ?? 0
		});
		if (check.allowed) {
			reservar.mutate(h);
			return;
		}
		switch (check.reason) {
			case "NO_PLAN":
				setSemPlanoMsg(MSG_NO_PLAN);
				return;
			case "WEEKLY_LIMIT_REACHED":
				setLimiteMsg(msgLimiteSemanal(check.limite));
				return;
			case "MONTHLY_LIMIT_REACHED":
				setLimiteMsg(msgLimiteMensal(check.limite));
				return;
			case "DAY_NOT_ALLOWED":
				setLimiteMsg(msgDiaNaoPermitido(plano));
				return;
			case "FREE_ACCESS_DAY":
				setLimiteMsg(MSG_ACESSO_LIVRE);
				return;
			case "CLASS_NOT_ALLOWED":
				setLimiteMsg(MSG_TURMA_NAO_PERMITIDA);
				return;
			case "DUPLICATE_BOOKING":
				toast.error(MSG_DUPLICATE_BOOKING);
				return;
			case "CLASS_FULL":
				toast.error(MSG_CLASS_FULL);
				return;
			case "CLASS_CANCELLED":
				toast.error(MSG_CLASS_CANCELLED);
				return;
			case "PLAN_EXPIRED":
				setSemPlanoMsg(msgPlanoVenceAntes(vencimento));
				return;
			case "CLASS_ALREADY_STARTED":
				toast.error(MSG_CLASS_ALREADY_STARTED);
				return;
			default: toast.error("Não foi possível reservar esta aula.");
		}
	}
	const [festa, setFesta] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!festa) return;
		const t = setTimeout(() => setFesta(null), 1400);
		return () => clearTimeout(t);
	}, [festa]);
	const reservar = useMutation({
		mutationFn: async (horario) => {
			if (!aluno?.id) throw new Error("Ficha de aluno não encontrada.");
			if (acessoCarregando) throw new Error("Aguarde o carregamento do seu plano.");
			if (!contratoVigente && dayUsesDisponiveis === 0) throw new Error("NO_ACTIVE_PLAN");
			const existente = minhas.get(horario.id);
			if (existente) {
				const { error } = await supabase.rpc("reativar_reserva", { p_reserva_id: existente.id });
				if (error) throw error;
				return horario;
			}
			const { error } = await supabase.from("reservas").insert({
				aluno_id: aluno.id,
				horario_id: horario.id
			});
			if (error) throw error;
			return horario;
		},
		onSuccess: (horario) => {
			toast.success("Aula reservada!");
			setFesta({
				id: horario.id,
				em: Date.now()
			});
			navigator.vibrate?.(18);
			qc.invalidateQueries({ queryKey: qk.reservas });
			qc.invalidateQueries({ queryKey: ["ocupacao"] });
			qc.invalidateQueries({ queryKey: ["day-uses"] });
			qc.invalidateQueries({ queryKey: ["lista-espera"] });
			setTimeout(() => setAulaCalendario(horario), 900);
		},
		onError: (e) => {
			const msg = e.message ?? "";
			const reason = reasonFromError(msg);
			if (reason === "NO_PLAN") {
				setSemPlanoMsg(MSG_NO_PLAN);
				return;
			}
			if (reason === "PLAN_EXPIRED") {
				if (/PLAN_NOT_STARTED/.test(msg)) {
					setSemPlanoMsg("Seu plano ainda não começou na data desta aula. Escolha uma aula dentro do período do plano.");
					return;
				}
				setSemPlanoMsg(/PLAN_EXPIRED/.test(msg) ? msgPlanoVenceAntes(vencimento) : MSG_PLAN_EXPIRED);
				return;
			}
			if (reason === "CLASS_ALREADY_STARTED") {
				toast.error(MSG_CLASS_ALREADY_STARTED);
				return;
			}
			if (reason === "DUPLICATE_BOOKING") {
				toast.error(MSG_DUPLICATE_BOOKING);
				return;
			}
			if (reason === "WEEKLY_LIMIT_REACHED") {
				setLimiteMsg(msgLimiteSemanal(plano?.limite_semanal));
				return;
			}
			if (reason === "MONTHLY_LIMIT_REACHED") {
				setLimiteMsg(msgLimiteMensal(plano?.limite_mensal));
				return;
			}
			if (reason === "FREE_ACCESS_DAY") {
				setLimiteMsg(MSG_ACESSO_LIVRE);
				return;
			}
			if (reason === "DAY_NOT_ALLOWED") {
				setLimiteMsg(msgDiaNaoPermitido(plano));
				return;
			}
			if (reason === "CLASS_NOT_ALLOWED") {
				setLimiteMsg(MSG_TURMA_NAO_PERMITIDA);
				return;
			}
			if (/lotada|CLASS_NOT_AVAILABLE/i.test(msg)) {
				toast.error("Esta turma acabou de lotar. Escolha outro horário.");
				return;
			}
			if (/INACTIVE_STUDENT/i.test(msg)) {
				toast.error("Sua ficha de aluno está inativa. Fale com a administração.");
				return;
			}
			console.error("Erro ao reservar:", msg);
			toast.error("Não foi possível reservar esta aula. Tente novamente ou fale com a administração.");
		}
	});
	const cancelar = useMutation({
		mutationFn: async (reservaId) => {
			const { error } = await supabase.from("reservas").update({ status: "cancelada" }).eq("id", reservaId);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Reserva cancelada.");
			qc.invalidateQueries({ queryKey: qk.reservas });
			qc.invalidateQueries({ queryKey: ["ocupacao"] });
			qc.invalidateQueries({ queryKey: ["day-uses"] });
			qc.invalidateQueries({ queryKey: ["lista-espera"] });
		},
		onError: (e) => {
			if (reasonFromError(e.message) === "CANCEL_NOT_ALLOWED") {
				toast.error(MSG_CANCEL_NOT_ALLOWED);
				return;
			}
			console.error("Erro ao cancelar:", e.message);
			toast.error("Não foi possível cancelar. Tente novamente ou fale com a administração.");
		}
	});
	const porData = horarios.reduce((acc, h) => {
		(acc[h.data] ||= []).push(h);
		return acc;
	}, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
			eyebrow: "Reserve seu lugar",
			title: "Agenda"
		}),
		acessoCarregando && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-4 text-sm text-muted-foreground",
			role: "status",
			children: "Carregando seu plano…"
		}),
		semPlano && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "surface-panel mb-4 flex flex-wrap items-center justify-between gap-3 px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Você ainda não possui um plano ativo. Escolha um plano para poder reservar suas aulas."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				onClick: () => navigate({ to: "/planos" }),
				children: "Ver Planos"
			})]
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando aulas…" }) : horarios.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhuma aula publicada para os próximos dias." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-6",
			children: Object.entries(porData).map(([data, lista]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "eyebrow mb-2",
					children: formatDateLong(data)
				}),
				contratoVigente && ehDiaAcessoLivre(plano, data) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "surface-panel mb-2 px-4 py-2 text-xs text-primary",
					children: "Acesso livre para treino de força neste dia, sem reserva de aula."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: lista.map((h) => {
						const usados = ocupacao?.get(h.id) ?? 0;
						const restantes = Math.max(h.limite_vagas - usados, 0);
						const minha = minhas.get(h.id);
						const confirmada = minha?.status === "confirmada";
						const lotada = restantes <= 0 && !confirmada;
						const fila = esperaPorAula.get(h.id);
						const naFila = fila?.status === "aguardando" || fila?.status === "oportunidade_disponivel";
						const oportunidade = fila?.status === "oportunidade_disponivel" && (!fila?.oportunidade_expira_em || new Date(fila.oportunidade_expira_em) > /* @__PURE__ */ new Date());
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "surface-panel relative flex items-center gap-3 px-4 py-3",
							children: [
								festa?.id === h.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Comemora, {}, festa.em),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate font-display text-lg text-foreground",
										children: h.modalidades?.nome ?? "Aula"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" }), formatHora(h.horario)]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-3.5" }), h.instrutor]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: restantes <= 2 ? "text-primary" : void 0,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumeroRola, { valor: restantes }),
													" vaga",
													restantes === 1 ? "" : "s"
												]
											})
										]
									})]
								}),
								h.cancelada ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-md bg-destructive/15 px-2.5 py-1 text-[11px] font-semibold text-destructive",
									children: "Cancelada"
								}) : confirmada ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex shrink-0 items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										variant: "ghost",
										"aria-label": "Adicionar ao Google Agenda",
										onClick: () => setAulaCalendario(h),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPlus, { className: "size-4 text-primary" })
									}), /* @__PURE__ */ new Date(`${h.data}T${String(h.horario).slice(0, 5)}:00-03:00`) > /* @__PURE__ */ new Date() && minha?.presenca !== "presente" && !minha?.checkin_em ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										onClick: () => setConfirmarCancelar({
											reservaId: minha.id,
											horario: h
										}),
										children: "Cancelar"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-semibold text-muted-foreground",
										children: "Reservada"
									})]
								}) : naFila && oportunidade ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "shrink-0 text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-1 text-[11px] font-semibold text-primary",
										children: "Oportunidade disponível"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										disabled: reservar.isPending || acessoCarregando,
										onClick: () => semPlano ? setSemPlanoMsg(MSG_NO_PLAN) : setConfirmarReserva(h),
										children: "Reservar vaga"
									})]
								}) : naFila ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "shrink-0 text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-1 text-[11px] font-semibold text-muted-foreground",
										children: "Na lista de espera"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										disabled: sairEspera.isPending,
										onClick: () => sairEspera.mutate(h),
										children: "Sair da lista"
									})]
								}) : lotada ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									disabled: entrarEspera.isPending || acessoCarregando,
									onClick: () => semPlano ? setSemPlanoMsg(MSG_NO_PLAN) : entrarEspera.mutate(h),
									children: "Entrar na lista de espera"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									disabled: reservar.isPending || acessoCarregando,
									onClick: () => semPlano ? setSemPlanoMsg(MSG_NO_PLAN) : setConfirmarReserva(h),
									children: "Reservar"
								})
							]
						}, h.id);
					})
				})
			] }, data))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
			open: Boolean(confirmarReserva),
			onOpenChange: (o) => !o && setConfirmarReserva(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Confirmar reserva?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: confirmarReserva ? `${confirmarReserva.modalidades?.nome ?? "Aula"} · ${formatDateLong(confirmarReserva.data)} às ${formatHora(confirmarReserva.horario)}.` : "" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Voltar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
				onClick: () => {
					if (confirmarReserva) verificarEReservar(confirmarReserva);
					setConfirmarReserva(null);
				},
				children: "Confirmar"
			})] })] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
			open: Boolean(confirmarCancelar),
			onOpenChange: (o) => !o && setConfirmarCancelar(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Cancelar esta reserva?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: confirmarCancelar ? `Você perderá sua vaga em ${confirmarCancelar.horario.modalidades?.nome ?? "aula"} de ${formatDateLong(confirmarCancelar.horario.data)} às ${formatHora(confirmarCancelar.horario.horario)}.` : "" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Manter reserva" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
				onClick: () => {
					if (confirmarCancelar) cancelar.mutate(confirmarCancelar.reservaId);
					setConfirmarCancelar(null);
				},
				children: "Cancelar aula"
			})] })] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
			open: Boolean(limiteMsg),
			onOpenChange: (o) => !o && setLimiteMsg(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: /acesso livre/i.test(limiteMsg ?? "") ? "Dia de acesso livre" : /dia|turma/i.test(limiteMsg ?? "") ? "Fora das regras do seu plano" : /mês/i.test(limiteMsg ?? "") ? "Limite mensal do plano atingido" : "Limite semanal do plano atingido" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: limiteMsg })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
				onClick: () => setLimiteMsg(null),
				children: "Entendi"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
				onClick: () => {
					setLimiteMsg(null);
					navigate({ to: "/planos" });
				},
				children: "Ver Planos / Fazer Upgrade"
			})] })] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
			open: Boolean(semPlanoMsg),
			onOpenChange: (o) => !o && setSemPlanoMsg(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Você ainda não tem um plano ativo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: semPlanoMsg })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
				onClick: () => setSemPlanoMsg(null),
				children: "Agora não"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
				onClick: () => {
					setSemPlanoMsg(null);
					navigate({ to: "/planos" });
				},
				children: "Ver Planos"
			})] })] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: Boolean(aulaCalendario),
			onOpenChange: (o) => !o && setAulaCalendario(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
				className: "font-display text-2xl",
				children: "Adicionar ao Google Agenda?"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: aulaCalendario ? `Criar um lembrete de ${aulaCalendario.modalidades?.nome ?? "aula"} em ${formatDateLong(aulaCalendario.data)} às ${formatHora(aulaCalendario.horario)}.` : "" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
				className: "gap-2 sm:gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => setAulaCalendario(null),
					children: "Agora não"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => {
						if (aulaCalendario) window.open(googleCalendarUrl({
							titulo: `${aulaCalendario.modalidades?.nome ?? "Aula"} — Wine Barbell Club`,
							data: aulaCalendario.data,
							horario: aulaCalendario.horario,
							detalhes: `Instrutor: ${aulaCalendario.instrutor}`,
							local: "Wine Barbell Club"
						}), "_blank", "noopener,noreferrer");
						setAulaCalendario(null);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPlus, { className: "size-4" }), " Adicionar"]
				})]
			})] })
		})
	] });
}
export { Agenda as component };
