import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-Dp2CVmuw.mjs";
import { c as isoLocal, f as todayISO, n as dataISOBrasilia } from "./format-iArLZJhg.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime, j as Slot } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as createSsrRpc } from "./createSsrRpc-CA8AyRGS.mjs";
import { r as createServerFn, s as __exportAll } from "./server-C6T9PmcU.mjs";
import { C as useRouter, Wt as redirect, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as string, i as object, n as _enum, t as number } from "../_libs/zod.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { r as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
// node_modules/.nitro/vite/services/ssr/assets/queries-wgDBioqw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ThemeContext = (0, import_react.createContext)({
	theme: "dark",
	toggle: () => {}
});
function ThemeProvider({ children }) {
	const [theme, setTheme] = (0, import_react.useState)("dark");
	(0, import_react.useEffect)(() => {
		const stored = localStorage.getItem("wbc-theme");
		if (stored) setTheme(stored);
	}, []);
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		root.classList.toggle("light", theme === "light");
		root.classList.toggle("dark", theme === "dark");
		localStorage.setItem("wbc-theme", theme);
		document.querySelector("meta[name=\"theme-color\"]")?.setAttribute("content", theme === "light" ? "#FAF9F7" : "#0A0A0A");
	}, [theme]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, {
		value: {
			theme,
			toggle: () => setTheme((t) => t === "dark" ? "light" : "dark")
		},
		children
	});
}
var useTheme = () => (0, import_react.useContext)(ThemeContext);
var qk = {
	planos: ["planos"],
	eventos: ["eventos"],
	eventosOcupacao: ["eventos-ocupacao"],
	modalidades: ["modalidades"],
	modalidade: (id) => ["modalidades", id],
	horarios: ["horarios"],
	reservas: ["reservas"],
	treinos: ["treinos"],
	alunos: ["alunos"],
	notificacoes: ["notificacoes"],
	historicoPlanos: (alunoId) => ["plano_historico", alunoId],
	contratos: (alunoId) => ["aluno_planos", alunoId],
	pagamentos: (alunoId) => ["pagamentos", alunoId]
};
async function fetchModalidades() {
	const { data, error } = await supabase.from("modalidades").select("*").order("nome", { ascending: true });
	if (error) throw error;
	return data ?? [];
}
async function fetchHorarios(fromToday = true) {
	let query = supabase.from("horarios").select("*, modalidades(nome)").order("data", { ascending: true }).order("horario", { ascending: true });
	if (fromToday) query = query.gte("data", todayISO());
	const { data, error } = await query;
	if (error) throw error;
	return data ?? [];
}
/** Vagas ocupadas por aula (contadas no servidor; o aluno não enxerga a reserva dos outros). */
async function fetchOcupacao() {
	const { contarOcupacao } = await import("./ocupacao.functions-Dw9apEJU.mjs");
	const contagem = await contarOcupacao();
	return new Map(Object.entries(contagem));
}
async function fetchMinhasReservas(alunoId) {
	if (!alunoId) return [];
	const { data, error } = await supabase.from("reservas").select("*, horarios(*, modalidades(nome)), day_uses(id)").eq("aluno_id", alunoId).order("created_at", { ascending: false });
	if (error) throw error;
	return data ?? [];
}
async function fetchTreinos() {
	const { data, error } = await supabase.from("treinos").select("*, modalidades(nome)").order("data", { ascending: false });
	if (error) throw error;
	return data ?? [];
}
async function fetchNotificacoes() {
	const { data, error } = await supabase.from("notificacoes").select("*").order("data_envio", { ascending: false });
	if (error) throw error;
	return data ?? [];
}
/**
* Alunos = fichas de contas cujo papel é "aluno" (com ou sem plano), mais as
* fichas ainda sem conta vinculada. Contas administrativas ou de professor
* (que não sejam também alunos) ficam de fora. Nunca há JOIN obrigatório com
* planos/contratos: quem não tem plano continua aparecendo.
*/
async function fetchAlunos() {
	const [{ data, error }, { data: roles, error: rolesErr }] = await Promise.all([supabase.from("alunos").select("*").order("nome", { ascending: true }), supabase.from("user_roles").select("user_id, role")]);
	if (error) throw error;
	if (rolesErr) throw rolesErr;
	const papeis = /* @__PURE__ */ new Map();
	for (const r of roles ?? []) {
		const set = papeis.get(r.user_id) ?? /* @__PURE__ */ new Set();
		set.add(String(r.role));
		papeis.set(r.user_id, set);
	}
	return (data ?? []).filter((a) => {
		if (!a.user_id) return true;
		const rs = papeis.get(a.user_id);
		if (!rs || rs.size === 0) return true;
		if (rs.has("admin") || rs.has("admin_master") || rs.has("professor")) return false;
		if (rs.has("aluno")) return true;
		return !rs.has("admin") && !rs.has("professor") && !rs.has("admin_master");
	});
}
async function fetchReservasDetalhadas() {
	const { data, error } = await supabase.from("reservas").select("id, status, presenca, horario_id, alunos(id, nome, telefone, email, genero), horarios!inner(data)").eq("status", "confirmada").gte("horarios.data", dataISOBrasilia(/* @__PURE__ */ new Date(Date.now() - 5184e6)));
	if (error) throw error;
	return data ?? [];
}
async function signedAvatar(path) {
	if (!path) return null;
	if (/^https?:\/\//.test(path)) return path;
	const { data } = await supabase.storage.from("avatars").createSignedUrl(path, 3600);
	return data?.signedUrl ?? null;
}
/** Aulas em que o usuário é o professor responsável. */
async function fetchAulasProfessor(userId) {
	if (!userId) return [];
	const { data, error } = await supabase.from("horarios").select("*, modalidades(nome)").eq("professor_user_id", userId).gte("data", dataISOBrasilia(/* @__PURE__ */ new Date(Date.now() - 6048e5))).order("data", { ascending: true }).order("horario", { ascending: true });
	if (error) throw error;
	return data ?? [];
}
/** Reservas de uma aula, com dados básicos do aluno. */
async function fetchReservasDaAula(horarioId) {
	const { data, error } = await supabase.from("reservas").select("id, status, checkin_em, presenca, alunos(id, nome, genero, telefone)").eq("horario_id", horarioId).order("created_at", { ascending: true });
	if (error) throw error;
	return data ?? [];
}
async function marcarPresenca(reservaId, presenca) {
	const { error } = await supabase.from("reservas").update({
		presenca,
		presenca_em: (/* @__PURE__ */ new Date()).toISOString()
	}).eq("id", reservaId);
	if (error) throw error;
}
async function fazerCheckin(reservaId) {
	const { error } = await supabase.from("reservas").update({ checkin_em: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", reservaId).eq("status", "confirmada");
	if (error) throw error;
}
/** Data/hora de início da aula (horário de Brasília, UTC-3), qualquer que seja o fuso do celular. */
function inicioAula(data, horario) {
	return /* @__PURE__ */ new Date(`${data.slice(0, 10)}T${horario.slice(0, 8)}-03:00`);
}
/** Check-in liberado de 3h antes até 1h depois do início. */
function janelaCheckin(data, horario, agora = /* @__PURE__ */ new Date()) {
	const inicio = inicioAula(data, horario).getTime();
	const ms = agora.getTime();
	if (ms < inicio - 108e5) return "cedo";
	if (ms > inicio + 36e5) return "encerrada";
	return "aberta";
}
async function fetchPlanos() {
	const { data, error } = await supabase.from("planos").select("*").order("ordem", { ascending: true }).order("nome", { ascending: true });
	if (error) throw error;
	return data ?? [];
}
/** Plano vinculado ao aluno (ou null). */
async function fetchMeuPlano(planoId) {
	if (!planoId) return null;
	const { data, error } = await supabase.from("planos").select("*").eq("id", planoId).maybeSingle();
	if (error) throw error;
	return data ?? null;
}
/** Segunda-feira da semana da data informada, em ISO (yyyy-mm-dd). */
function inicioSemanaISO(base = /* @__PURE__ */ new Date()) {
	const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
	const dow = (d.getDay() + 6) % 7;
	d.setDate(d.getDate() - dow);
	return isoLocal(d);
}
/** Quantas aulas confirmadas o aluno tem na semana corrente. */
/** Aulas do plano no mês da data base (Day Use não conta). */
/**
* Plano sem limite de aulas: marcado como ilimitado, de acesso livre ou sem
* limite semanal nem mensal (o mesmo critério que a reserva usa).
*/
function planoSemLimite(plano) {
	if (!plano) return false;
	const p = plano;
	return p.ilimitado === true || p.acesso_livre === true || p.limite_semanal == null && p.limite_mensal == null;
}
/** Aulas que ainda podem ser reservadas: semana, mês ou null quando não há limite. */
function aulasRestantes(plano, reservas) {
	if (!plano || planoSemLimite(plano)) return null;
	const p = plano;
	if (p.limite_semanal != null) return {
		valor: Math.max(p.limite_semanal - aulasNaSemana(reservas), 0),
		periodo: "semana"
	};
	return {
		valor: Math.max(p.limite_mensal - aulasNoMes(reservas), 0),
		periodo: "mês"
	};
}
function aulasNoMes(reservas, base = /* @__PURE__ */ new Date()) {
	const mes = `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, "0")}`;
	return (reservas ?? []).filter((r) => r.status === "confirmada" && !(Array.isArray(r.day_uses) && r.day_uses.length > 0) && r.horarios && !r.horarios.cancelada && String(r.horarios.data).slice(0, 7) === mes).length;
}
function aulasNaSemana(reservas, base = /* @__PURE__ */ new Date()) {
	const ini = inicioSemanaISO(base);
	const fimDate = /* @__PURE__ */ new Date(`${ini}T00:00:00`);
	fimDate.setDate(fimDate.getDate() + 7);
	const fim = isoLocal(fimDate);
	return (reservas ?? []).filter((r) => r.status === "confirmada" && !(Array.isArray(r.day_uses) && r.day_uses.length > 0) && r.horarios && !r.horarios.cancelada && r.horarios.data >= ini && r.horarios.data < fim).length;
}
function precoBRL(centavos) {
	return ((centavos ?? 0) / 100).toLocaleString("pt-BR", {
		style: "currency",
		currency: "BRL"
	});
}
/** Sinalizador de recorrência do contrato, ou null se não houver. */
function situacaoRecorrencia(c) {
	if (!c) return null;
	if (c.recorrencia_ativa) return {
		ativa: true,
		label: "Recorrente no cartão"
	};
	if (c.recorrencia_solicitada) return {
		ativa: false,
		label: "Recorrência aguardando ativação"
	};
	return null;
}
var eventoLabel = {
	contratacao: "Contratação",
	renovacao: "Renovação",
	upgrade: "Upgrade",
	downgrade: "Downgrade",
	cancelamento: "Cancelamento",
	reativacao: "Reativação"
};
var statusLabel = {
	ativo: "Ativo",
	proximo_vencimento: "Próximo do vencimento",
	vencido: "Vencido",
	cancelado: "Cancelado",
	aguardando_pagamento: "Aguardando pagamento"
};
/** Status efetivo do contrato considerando as datas (o cancelamento sempre prevalece). */
function statusContrato(c, hoje = /* @__PURE__ */ new Date()) {
	if (!c) return null;
	if (c.status === "aguardando_pagamento") return "aguardando_pagamento";
	if (c.status === "cancelado") return "cancelado";
	const ref = c.proximo_vencimento ?? c.data_fim;
	if (!ref) return "ativo";
	const alvo = (/* @__PURE__ */ new Date(`${ref}T00:00:00`)).getTime();
	const dias = Math.ceil((alvo - hoje.getTime()) / 864e5);
	if (dias < 0) return "vencido";
	if (dias <= 7) return "proximo_vencimento";
	return "ativo";
}
async function fetchHistoricoPlanos(alunoId) {
	if (!alunoId) return [];
	const { data, error } = await supabase.from("plano_historico").select("*").eq("aluno_id", alunoId).order("created_at", { ascending: false });
	if (error) throw error;
	return data ?? [];
}
async function fetchContratos(alunoId) {
	if (!alunoId) return [];
	const { data, error } = await supabase.from("aluno_planos").select("*, planos(nome)").eq("aluno_id", alunoId).order("created_at", { ascending: false });
	if (error) throw error;
	return data ?? [];
}
/** Todos os contratos (uso administrativo), para calcular situação por aluno. */
async function fetchTodosContratos() {
	const { data, error } = await supabase.from("aluno_planos").select("*, planos(nome)").order("created_at", { ascending: false });
	if (error) throw error;
	return data ?? [];
}
/** Mapa aluno_id → contrato vigente. */
function mapaContratos(contratos) {
	const map = /* @__PURE__ */ new Map();
	for (const c of contratos) if (!map.has(c.aluno_id) && c.status !== "cancelado" && c.status !== "aguardando_pagamento") map.set(c.aluno_id, c);
	return map;
}
/** Contrato vigente (o mais recente não cancelado). */
function contratoAtual(contratos) {
	return contratos.find((c) => c.status !== "cancelado" && c.status !== "aguardando_pagamento") ?? null;
}
async function fetchPagamentos(alunoId) {
	if (!alunoId) return [];
	const { data, error } = await supabase.from("pagamentos").select("id, aluno_id, plano_id, aluno_plano_id, valor_centavos, forma_pagamento, status, pago_em, registrado_por, created_at").eq("aluno_id", alunoId).order("pago_em", { ascending: false });
	if (error) throw error;
	return data ?? [];
}
async function fetchPerformances(alunoId) {
	if (!alunoId) return [];
	const { data, error } = await supabase.from("performances").select("*").eq("aluno_id", alunoId).order("data", { ascending: false }).order("created_at", { ascending: false });
	if (error) throw error;
	return data ?? [];
}
/** Vagas ocupadas (inscrições confirmadas) por evento. */
async function fetchEventosOcupacao() {
	const { data, error } = await supabase.rpc("eventos_ocupacao");
	if (error) throw error;
	return new Map((data ?? []).map((r) => [r.evento_id, r.inscritos]));
}
/** IDs dos eventos em que o aluno está inscrito. */
async function fetchMinhasInscricoesEventos(alunoId) {
	if (!alunoId) return /* @__PURE__ */ new Set();
	const { data, error } = await supabase.from("evento_inscricoes").select("evento_id").eq("aluno_id", alunoId).eq("status", "confirmada");
	if (error) throw error;
	return new Set((data ?? []).map((r) => r.evento_id));
}
/** Mensagem amigável para os erros de inscrição em evento. */
function erroInscricaoEvento(e) {
	const msg = e instanceof Error ? e.message : String(e?.message ?? e ?? "");
	if (msg.includes("EVENT_FULL")) return "As vagas deste evento esgotaram.";
	if (msg.includes("EVENT_CLOSED")) return "As inscrições deste evento estão encerradas.";
	if (msg.includes("EVENT_PAST")) return "Este evento já aconteceu.";
	if (msg.includes("EVENT_STUDENT_INACTIVE")) return "Sua ficha está inativa. Fale com o estúdio.";
	if (msg.includes("EVENT_STUDENT_ONLY")) return "Apenas alunos podem se inscrever em eventos.";
	return "Não foi possível concluir. Tente de novo.";
}
/** Eventos visíveis: alunos recebem apenas os publicados (regra aplicada no banco). */
async function fetchEventos() {
	const { data, error } = await supabase.from("eventos").select("*").order("data", { ascending: false }).order("horario", { ascending: false });
	if (error) throw error;
	return data ?? [];
}
/** Posições ativas do aluno na lista de espera, por aula. */
async function fetchMinhaListaEspera(alunoId) {
	if (!alunoId) return [];
	const { data, error } = await supabase.from("lista_espera").select("*").eq("aluno_id", alunoId).in("status", ["aguardando", "oportunidade_disponivel"]).order("created_at", { ascending: true });
	if (error) throw error;
	return data ?? [];
}
async function fetchIndicadoresAulas(desdeISO) {
	const { data, error } = await supabase.rpc("indicadores_aulas", { desde: desdeISO });
	if (error) throw error;
	return data ?? [];
}
/** Soma as aulas: frequência, faltas, ocupação média e a procura por turma e horário. */
function resumirIndicadores(aulas, { contarFila = false } = {}) {
	let presentes = 0, faltas = 0, canceladas = 0, confirmadas = 0, somaOcupacao = 0, aulasComVaga = 0;
	const porModalidade = /* @__PURE__ */ new Map();
	const porHora = /* @__PURE__ */ new Map();
	const soma = (m, k, n) => n && m.set(k, (m.get(k) ?? 0) + n);
	for (const a of aulas) {
		presentes += a.presentes;
		faltas += a.faltas;
		canceladas += a.canceladas;
		confirmadas += a.confirmadas;
		if (a.confirmadas > 0 && a.limite_vagas > 0) {
			somaOcupacao += a.confirmadas / a.limite_vagas;
			aulasComVaga++;
		}
		const procura = a.confirmadas + (contarFila ? a.fila : 0);
		soma(porModalidade, a.modalidade, procura);
		soma(porHora, a.horario, procura);
	}
	const avaliadas = presentes + faltas;
	return {
		presentes,
		faltas,
		canceladas,
		confirmadas,
		frequencia: avaliadas > 0 ? Math.round(presentes / avaliadas * 100) : 0,
		ocupacaoMedia: aulasComVaga > 0 ? Math.round(somaOcupacao / aulasComVaga * 100) : 0,
		porModalidade,
		porHora
	};
}
function diasAtrasISO(dias, base = /* @__PURE__ */ new Date()) {
	const d = new Date(base);
	d.setDate(d.getDate() - dias);
	return isoLocal(d);
}
// node_modules/.nitro/vite/services/ssr/assets/button-BTKjdqdb.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
// node_modules/.nitro/vite/services/ssr/assets/router-BGDucQXN.js
var styles_default = "/assets/styles-DI_oz1PW.css";
function avisarErroTela(error) {
	if (typeof window === "undefined") return;
	const e = error instanceof Error ? error : new Error(String(error));
	fetch("/api/erro-tela", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({
			mensagem: e.message,
			pilha: e.stack,
			rota: window.location.pathname
		}),
		keepalive: true
	}).catch(() => {});
}
var ADMIN_MASTER_EMAIL = "epilif.cire@gmail.com";
var AuthContext = (0, import_react.createContext)({
	session: null,
	user: null,
	perfil: null,
	aluno: null,
	isAdmin: false,
	isAdminMaster: false,
	isProfessor: false,
	loading: true,
	refresh: async () => {},
	signOut: async () => {}
});
function AuthProvider({ children }) {
	const [session, setSession] = (0, import_react.useState)(null);
	const [perfil, setPerfil] = (0, import_react.useState)(null);
	const [aluno, setAluno] = (0, import_react.useState)(null);
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(false);
	const [isProfessor, setIsProfessor] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(true);
	async function loadExtras(userId) {
		if (!userId) {
			setPerfil(null);
			setAluno(null);
			setIsAdmin(false);
			setIsProfessor(false);
			return;
		}
		const [{ data: p }, { data: roles }, { data: a }] = await Promise.all([
			supabase.from("profiles").select("id,nome,telefone,foto_url,username").eq("id", userId).maybeSingle(),
			supabase.from("user_roles").select("role").eq("user_id", userId),
			supabase.from("alunos").select("id,nome,telefone,email,genero,foto_url,nascimento_mascarado,plano_id,endereco,contato_emergencia,observacoes").eq("user_id", userId).maybeSingle()
		]);
		setPerfil(p ?? null);
		const admin = Boolean(roles?.some((r) => String(r.role) === "admin"));
		setIsAdmin(admin);
		setIsProfessor(Boolean(roles?.some((r) => String(r.role) === "professor")));
		let ficha = a ?? null;
		if (!ficha && !admin) {
			const { error } = await supabase.rpc("ensure_current_student");
			if (!error) {
				const { data: novo } = await supabase.from("alunos").select("id,nome,telefone,email,genero,foto_url,nascimento_mascarado,plano_id,endereco,contato_emergencia,observacoes").eq("user_id", userId).maybeSingle();
				ficha = novo ?? null;
			}
		}
		setAluno(ficha);
	}
	(0, import_react.useEffect)(() => {
		let active = true;
		const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
			if (!active) return;
			setSession(s);
			if (!s) {
				setPerfil(null);
				setAluno(null);
				setIsAdmin(false);
				setIsProfessor(false);
			}
		});
		supabase.auth.getSession().then(async ({ data }) => {
			if (!active) return;
			setSession(data.session);
			await loadExtras(data.session?.user.id);
			setLoading(false);
		});
		return () => {
			active = false;
			sub.subscription.unsubscribe();
		};
	}, []);
	const userId = session?.user?.id;
	(0, import_react.useEffect)(() => {
		if (!userId) return;
		loadExtras(userId);
	}, [userId]);
	const isAdminMaster = (session?.user?.email ?? "").toLowerCase() === ADMIN_MASTER_EMAIL;
	const value = {
		session,
		user: session?.user ?? null,
		perfil,
		aluno,
		isAdmin: isAdmin || isAdminMaster,
		isAdminMaster,
		isProfessor,
		loading,
		refresh: async () => loadExtras(session?.user.id),
		signOut: async () => {
			await supabase.auth.signOut();
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value,
		children
	});
}
var useAuth = () => (0, import_react.useContext)(AuthContext);
var promptGuardado = null;
var ouvintes = /* @__PURE__ */ new Set();
var avisar$1 = () => ouvintes.forEach((f) => f());
if (typeof window !== "undefined") {
	window.addEventListener("beforeinstallprompt", (e) => {
		e.preventDefault();
		promptGuardado = e;
		avisar$1();
	});
	window.addEventListener("appinstalled", () => {
		promptGuardado = null;
		avisar$1();
	});
}
function emModoApp() {
	if (typeof window === "undefined") return false;
	return window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
}
function ehIOS() {
	if (typeof navigator === "undefined") return false;
	return /iphone|ipad|ipod/i.test(navigator.userAgent);
}
/** Estado da instalação: só oferece quando o navegador permite. */
function useInstalarApp() {
	const disponivel = (0, import_react.useSyncExternalStore)((f) => {
		ouvintes.add(f);
		return () => ouvintes.delete(f);
	}, () => Boolean(promptGuardado), () => false);
	const instalado = typeof window !== "undefined" && emModoApp();
	async function instalar() {
		if (!promptGuardado) return;
		await promptGuardado.prompt();
		await promptGuardado.userChoice;
		promptGuardado = null;
		avisar$1();
	}
	return {
		instalado,
		podeInstalar: disponivel && !instalado,
		/** iPhone não tem botão de instalar: mostra a instrução do Safari. */
		mostrarDicaIOS: !instalado && ehIOS(),
		instalar
	};
}
/** Registra o service worker (só em produção) e mostra o cartão de versão nova. Só recarrega depois do "Atualizar agora". */
function PwaManager() {
	const [nova, setNova] = (0, import_react.useState)(null);
	const [atualizando, setAtualizando] = (0, import_react.useState)(false);
	const pediu = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (!("serviceWorker" in navigator)) return;
		const aoTrocar = () => {
			if (!pediu.current) return;
			pediu.current = false;
			window.location.reload();
		};
		navigator.serviceWorker.addEventListener("controllerchange", aoTrocar);
		const oferecer = (sw) => {
			const versao = new URL(sw.scriptURL).searchParams.get("v") ?? "";
			if (versao === "2.0.2") sw.postMessage("SKIP_WAITING");
			else setNova({
				sw,
				versao
			});
		};
		let timer;
		let verificar;
		navigator.serviceWorker.register(`/sw.js?v=${encodeURIComponent("2.0.2")}`, { scope: "/" }).then((reg) => {
			if (reg.waiting && navigator.serviceWorker.controller) oferecer(reg.waiting);
			reg.addEventListener("updatefound", () => {
				const novo = reg.installing;
				novo?.addEventListener("statechange", () => {
					if (novo.state === "installed" && navigator.serviceWorker.controller) oferecer(novo);
				});
			});
			const conferir = async () => {
				if (!navigator.onLine) return;
				try {
					const { versao } = await (await fetch("/health", { cache: "no-store" })).json();
					if (versao && versao !== "2.0.2") await navigator.serviceWorker.register(`/sw.js?v=${encodeURIComponent(versao)}`, { scope: "/" });
					else await reg.update();
				} catch {}
			};
			verificar = () => {
				if (document.visibilityState === "visible") conferir();
			};
			document.addEventListener("visibilitychange", verificar);
			timer = window.setInterval(() => void conferir(), 18e5);
		}).catch((err) => console.warn("Service worker não registrado:", err));
		return () => {
			navigator.serviceWorker.removeEventListener("controllerchange", aoTrocar);
			if (verificar) document.removeEventListener("visibilitychange", verificar);
			window.clearInterval(timer);
		};
	}, []);
	if (!nova) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		role: "status",
		"aria-live": "polite",
		className: "fixed inset-x-3 bottom-[calc(76px+env(safe-area-inset-bottom))] z-[60] rounded-2xl border border-[#B49B63]/40 bg-card p-4 text-card-foreground shadow-2xl md:inset-x-auto md:right-6 md:bottom-6 md:w-[340px]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xl tracking-wide text-[#B49B63]",
				children: "VERSÃO NOVA DO APP"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-0.5 text-sm text-muted-foreground",
				children: [
					"v",
					"2.0.2",
					" → v",
					nova.versao
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "flex-1",
					disabled: atualizando,
					onClick: () => {
						setAtualizando(true);
						pediu.current = true;
						nova.sw.postMessage("SKIP_WAITING");
					},
					children: atualizando ? "Atualizando…" : "Atualizar agora"
				}), !atualizando && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					className: "flex-1",
					onClick: () => setNova(null),
					children: "Depois"
				})]
			})
		]
	});
}
var bulldog_default = "/assets/bulldog-D9Q-Zrvk.webp";
var MIOLO = `<div class="ab-perto"><div class="ab-chega"><img class="ab-cao" src="${bulldog_default}" alt="Abrindo o Wine Barbell Club" width="1008" height="715"></div></div>`;
/** Só com sessão salva no aparelho: visitante da página inicial nunca vê a abertura. */
var ABERTURA_SCRIPT = `try{if(!/^\\/(privacidade|reset-password)/.test(location.pathname)&&Object.keys(localStorage).some(function(k){return/^sb-.*-auth-token$/.test(k)})){var a=document.createElement("div");a.id="abertura";a.className="abertura";a.innerHTML=${JSON.stringify(MIOLO + `<p class="abertura-demora">Está demorando mais que o normal. Confira a internet.<br><a href="">Tentar de novo</a></p>`)};document.documentElement.appendChild(a)}}catch(e){}`;
var LARGURA = 1008;
var CENTRO = [504, 330];
var PUPILA = [363, 374];
var RAIO = 18;
var ESPERA_MAX = 8e3;
var parado = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
var espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
var quadros = (ms, desenha) => new Promise((fim) => {
	let t0;
	requestAnimationFrame(function quadro(agora) {
		t0 ??= agora;
		const p = Math.min(1, (agora - t0) / ms);
		desenha(p);
		if (p < 1) requestAnimationFrame(quadro);
		else fim();
	});
});
var avisar = null;
/** Do ponto em que o bulldog está, a pupila vai para o meio e cresce até a tela ficar preta; depois o painel aparece. */
async function avancar(camada) {
	const cao = camada.querySelector(".ab-cao");
	camada.style.pointerEvents = "none";
	const chegada = camada.querySelector(".ab-chega").getAnimations();
	await Promise.all(chegada.map((a) => {
		a.playbackRate = 2.5;
		return a.finished.catch(() => {});
	}));
	const tela = document.createElement("canvas");
	const x = tela.getContext("2d");
	if (x && cao.complete && cao.naturalWidth) {
		const L = camada.clientWidth, A = camada.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
		const m = [
			".ab-perto",
			".ab-chega",
			".ab-cao"
		].reduce((t, c) => t.multiply(new DOMMatrix(getComputedStyle(camada.querySelector(c)).transform)), new DOMMatrix());
		const base = cao.offsetWidth / LARGURA;
		const dx = (PUPILA[0] - CENTRO[0]) * base, dy = (PUPILA[1] - CENTRO[1]) * base;
		const x0 = m.a * dx + m.c * dy + m.e, y0 = m.b * dx + m.d * dy + m.f;
		const s0 = Math.hypot(m.a, m.b) * base, giro = Math.atan2(m.b, m.a);
		const s1 = 1.1 * Math.hypot(L, A) / 2 / RAIO;
		tela.width = L * d;
		tela.height = A * d;
		tela.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
		camada.append(tela);
		await quadros(780, (p) => {
			const q = (1 - p) ** 1.5, s = s0 * (s1 / s0) ** p ** 1.9;
			x.setTransform(d, 0, 0, d, 0, 0);
			x.fillStyle = "#000";
			x.fillRect(0, 0, L, A);
			x.translate(L / 2 + x0 * q, A / 2 + y0 * q);
			x.rotate(giro * q);
			x.scale(s, s);
			x.drawImage(cao, -PUPILA[0], -PUPILA[1], LARGURA, 715);
		});
	}
	await quadros(260, (p) => {
		camada.style.opacity = String(1 - p);
	});
}
/** Baixa a foto antes, para o bulldog já aparecer inteiro no primeiro login. */
var prepararBulldog = () => {
	new Image().src = bulldog_default;
};
async function entrarComBulldog(ir) {
	if (avisar || parado()) {
		await ir();
		return;
	}
	const camada = document.createElement("div");
	camada.className = "abertura abertura-entrar";
	camada.innerHTML = MIOLO;
	const pronto = new Promise((ok) => {
		avisar = ok;
	});
	document.body.append(camada);
	try {
		await espera(280);
		await ir();
		await Promise.all([espera(1100), Promise.race([pronto, espera(ESPERA_MAX)])]);
		await avancar(camada);
	} finally {
		avisar = null;
		camada.remove();
	}
}
/** anima: false no login e nas telas de erro. Chamar de novo não faz nada. */
async function painelPronto({ anima = true } = {}) {
	if (avisar) return avisar();
	const camada = document.getElementById("abertura");
	if (!camada || camada.dataset.saindo) return;
	const apareceu = getComputedStyle(camada).visibility === "visible";
	if (!anima || !apareceu || parado()) return camada.remove();
	camada.dataset.saindo = "1";
	try {
		await avancar(camada);
	} finally {
		camada.remove();
	}
}
/** 404 e erro de tela com a identidade do Wine: o bulldog fazendo repetições, versão e assinatura. */
function TelaAviso({ titulo, numero, texto, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-dvh flex-col items-center justify-center bg-background px-5 py-10 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "aviso-cao-caixa",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: bulldog_default,
					alt: "",
					width: 1008,
					height: 715,
					className: "aviso-cao"
				})
			}),
			numero && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 font-display text-7xl leading-none text-gold-gradient",
				children: numero
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-2xl uppercase tracking-wide text-foreground",
				children: titulo
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-sm text-sm text-muted-foreground",
				children: texto
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex flex-wrap justify-center gap-2",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "mt-12 text-[11px] text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"by:",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://www.efcsys.com",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "hover:text-foreground",
						children: "efcsys"
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-0.5 text-[10px]",
					children: ["v", "2.0.2"]
				})]
			})
		]
	});
}
var BOTAO = "inline-flex min-h-11 items-center justify-center rounded-md px-5 text-sm font-medium transition-colors";
function NotFoundComponent() {
	(0, import_react.useEffect)(() => {
		painelPronto({ anima: false });
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TelaAviso, {
		numero: "404",
		titulo: "Página não encontrada",
		texto: "O bulldog procurou em todo o box e não achou esta página. Ela pode ter mudado de lugar.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			className: `${BOTAO} bg-primary text-primary-foreground hover:opacity-90`,
			children: "Voltar ao início"
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		painelPronto({ anima: false });
		avisarErroTela(error);
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TelaAviso, {
		titulo: "Esta página não carregou",
		texto: "Algo deu errado do nosso lado. Tente de novo ou volte para o início.",
		children: [
			false,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => {
					router.invalidate();
					reset();
				},
				className: `${BOTAO} bg-primary text-primary-foreground hover:opacity-90`,
				children: "Tentar novamente"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "/",
				className: `${BOTAO} border border-input bg-background text-foreground hover:bg-accent`,
				children: "Início"
			})
		]
	});
}
var Route$41 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content"
			},
			{ title: "Wine Barbell Club — LPO e Treino Híbrido" },
			{
				name: "description",
				content: "App do Wine Barbell Club: agende aulas de LPO e híbrido, acompanhe o WOD do dia e reserve seu horário."
			},
			{
				name: "theme-color",
				content: "#0A0A0A"
			},
			{
				name: "apple-mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "black-translucent"
			},
			{
				name: "apple-mobile-web-app-title",
				content: "Wine Barbell Club"
			},
			{
				property: "og:title",
				content: "Wine Barbell Club — LPO e Treino Híbrido"
			},
			{
				property: "og:description",
				content: "App do Wine Barbell Club: agende aulas de LPO e híbrido, acompanhe o WOD do dia e reserve seu horário."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: "Wine Barbell Club — LPO e Treino Híbrido"
			},
			{
				name: "twitter:description",
				content: "App do Wine Barbell Club: agende aulas de LPO e híbrido, acompanhe o WOD do dia e reserve seu horário."
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;600&display=swap"
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/icons/apple-touch-icon.png"
			},
			{
				rel: "icon",
				type: "image/png",
				href: "/favicon.png"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "pt-BR",
		className: "dark",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: ABERTURA_SCRIPT } }),
			children,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
function AuthSync() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		const { data } = supabase.auth.onAuthStateChange((event) => {
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
			router.invalidate();
		});
		return () => data.subscription.unsubscribe();
	}, [router]);
	return null;
}
function RootComponent() {
	const { queryClient } = Route$41.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthSync, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PwaManager, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
				position: "top-center",
				theme: "dark",
				richColors: true
			})
		] }) })
	});
}
var carregarVitrine = createServerFn({ method: "GET" }).handler(createSsrRpc("2b8831580a55bc380407a3d0b6918d4cc46f7c1406bcf4993262e95219ebb112"));
var SITE = {
	url: "https://winebarbellclub.efcsys.com",
	nome: "Wine Barbell Club",
	sigla: "WBC",
	razaoSocial: "Wine Barbell Club Ltda.",
	cnpj: "60.107.101/0001-98",
	cidade: "Aracaju",
	uf: "SE",
	/** Endereço da academia (confirmado pelo Eric). Só aparece com `enderecoConfirmado: true`. */
	endereco: {
		rua: "Rua Dr. Bráulio Costa, 454",
		bairro: "Atalaia",
		cep: "49037-090"
	},
	enderecoConfirmado: true,
	/** @ do Instagram sem o "@" (deixe vazio enquanto não tiver). */
	instagram: "winebarbellclub",
	/** WhatsApp da academia com DDD, ex.: "(79) 99999-8877" (vazio = sem botão). */
	whatsapp: "(79) 99967-9864",
	titulo: "Wine Barbell Club — LPO e Treino Híbrido em Aracaju",
	descricao: "Levantamento de Peso Olímpico (LPO), treino híbrido e calistenia em Aracaju-SE. Reserve suas aulas pelo app, acompanhe o WOD do dia e treine com o Wine Barbell Club.",
	imagem: "/og.png"
};
/** Link do Google Maps para a academia (pelo nome + cidade, ou pelo endereço confirmado). */
function linkMapa() {
	const alvo = SITE.enderecoConfirmado ? `${SITE.nome}, ${SITE.endereco.rua} - ${SITE.endereco.bairro}, ${SITE.cidade} - ${SITE.uf}` : `${SITE.nome} ${SITE.cidade} ${SITE.uf}`;
	return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alvo)}`;
}
/** Dados estruturados (schema.org) de academia para o Google. */
function dadosEstruturados() {
	const endereco = {
		"@type": "PostalAddress",
		addressLocality: SITE.cidade,
		addressRegion: SITE.uf,
		addressCountry: "BR"
	};
	if (SITE.enderecoConfirmado) {
		endereco.streetAddress = SITE.endereco.rua;
		endereco.postalCode = SITE.endereco.cep;
	}
	const sameAs = SITE.instagram ? [`https://www.instagram.com/${SITE.instagram}/`] : [];
	return {
		"@context": "https://schema.org",
		"@type": "ExerciseGym",
		name: SITE.nome,
		alternateName: SITE.sigla,
		legalName: SITE.razaoSocial,
		taxID: SITE.cnpj,
		description: SITE.descricao,
		url: `${SITE.url}/`,
		image: `${SITE.url}${SITE.imagem}`,
		logo: `${SITE.url}/logo.png`,
		address: endereco,
		areaServed: `${SITE.cidade} - ${SITE.uf}`,
		...sameAs.length ? { sameAs } : {},
		...SITE.whatsapp ? { telephone: "+55 79 99967-9864" } : {}
	};
}
var $$splitComponentImporter$30 = () => import("./routes-CkggRfPq.mjs");
var Route$40 = createFileRoute("/")({
	loader: () => carregarVitrine(),
	component: lazyRouteComponent($$splitComponentImporter$30, "component"),
	head: () => ({
		meta: [
			{ title: SITE.titulo },
			{
				name: "description",
				content: SITE.descricao
			},
			{
				name: "robots",
				content: "index, follow"
			},
			{
				property: "og:title",
				content: SITE.titulo
			},
			{
				property: "og:description",
				content: SITE.descricao
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:url",
				content: `${SITE.url}/`
			},
			{
				property: "og:image",
				content: `${SITE.url}${SITE.imagem}`
			},
			{
				property: "og:locale",
				content: "pt_BR"
			},
			{
				property: "og:site_name",
				content: SITE.nome
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: SITE.titulo
			},
			{
				name: "twitter:description",
				content: SITE.descricao
			},
			{
				name: "twitter:image",
				content: `${SITE.url}${SITE.imagem}`
			}
		],
		links: [{
			rel: "canonical",
			href: `${SITE.url}/`
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(dadosEstruturados())
		}]
	})
});
var $$splitComponentImporter$29 = () => import("./route-CP9Dktl2.mjs");
/**
* Administração entra com senha + Google Authenticator. Sessão de admin sem o código (abrir já logado,
* Google, senha recuperada) ou admin que ainda não cadastrou para aqui, antes do painel. Aluno e professor passam direto.
*/
/** Avisa a abertura quando o painel já tem o nome da pessoa. Sem resposta, abre assim mesmo. */
var Route$39 = createFileRoute("/_authenticated")({
	ssr: false,
	head: () => ({ meta: [{
		name: "robots",
		content: "noindex, nofollow"
	}] }),
	beforeLoad: async () => {
		const { data, error } = await supabase.auth.getUser();
		if (error || !data.user) throw redirect({ to: "/auth" });
		const meta = data.user.app_metadata ?? {};
		if (meta.trocar_senha) {
			if (meta.provisoria_expira_em && new Date(meta.provisoria_expira_em) < /* @__PURE__ */ new Date()) {
				await supabase.auth.signOut();
				throw redirect({ to: "/auth" });
			}
			throw redirect({ to: "/reset-password" });
		}
		return { user: data.user };
	},
	component: lazyRouteComponent($$splitComponentImporter$29, "component")
});
var $$splitComponentImporter$28 = () => import("./auth-Bg1lz7pp.mjs");
var Route$38 = createFileRoute("/auth")({
	component: lazyRouteComponent($$splitComponentImporter$28, "component"),
	head: () => ({ meta: [
		{
			name: "robots",
			content: "noindex, follow"
		},
		{ title: "Entrar — Wine Barbell Club" },
		{
			name: "description",
			content: "Acesse sua conta do Wine Barbell Club para agendar suas aulas."
		},
		{
			property: "og:title",
			content: "Entrar — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Acesse sua conta do Wine Barbell Club."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
/** Saúde para a Shard Cloud: 503 quando o banco (via PostgREST) ou o login não respondem. */
async function responde(url) {
	try {
		return (await fetch(url, { signal: AbortSignal.timeout(2e3) })).ok;
	} catch {
		return false;
	}
}
var Route$37 = createFileRoute("/health")({ server: { handlers: { GET: async () => {
	const pronto = process.env.WINE_PRONTO;
	const banco = pronto ? await responde(pronto) : true;
	const login = process.env.WINE_AUTH ? await responde(`${process.env.WINE_AUTH}/health`) : true;
	const ok = banco && login;
	return new Response(JSON.stringify({
		ok,
		banco,
		login,
		versao: "2.0.2"
	}), {
		status: ok ? 200 : 503,
		headers: {
			"content-type": "application/json",
			"cache-control": "no-store"
		}
	});
} } } });
var $$splitComponentImporter$27 = () => import("./privacidade-DYPt7AFX.mjs");
var Route$36 = createFileRoute("/privacidade")({
	component: lazyRouteComponent($$splitComponentImporter$27, "component"),
	head: () => ({
		meta: [
			{ title: `Política de privacidade — ${SITE.nome}` },
			{
				name: "description",
				content: `Como o ${SITE.nome} coleta, usa e protege seus dados.`
			},
			{
				property: "og:title",
				content: `Política de privacidade — ${SITE.nome}`
			},
			{
				property: "og:type",
				content: "website"
			}
		],
		links: [{
			rel: "canonical",
			href: `${SITE.url}/privacidade`
		}]
	})
});
var $$splitComponentImporter$26 = () => import("./reset-password-_BuHRgVI.mjs");
var Route$35 = createFileRoute("/reset-password")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$26, "component"),
	beforeLoad: async () => {
		const { data } = await supabase.auth.getUser();
		if (!data.user) throw redirect({ to: "/auth" });
	},
	head: () => ({ meta: [{
		name: "robots",
		content: "noindex, nofollow"
	}, { title: "Crie sua senha — Wine Barbell Club" }] })
});
var $$splitComponentImporter$25 = () => import("./agenda-B5i2WGs7.mjs");
var Route$34 = createFileRoute("/_authenticated/agenda")({
	component: lazyRouteComponent($$splitComponentImporter$25, "component"),
	head: () => ({ meta: [
		{ title: "Agenda de aulas — Wine Barbell Club" },
		{
			name: "description",
			content: "Veja as próximas aulas, vagas restantes e reserve seu lugar no Wine Barbell Club."
		},
		{
			property: "og:title",
			content: "Agenda de aulas — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Próximas aulas e reservas do estúdio."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$24 = () => import("./app-CxgvnZo0.mjs");
var Route$33 = createFileRoute("/_authenticated/app")({
	component: lazyRouteComponent($$splitComponentImporter$24, "component"),
	head: () => ({ meta: [
		{ title: "Meu painel — Wine Barbell Club" },
		{
			name: "description",
			content: "Próxima aula, atalhos e avisos do Wine Barbell Club."
		},
		{
			property: "og:title",
			content: "Meu painel — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Sua próxima aula e atalhos rápidos do estúdio."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$23 = () => import("./checkin-CydD38Nr.mjs");
var Route$32 = createFileRoute("/_authenticated/checkin")({
	component: lazyRouteComponent($$splitComponentImporter$23, "component"),
	head: () => ({ meta: [
		{ title: "Check-in de aulas — Wine Barbell Club" },
		{
			name: "description",
			content: "Confirme sua presença nas aulas reservadas do Wine Barbell Club."
		},
		{
			property: "og:title",
			content: "Check-in de aulas — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Confirme sua presença nas aulas reservadas."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$22 = () => import("./eventos-BqZNvHPE.mjs");
var Route$31 = createFileRoute("/_authenticated/eventos")({
	component: lazyRouteComponent($$splitComponentImporter$22, "component"),
	head: () => ({ meta: [
		{ title: "Eventos — Wine Barbell Club" },
		{
			name: "description",
			content: "Confira os próximos eventos, competições e encontros do Wine Barbell Club."
		},
		{
			property: "og:title",
			content: "Eventos — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Agenda de eventos do estúdio Wine Barbell Club."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] })
});
function EventoImagem({ path, alt }) {
	const [url, setUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let ativo = true;
		signedAvatar(path).then((u) => ativo && setUrl(u));
		return () => {
			ativo = false;
		};
	}, [path]);
	if (!url) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: url,
		alt,
		loading: "lazy",
		className: "h-40 w-full object-cover"
	});
}
var $$splitComponentImporter$21 = () => import("./financeiro-BFUrZSsg.mjs");
var Route$30 = createFileRoute("/_authenticated/financeiro")({
	component: lazyRouteComponent($$splitComponentImporter$21, "component"),
	head: () => ({ meta: [
		{ title: "Meu plano e financeiro — Wine Barbell Club" },
		{
			name: "description",
			content: "Acompanhe seu plano atual, vigência do contrato, próximo vencimento, valor e histórico de alterações."
		},
		{
			property: "og:title",
			content: "Meu plano e financeiro — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Vigência, vencimento, status e histórico do seu plano no estúdio."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$20 = () => import("./notificacoes-CRkfwOY_.mjs");
var Route$29 = createFileRoute("/_authenticated/notificacoes")({ component: lazyRouteComponent($$splitComponentImporter$20, "component") });
var $$splitComponentImporter$19 = () => import("./perfil-DmwbW94C.mjs");
var Route$28 = createFileRoute("/_authenticated/perfil")({
	component: lazyRouteComponent($$splitComponentImporter$19, "component"),
	head: () => ({ meta: [
		{ title: "Meu perfil — Wine Barbell Club" },
		{
			name: "description",
			content: "Seus dados, histórico de aulas e configurações da conta."
		},
		{
			property: "og:title",
			content: "Meu perfil — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Dados pessoais e histórico de aulas."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$18 = () => import("./performance-CHG6QeSF.mjs");
var Route$27 = createFileRoute("/_authenticated/performance")({
	component: lazyRouteComponent($$splitComponentImporter$18, "component"),
	head: () => ({ meta: [
		{ title: "Performance — Wine Barbell Club" },
		{
			name: "description",
			content: "Registre suas marcas e acompanhe sua evolução por exercício."
		},
		{
			property: "og:title",
			content: "Performance — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Histórico de cargas e evolução nos treinos."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
/** Gráfico de linha simples (SVG) da evolução de carga. */
var $$splitComponentImporter$17 = () => import("./planos-OUWilie5.mjs");
var Route$26 = createFileRoute("/_authenticated/planos")({
	component: lazyRouteComponent($$splitComponentImporter$17, "component"),
	head: () => ({ meta: [
		{ title: "Planos e upgrade — Wine Barbell Club" },
		{
			name: "description",
			content: "Compare os planos do Wine Barbell Club, veja limites de aulas por semana e faça upgrade do seu plano."
		},
		{
			property: "og:title",
			content: "Planos e upgrade — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Compare os planos do estúdio e escolha o ideal para sua rotina de treinos."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$16 = () => import("./wod-BQ8FIaQl.mjs");
var Route$25 = createFileRoute("/_authenticated/wod")({
	component: lazyRouteComponent($$splitComponentImporter$16, "component"),
	head: () => ({ meta: [
		{ title: "WOD do dia — Wine Barbell Club" },
		{
			name: "description",
			content: "Treino do dia por modalidade: objetivo, exercícios, séries, repetições e tempo."
		},
		{
			property: "og:title",
			content: "WOD do dia — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Confira o treino do dia do estúdio."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var LIMITE_BYTES = 5e3;
var POR_MINUTO = 10;
var tentativas = /* @__PURE__ */ new Map();
function limitar(ip) {
	const agora = Date.now();
	const t = tentativas.get(ip);
	if (!t || agora - t.desde > 6e4) {
		if (tentativas.size > 5e3) tentativas.clear();
		tentativas.set(ip, {
			n: 1,
			desde: agora
		});
		return true;
	}
	return ++t.n <= POR_MINUTO;
}
var corta = (v, max) => String(v ?? "").slice(0, max);
var Route$24 = createFileRoute("/api/erro-tela")({ server: { handlers: { POST: async ({ request }) => {
	const origem = request.headers.get("origin");
	if (origem && origem !== new URL(request.url).origin) return new Response(null, { status: 403 });
	const ips = (request.headers.get("x-forwarded-for") ?? "").split(",").map((v) => v.trim());
	if (!limitar(ips[Math.max(0, ips.length - (Number(process.env.PROXIES) || 2))] || "?")) return new Response(null, { status: 429 });
	const texto = await request.text();
	if (texto.length > LIMITE_BYTES) return new Response(null, { status: 413 });
	let dados = {};
	try {
		dados = JSON.parse(texto);
	} catch {
		return new Response(null, { status: 400 });
	}
	if (!dados.mensagem) return new Response(null, { status: 204 });
	console.error("[erro-tela]", JSON.stringify({
		mensagem: corta(dados.mensagem, 500),
		rota: corta(dados.rota, 200),
		pilha: corta(dados.pilha, 2e3),
		versao: "2.0.2"
	}));
	return new Response(null, { status: 204 });
} } } });
var $$splitComponentImporter$15 = () => import("./admin-Bkc1ceI_.mjs");
var Route$23 = createFileRoute("/_authenticated/admin/")({
	component: lazyRouteComponent($$splitComponentImporter$15, "component"),
	head: () => ({ meta: [
		{ title: "Painel do administrador — Wine Barbell Club" },
		{
			name: "description",
			content: "Visão geral de alunos, turmas e ocupação do estúdio."
		},
		{
			property: "og:title",
			content: "Painel do administrador — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Gestão completa do Wine Barbell Club."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$14 = () => import("./agenda-DxKS5Qol.mjs");
var Route$22 = createFileRoute("/_authenticated/admin/agenda")({
	component: lazyRouteComponent($$splitComponentImporter$14, "component"),
	head: () => ({ meta: [
		{ title: "Agenda do administrador — Wine Barbell Club" },
		{
			name: "description",
			content: "Todas as aulas cadastradas com a lista de alunos reservados em cada turma."
		},
		{
			property: "og:title",
			content: "Agenda do administrador — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Aulas cadastradas e alunos reservados."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$13 = () => import("./alunos-Cwdk451D.mjs");
var Route$21 = createFileRoute("/_authenticated/admin/alunos")({
	validateSearch: (search) => ({
		filtro: typeof search.filtro === "string" ? search.filtro : void 0,
		situacao: search.situacao === "inativos" ? "inativos" : void 0
	}),
	component: lazyRouteComponent($$splitComponentImporter$13, "component"),
	head: () => ({ meta: [
		{ title: "Gestão de alunos — Wine Barbell Club" },
		{
			name: "description",
			content: "Cadastro e edição das fichas dos alunos do estúdio."
		},
		{
			property: "og:title",
			content: "Gestão de alunos — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "CRUD completo de alunos com dados protegidos."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$12 = () => import("./assiduidade-DnH5vWm6.mjs");
var Route$20 = createFileRoute("/_authenticated/admin/assiduidade")({
	component: lazyRouteComponent($$splitComponentImporter$12, "component"),
	head: () => ({ meta: [
		{ title: "Assiduidade — Wine Barbell Club" },
		{
			name: "description",
			content: "Frequência média, faltas, turmas e horários mais procurados do estúdio."
		},
		{
			property: "og:title",
			content: "Assiduidade — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Indicadores de presença e ocupação das turmas."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$11 = () => import("./eventos-BmwIQBI_.mjs");
var Route$19 = createFileRoute("/_authenticated/admin/eventos")({
	component: lazyRouteComponent($$splitComponentImporter$11, "component"),
	head: () => ({ meta: [
		{ title: "Gestão de eventos — Wine Barbell Club" },
		{
			name: "description",
			content: "Crie, publique e edite os eventos do estúdio Wine Barbell Club."
		},
		{
			property: "og:title",
			content: "Gestão de eventos — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Administração dos eventos do estúdio."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
/** Contador de vagas + lista de inscritos (o admin pode remover uma inscrição). */
var $$splitComponentImporter$10 = () => import("./financeiro-CPap_7_Y.mjs");
var Route$18 = createFileRoute("/_authenticated/admin/financeiro")({
	component: lazyRouteComponent($$splitComponentImporter$10, "component"),
	head: () => ({ meta: [
		{ title: "Financeiro dos alunos — Wine Barbell Club" },
		{
			name: "description",
			content: "Contratos, vigências, vencimentos e histórico de planos dos alunos do estúdio."
		},
		{
			property: "og:title",
			content: "Financeiro dos alunos — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Gestão de contratos, status de pagamento e histórico de planos."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$9 = () => import("./horarios-DJl9gK1b.mjs");
var Route$17 = createFileRoute("/_authenticated/admin/horarios")({
	component: lazyRouteComponent($$splitComponentImporter$9, "component"),
	head: () => ({ meta: [
		{ title: "Gestão de horários — Wine Barbell Club" },
		{
			name: "description",
			content: "Crie aulas com modalidade, professor, data, hora e vagas."
		},
		{
			property: "og:title",
			content: "Gestão de horários — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "CRUD das turmas e horários do estúdio."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
/** Limite de segurança para não gerar centenas de aulas por engano. */
/** Datas da série: começa no início e pula de N em N dias até o fim (inclusive). */
/** Liga a aula a uma conta de professor, para ela marcar presença em "Minhas aulas". */
var $$splitComponentImporter$8 = () => import("./modalidades-D-HCFJnm.mjs");
var Route$16 = createFileRoute("/_authenticated/admin/modalidades")({
	component: lazyRouteComponent($$splitComponentImporter$8, "component"),
	head: () => ({ meta: [
		{ title: "Gestão de modalidades — Wine Barbell Club" },
		{
			name: "description",
			content: "Crie e edite as modalidades oferecidas pelo estúdio."
		},
		{
			property: "og:title",
			content: "Gestão de modalidades — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "CRUD de modalidades dinâmicas."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$7 = () => import("./notificacoes-Bhnu345Y.mjs");
var Route$15 = createFileRoute("/_authenticated/admin/notificacoes")({
	component: lazyRouteComponent($$splitComponentImporter$7, "component"),
	head: () => ({ meta: [
		{ title: "Notificações administrativas — Wine Barbell Club" },
		{
			name: "description",
			content: "Área administrativa de comunicados do Wine Barbell Club."
		},
		{
			property: "og:title",
			content: "Notificações administrativas — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Área administrativa de comunicados do estúdio."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$6 = () => import("./planos-D_hm_Eob.mjs");
var Route$14 = createFileRoute("/_authenticated/admin/planos")({
	component: lazyRouteComponent($$splitComponentImporter$6, "component"),
	head: () => ({ meta: [
		{ title: "Gestão de planos — Wine Barbell Club" },
		{
			name: "description",
			content: "Cadastre planos comerciais, valores e o limite semanal de aulas de cada plano."
		},
		{
			property: "og:title",
			content: "Gestão de planos — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Planos, valores e limite semanal de aulas."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$5 = () => import("./treinos-CKErmRyX.mjs");
var Route$13 = createFileRoute("/_authenticated/admin/treinos")({
	component: lazyRouteComponent($$splitComponentImporter$5, "component"),
	head: () => ({ meta: [
		{ title: "Gestão de treinos — Wine Barbell Club" },
		{
			name: "description",
			content: "Publique os WODs por modalidade com séries e repetições."
		},
		{
			property: "og:title",
			content: "Gestão de treinos — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Publicação de WODs do estúdio."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$4 = () => import("./usuarios-S9XY4GvS.mjs");
var Route$12 = createFileRoute("/_authenticated/admin/usuarios")({
	component: lazyRouteComponent($$splitComponentImporter$4, "component"),
	head: () => ({ meta: [
		{ title: "Gestão de usuários — Wine Barbell Club" },
		{
			name: "description",
			content: "Administração: defina os perfis de acesso dos usuários do estúdio."
		},
		{
			property: "og:title",
			content: "Gestão de usuários — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Controle de perfis e acessos do Wine Barbell Club."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
/** Celular perdido ou trocado: apaga o Google Authenticator do admin; ele cadastra de novo na próxima entrada. */
var $$splitComponentImporter$3 = () => import("./whatsapp-B5Ony5R_.mjs");
var Route$11 = createFileRoute("/_authenticated/admin/whatsapp")({
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	head: () => ({ meta: [{ title: "WhatsApp do bot — Wine Barbell Club" }] })
});
/** Para quais números o bot manda os avisos de novo cadastro e de plano escolhido. */
var $$splitComponentImporter$2 = () => import("./modalidades-Bnwja5e-.mjs");
var Route$10 = createFileRoute("/_authenticated/modalidades/")({
	component: lazyRouteComponent($$splitComponentImporter$2, "component"),
	head: () => ({ meta: [
		{ title: "Modalidades — Wine Barbell Club" },
		{
			name: "description",
			content: "Conheça as modalidades do estúdio: LPO, treino híbrido e muito mais."
		},
		{
			property: "og:title",
			content: "Modalidades — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Modalidades oferecidas pelo Wine Barbell Club."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter$1 = () => import("../_id-BV40cGM7.mjs");
var Route$9 = createFileRoute("/_authenticated/modalidades/$id")({
	component: lazyRouteComponent($$splitComponentImporter$1, "component"),
	head: () => ({ meta: [
		{ title: "Modalidade — Wine Barbell Club" },
		{
			name: "description",
			content: "O que é, como funciona a aula, exercícios e benefícios desta modalidade."
		},
		{
			property: "og:title",
			content: "Modalidade — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Detalhes completos da modalidade."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var $$splitComponentImporter = () => import("./aulas-fBHOVjlk.mjs");
var Route$8 = createFileRoute("/_authenticated/professor/aulas")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	head: () => ({ meta: [
		{ title: "Minhas turmas — Wine Barbell Club" },
		{
			name: "description",
			content: "Área do professor: veja suas turmas e registre a presença dos alunos."
		},
		{
			property: "og:title",
			content: "Minhas turmas — Wine Barbell Club"
		},
		{
			property: "og:description",
			content: "Turmas e controle de presença do professor."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
var BOT_CORS = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers": "content-type, x-bot-token",
	"Access-Control-Allow-Methods": "GET, POST, OPTIONS"
};
function botJson(body, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			"content-type": "application/json",
			...BOT_CORS
		}
	});
}
function botPreflight() {
	return new Response(null, {
		status: 204,
		headers: BOT_CORS
	});
}
/** Valida o header x-bot-token contra o segredo server-side WHATSAPP_BOT_TOKEN. */
function botAuthorized(request) {
	const expected = process.env["WHATSAPP_BOT_TOKEN"];
	if (!expected) return false;
	const got = request.headers.get("x-bot-token") ?? "";
	if (got.length !== expected.length) return false;
	let diff = 0;
	for (let i = 0; i < got.length; i++) diff |= got.charCodeAt(i) ^ expected.charCodeAt(i);
	return diff === 0;
}
var botUnauthorized = () => botJson({ error: "unauthorized" }, 401);
/** Avisos com mais de 3 dias sem envio são descartados (não faz sentido avisar tão tarde). */
var JANELA_HORAS = 72;
var marcarSchema$1 = object({ id: string().uuid() });
/**
* Avisos do bot: novo cadastro e plano escolhido (administração + aluno)
* e plano confirmado (só o aluno).
* GET: pendentes + números de destino. POST {id}: marca como enviado (409 se já estava).
*/
var Route$7 = createFileRoute("/api/public/whatsapp/avisos")({ server: { handlers: {
	OPTIONS: async () => botPreflight(),
	GET: async ({ request }) => {
		if (!botAuthorized(request)) return botUnauthorized();
		const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
		const { data: config } = await supabaseAdmin.from("whatsapp_config").select("avisos_ativos, numeros_avisos").eq("id", 1).maybeSingle();
		const cfg = config ?? {
			avisos_ativos: true,
			numeros_avisos: []
		};
		if (!cfg.avisos_ativos) return botJson({
			ativos: false,
			destinos: [],
			avisos: []
		});
		const desde = (/* @__PURE__ */ new Date(Date.now() - JANELA_HORAS * 36e5)).toISOString();
		const { data, error } = await supabaseAdmin.from("whatsapp_avisos_admin").select("id, tipo, aluno_id, nome, telefone, plano, valor_centavos, data_inicio, data_fim, criado_em").is("enviado_em", null).gte("criado_em", desde).order("criado_em", { ascending: true }).limit(30);
		if (error) return botJson({ error: error.message }, 500);
		const avisos = data ?? [];
		const ids = [...new Set(avisos.map((a) => a.aluno_id).filter(Boolean))];
		const { data: alunos } = ids.length ? await supabaseAdmin.from("alunos").select("id, user_id, nome, telefone, codigo_wbc, whatsapp_optin").in("id", ids) : { data: [] };
		const userIds = (alunos ?? []).map((a) => a.user_id).filter(Boolean);
		const { data: perfis } = userIds.length ? await supabaseAdmin.from("profiles").select("id, username").in("id", userIds) : { data: [] };
		const alunoMap = new Map((alunos ?? []).map((a) => [a.id, a]));
		const userMap = new Map((perfis ?? []).map((p) => [p.id, p.username]));
		return botJson({
			ativos: true,
			destinos: (cfg.numeros_avisos ?? []).filter(Boolean),
			avisos: avisos.map((a) => {
				const al = a.aluno_id ? alunoMap.get(a.aluno_id) : void 0;
				return {
					id: a.id,
					tipo: a.tipo,
					nome: al?.nome || a.nome || "Aluno",
					telefone: al?.telefone || a.telefone || null,
					usuario: al?.user_id ? userMap.get(al.user_id) ?? null : null,
					codigo_wbc: al?.codigo_wbc ?? null,
					whatsapp_optin: al?.whatsapp_optin !== false,
					plano: a.plano,
					valor_centavos: a.valor_centavos,
					data_inicio: a.data_inicio,
					data_fim: a.data_fim,
					criado_em: a.criado_em
				};
			})
		});
	},
	POST: async ({ request }) => {
		if (!botAuthorized(request)) return botUnauthorized();
		let raw;
		try {
			raw = await request.json();
		} catch {
			return botJson({ error: "invalid json" }, 400);
		}
		const parsed = marcarSchema$1.safeParse(raw);
		if (!parsed.success) return botJson({ error: "invalid body" }, 400);
		const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
		const { data, error } = await supabaseAdmin.from("whatsapp_avisos_admin").update({ enviado_em: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", parsed.data.id).is("enviado_em", null).select("id");
		if (error) return botJson({ error: error.message }, 500);
		if (!data || data.length === 0) return botJson({ duplicate: true }, 409);
		return botJson({ ok: true }, 201);
	}
} } });
var marcarSchema = object({ id: string().uuid() });
/**
* Códigos de senha para o bot mandar no WhatsApp (a pessoa está esperando: buscar a cada poucos segundos).
* GET: pendentes { id, telefone, codigo, texto } — mandar `texto` como está.
* POST {id}: confirma o envio e o código sai da fila (404 se já saiu ou venceu).
* A fila fica só na memória do app: o código nunca vai para o banco.
*/
var Route$6 = createFileRoute("/api/public/whatsapp/codigos-senha")({ server: { handlers: {
	OPTIONS: async () => botPreflight(),
	GET: async ({ request }) => {
		if (!botAuthorized(request)) return botUnauthorized();
		const { pendentesWhatsapp } = await import("./codigo-senha.server-pAGMMGn8.mjs");
		return new Response(JSON.stringify({ codigos: pendentesWhatsapp() }), { headers: {
			"content-type": "application/json",
			"cache-control": "no-store"
		} });
	},
	POST: async ({ request }) => {
		if (!botAuthorized(request)) return botUnauthorized();
		let raw;
		try {
			raw = await request.json();
		} catch {
			return botJson({ error: "invalid json" }, 400);
		}
		const parsed = marcarSchema.safeParse(raw);
		if (!parsed.success) return botJson({ error: "invalid body" }, 400);
		const { marcarWhatsappEnviado } = await import("./codigo-senha.server-pAGMMGn8.mjs");
		return marcarWhatsappEnviado(parsed.data.id) ? botJson({ ok: true }) : botJson({ error: "not found" }, 404);
	}
} } });
var Route$5 = createFileRoute("/api/public/whatsapp/health")({ server: { handlers: {
	OPTIONS: async () => botPreflight(),
	GET: async ({ request }) => {
		if (!botAuthorized(request)) return botUnauthorized();
		return botJson({ ok: true });
	}
} } });
var bodySchema$1 = object({
	reserva_id: string().uuid(),
	tipo: _enum(["confirmacao", "lembrete"]),
	telefone: string().min(5).max(30).optional()
});
var Route$4 = createFileRoute("/api/public/whatsapp/notificacoes")({ server: { handlers: {
	OPTIONS: async () => botPreflight(),
	POST: async ({ request }) => {
		if (!botAuthorized(request)) return botUnauthorized();
		let raw;
		try {
			raw = await request.json();
		} catch {
			return botJson({ error: "invalid json" }, 400);
		}
		const parsed = bodySchema$1.safeParse(raw);
		if (!parsed.success) return botJson({ error: "invalid body" }, 400);
		const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
		const { data, error } = await supabaseAdmin.from("whatsapp_notifications").insert({
			reserva_id: parsed.data.reserva_id,
			tipo: parsed.data.tipo,
			telefone: parsed.data.telefone ?? null
		}).select("tipo, enviado_em, telefone").single();
		if (error) {
			if (error.code === "23505") {
				const { data: existing } = await supabaseAdmin.from("whatsapp_notifications").select("tipo, enviado_em, telefone").eq("reserva_id", parsed.data.reserva_id).eq("tipo", parsed.data.tipo).maybeSingle();
				return botJson({
					duplicate: true,
					notificacao: existing ?? null
				}, 409);
			}
			return botJson({ error: error.message }, 500);
		}
		return botJson({
			duplicate: false,
			notificacao: data
		}, 201);
	}
} } });
var querySchema$1 = object({ limit: number().int().min(1).max(500).default(200) });
var Route$3 = createFileRoute("/api/public/whatsapp/oportunidades")({ server: { handlers: {
	OPTIONS: async () => botPreflight(),
	GET: async ({ request }) => {
		if (!botAuthorized(request)) return botUnauthorized();
		const url = new URL(request.url);
		const parsed = querySchema$1.safeParse(Object.fromEntries(url.searchParams));
		if (!parsed.success) return botJson({ error: "invalid query" }, 400);
		const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
		const { data, error } = await supabaseAdmin.from("whatsapp_notifications").select("id, lista_espera_id, tipo, telefone, enviado_em, lista_espera!inner(status, oportunidade_em, oportunidade_expira_em, alunos(nome, whatsapp_optin), horarios(data, horario, instrutor, modalidades(nome)))").eq("tipo", "oportunidade").eq("lista_espera.status", "oportunidade_disponivel").gt("lista_espera.oportunidade_expira_em", (/* @__PURE__ */ new Date()).toISOString()).order("enviado_em", { ascending: true }).limit(parsed.data.limit);
		if (error) return botJson({ error: error.message }, 500);
		return botJson({ oportunidades: (data ?? []).map((registro) => {
			const espera = registro.lista_espera;
			return {
				notificacao_id: registro.id,
				lista_espera_id: registro.lista_espera_id,
				telefone: registro.telefone,
				nome: espera?.alunos?.nome ?? null,
				whatsapp_optin: espera?.alunos?.whatsapp_optin ?? null,
				data: espera?.horarios?.data ?? null,
				horario: espera?.horarios?.horario ?? null,
				modalidade: espera?.horarios?.modalidades?.nome ?? null,
				instrutor: espera?.horarios?.instrutor ?? null,
				oportunidade_em: espera?.oportunidade_em ?? null,
				oportunidade_expira_em: espera?.oportunidade_expira_em ?? null
			};
		}) });
	}
} } });
var querySchema = object({
	from: string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
	to: string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
	limit: number().int().min(1).max(500).default(200)
});
var Route$2 = createFileRoute("/api/public/whatsapp/reservas")({ server: { handlers: {
	OPTIONS: async () => botPreflight(),
	GET: async ({ request }) => {
		if (!botAuthorized(request)) return botUnauthorized();
		const url = new URL(request.url);
		const parsed = querySchema.safeParse(Object.fromEntries(url.searchParams));
		if (!parsed.success) return botJson({ error: "invalid query" }, 400);
		const today = todayISO();
		const from = parsed.data.from ?? today;
		const to = parsed.data.to ?? from;
		const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
		const { data: horarios, error: hErr } = await supabaseAdmin.from("horarios").select("id, data, horario, instrutor, cancelada, modalidades(nome)").gte("data", from).lte("data", to).or("cancelada.is.null,cancelada.eq.false");
		if (hErr) return botJson({ error: hErr.message }, 500);
		const ids = (horarios ?? []).map((h) => h.id);
		if (ids.length === 0) return botJson({ reservas: [] });
		const { data: reservas, error: rErr } = await supabaseAdmin.from("reservas").select("id, aluno_id, horario_id, status, created_at, updated_at, alunos(nome, telefone, whatsapp_optin)").in("horario_id", ids).eq("status", "confirmada").limit(parsed.data.limit);
		if (rErr) return botJson({ error: rErr.message }, 500);
		const byHorario = new Map((horarios ?? []).map((h) => [h.id, h]));
		return botJson({ reservas: (reservas ?? []).map((r) => {
			const h = byHorario.get(r.horario_id);
			const aluno = r.alunos;
			const mod = h?.modalidades;
			return {
				reserva_id: r.id,
				aluno_id: r.aluno_id,
				nome: aluno?.nome ?? null,
				telefone: aluno?.telefone ?? null,
				whatsapp_optin: aluno?.whatsapp_optin ?? null,
				data: h?.data ?? null,
				horario: h?.horario ?? null,
				modalidade: mod?.nome ?? null,
				instrutor: h?.instrutor ?? null,
				status: r.status,
				created_at: r.created_at,
				updated_at: r.updated_at
			};
		}) });
	}
} } });
var bodySchema = object({
	estado: _enum([
		"conectado",
		"desconectado",
		"aguardando_qr"
	]),
	qr: string().max(4e3).optional().nullable(),
	numero: string().max(40).optional().nullable()
});
/** O bot informa se está conectado e, quando precisa, o QR Code para reconectar. */
var Route$1 = createFileRoute("/api/public/whatsapp/status")({ server: { handlers: {
	OPTIONS: async () => botPreflight(),
	POST: async ({ request }) => {
		if (!botAuthorized(request)) return botUnauthorized();
		let raw;
		try {
			raw = await request.json();
		} catch {
			return botJson({ error: "invalid json" }, 400);
		}
		const parsed = bodySchema.safeParse(raw);
		if (!parsed.success) return botJson({ error: "invalid body" }, 400);
		const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
		const { estado, qr, numero } = parsed.data;
		const { error } = await supabaseAdmin.from("whatsapp_bot_status").upsert({
			id: 1,
			estado,
			qr: estado === "aguardando_qr" ? qr ?? null : null,
			...numero !== void 0 ? { numero } : {},
			atualizado_em: (/* @__PURE__ */ new Date()).toISOString()
		});
		if (error) return botJson({ error: error.message }, 500);
		return botJson({ ok: true });
	}
} } });
var Route = createFileRoute("/api/public/whatsapp/notificacoes/$reserva_id")({ server: { handlers: {
	OPTIONS: async () => botPreflight(),
	GET: async ({ request, params }) => {
		if (!botAuthorized(request)) return botUnauthorized();
		const id = string().uuid().safeParse(params.reserva_id);
		if (!id.success) return botJson({ error: "invalid reserva_id" }, 400);
		const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
		const { data, error } = await supabaseAdmin.from("whatsapp_notifications").select("tipo, enviado_em, telefone").eq("reserva_id", id.data);
		if (error) return botJson({ error: error.message }, 500);
		return botJson({ notificacoes: data ?? [] });
	}
} } });
var IndexRoute = Route$40.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$41
});
var AuthenticatedRouteRoute = Route$39.update({
	id: "/_authenticated",
	getParentRoute: () => Route$41
});
var AuthRoute = Route$38.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$41
});
var HealthRoute = Route$37.update({
	id: "/health",
	path: "/health",
	getParentRoute: () => Route$41
});
var PrivacidadeRoute = Route$36.update({
	id: "/privacidade",
	path: "/privacidade",
	getParentRoute: () => Route$41
});
var ResetPasswordRoute = Route$35.update({
	id: "/reset-password",
	path: "/reset-password",
	getParentRoute: () => Route$41
});
var AuthenticatedAgendaRoute = Route$34.update({
	id: "/agenda",
	path: "/agenda",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAppRoute = Route$33.update({
	id: "/app",
	path: "/app",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedCheckinRoute = Route$32.update({
	id: "/checkin",
	path: "/checkin",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedEventosRoute = Route$31.update({
	id: "/eventos",
	path: "/eventos",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedFinanceiroRoute = Route$30.update({
	id: "/financeiro",
	path: "/financeiro",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedNotificacoesRoute = Route$29.update({
	id: "/notificacoes",
	path: "/notificacoes",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedPerfilRoute = Route$28.update({
	id: "/perfil",
	path: "/perfil",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedPerformanceRoute = Route$27.update({
	id: "/performance",
	path: "/performance",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedPlanosRoute = Route$26.update({
	id: "/planos",
	path: "/planos",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedWodRoute = Route$25.update({
	id: "/wod",
	path: "/wod",
	getParentRoute: () => AuthenticatedRouteRoute
});
var ApiErroTelaRoute = Route$24.update({
	id: "/api/erro-tela",
	path: "/api/erro-tela",
	getParentRoute: () => Route$41
});
var AuthenticatedAdminIndexRoute = Route$23.update({
	id: "/admin/",
	path: "/admin/",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminAgendaRoute = Route$22.update({
	id: "/admin/agenda",
	path: "/admin/agenda",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminAlunosRoute = Route$21.update({
	id: "/admin/alunos",
	path: "/admin/alunos",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminAssiduidadeRoute = Route$20.update({
	id: "/admin/assiduidade",
	path: "/admin/assiduidade",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminEventosRoute = Route$19.update({
	id: "/admin/eventos",
	path: "/admin/eventos",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminFinanceiroRoute = Route$18.update({
	id: "/admin/financeiro",
	path: "/admin/financeiro",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminHorariosRoute = Route$17.update({
	id: "/admin/horarios",
	path: "/admin/horarios",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminModalidadesRoute = Route$16.update({
	id: "/admin/modalidades",
	path: "/admin/modalidades",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminNotificacoesRoute = Route$15.update({
	id: "/admin/notificacoes",
	path: "/admin/notificacoes",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminPlanosRoute = Route$14.update({
	id: "/admin/planos",
	path: "/admin/planos",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminTreinosRoute = Route$13.update({
	id: "/admin/treinos",
	path: "/admin/treinos",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminUsuariosRoute = Route$12.update({
	id: "/admin/usuarios",
	path: "/admin/usuarios",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminWhatsappRoute = Route$11.update({
	id: "/admin/whatsapp",
	path: "/admin/whatsapp",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedModalidadesIndexRoute = Route$10.update({
	id: "/modalidades/",
	path: "/modalidades/",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedModalidadesIdRoute = Route$9.update({
	id: "/modalidades/$id",
	path: "/modalidades/$id",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedProfessorAulasRoute = Route$8.update({
	id: "/professor/aulas",
	path: "/professor/aulas",
	getParentRoute: () => AuthenticatedRouteRoute
});
var ApiPublicWhatsappAvisosRoute = Route$7.update({
	id: "/api/public/whatsapp/avisos",
	path: "/api/public/whatsapp/avisos",
	getParentRoute: () => Route$41
});
var ApiPublicWhatsappCodigosSenhaRoute = Route$6.update({
	id: "/api/public/whatsapp/codigos-senha",
	path: "/api/public/whatsapp/codigos-senha",
	getParentRoute: () => Route$41
});
var ApiPublicWhatsappHealthRoute = Route$5.update({
	id: "/api/public/whatsapp/health",
	path: "/api/public/whatsapp/health",
	getParentRoute: () => Route$41
});
var ApiPublicWhatsappNotificacoesRoute = Route$4.update({
	id: "/api/public/whatsapp/notificacoes",
	path: "/api/public/whatsapp/notificacoes",
	getParentRoute: () => Route$41
});
var ApiPublicWhatsappOportunidadesRoute = Route$3.update({
	id: "/api/public/whatsapp/oportunidades",
	path: "/api/public/whatsapp/oportunidades",
	getParentRoute: () => Route$41
});
var ApiPublicWhatsappReservasRoute = Route$2.update({
	id: "/api/public/whatsapp/reservas",
	path: "/api/public/whatsapp/reservas",
	getParentRoute: () => Route$41
});
var ApiPublicWhatsappStatusRoute = Route$1.update({
	id: "/api/public/whatsapp/status",
	path: "/api/public/whatsapp/status",
	getParentRoute: () => Route$41
});
var ApiPublicWhatsappNotificacoesReserva_idRoute = Route.update({
	id: "/$reserva_id",
	path: "/$reserva_id",
	getParentRoute: () => ApiPublicWhatsappNotificacoesRoute
});
var AuthenticatedRouteRouteChildren = {
	AuthenticatedAgendaRoute,
	AuthenticatedAppRoute,
	AuthenticatedCheckinRoute,
	AuthenticatedEventosRoute,
	AuthenticatedFinanceiroRoute,
	AuthenticatedNotificacoesRoute,
	AuthenticatedPerfilRoute,
	AuthenticatedPerformanceRoute,
	AuthenticatedPlanosRoute,
	AuthenticatedWodRoute,
	AuthenticatedAdminAgendaRoute,
	AuthenticatedAdminAlunosRoute,
	AuthenticatedAdminAssiduidadeRoute,
	AuthenticatedAdminEventosRoute,
	AuthenticatedAdminFinanceiroRoute,
	AuthenticatedAdminHorariosRoute,
	AuthenticatedAdminModalidadesRoute,
	AuthenticatedAdminNotificacoesRoute,
	AuthenticatedAdminPlanosRoute,
	AuthenticatedAdminTreinosRoute,
	AuthenticatedAdminUsuariosRoute,
	AuthenticatedAdminWhatsappRoute,
	AuthenticatedModalidadesIdRoute,
	AuthenticatedProfessorAulasRoute,
	AuthenticatedAdminIndexRoute,
	AuthenticatedModalidadesIndexRoute
};
var AuthenticatedRouteRouteWithChildren = AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren);
var ApiPublicWhatsappNotificacoesRouteChildren = { ApiPublicWhatsappNotificacoesReserva_idRoute };
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRouteWithChildren,
	AuthRoute,
	HealthRoute,
	PrivacidadeRoute,
	ResetPasswordRoute,
	ApiErroTelaRoute,
	ApiPublicWhatsappAvisosRoute,
	ApiPublicWhatsappCodigosSenhaRoute,
	ApiPublicWhatsappHealthRoute,
	ApiPublicWhatsappNotificacoesRoute: ApiPublicWhatsappNotificacoesRoute._addFileChildren(ApiPublicWhatsappNotificacoesRouteChildren),
	ApiPublicWhatsappOportunidadesRoute,
	ApiPublicWhatsappReservasRoute,
	ApiPublicWhatsappStatusRoute
};
var routeTree = Route$41._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
export { resumirIndicadores as $, fetchHorarios as A, fetchPerformances as B, fazerCheckin as C, fetchEventos as D, fetchContratos as E, fetchMinhasReservas as F, fetchTreinos as G, fetchReservasDaAula as H, fetchModalidades as I, mapaContratos as J, inicioAula as K, fetchNotificacoes as L, fetchMeuPlano as M, fetchMinhaListaEspera as N, fetchEventosOcupacao as O, fetchMinhasInscricoesEventos as P, qk as Q, fetchOcupacao as R, eventoLabel as S, fetchAulasProfessor as T, fetchReservasDetalhadas as U, fetchPlanos as V, fetchTodosContratos as W, planoSemLimite as X, marcarPresenca as Y, precoBRL as Z, aulasNoMes as _, Route$40 as a, diasAtrasISO as b, entrarComBulldog as c, useInstalarApp as d, signedAvatar as et, useAuth as f, aulasNaSemana as g, cn as h, EventoImagem as i, useTheme as it, fetchIndicadoresAulas as j, fetchHistoricoPlanos as k, painelPronto as l, buttonVariants as m, Route$9 as n, statusContrato as nt, SITE as o, Button as p, janelaCheckin as q, Route$21 as r, statusLabel as rt, linkMapa as s, router_exports as t, situacaoRecorrencia as tt, prepararBulldog as u, aulasRestantes as v, fetchAlunos as w, erroInscricaoEvento as x, contratoAtual as y, fetchPagamentos as z };
