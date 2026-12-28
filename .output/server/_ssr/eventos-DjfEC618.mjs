import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CO4HDJL2.mjs";
import { $ as qk, A as fetchEventosOcupacao, F as fetchMinhasInscricoesEventos, et as signedAvatar, f as useAuth, k as fetchEventos, p as Button, x as erroInscricaoEvento } from "./router-BOx6tV90.mjs";
import { a as formatDateBR, f as todayISO, s as formatHora } from "./format-iArLZJhg.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-Bo1A9qSt.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { N as Clock, U as CalendarDays, r as Users, x as MapPin } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/eventos-DjfEC618.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
function EventoCard({ evento, passado, inscricao }) {
	const limite = evento.limite_vagas ?? null;
	const restantes = limite != null && inscricao ? Math.max(limite - inscricao.inscritos, 0) : null;
	const esgotado = restantes === 0 && !inscricao?.inscrito;
	const encerradas = evento.inscricoes_abertas === false;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: `surface-panel overflow-hidden ${passado ? "opacity-70" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventoImagem, {
			path: evento.imagem_url,
			alt: `Imagem do evento ${evento.titulo}`
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2 px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-2xl leading-none text-gold-gradient",
					children: evento.titulo
				}),
				evento.descricao && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: evento.descricao
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-3.5 text-primary" }),
								" ",
								formatDateBR(evento.data)
							]
						}),
						evento.horario && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5 text-primary" }),
								" ",
								formatHora(evento.horario)
							]
						}),
						evento.local && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5 text-primary" }),
								" ",
								evento.local
							]
						})
					]
				}),
				evento.informacoes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "border-t border-border pt-2 text-xs whitespace-pre-line text-muted-foreground",
					children: evento.informacoes
				}),
				!passado && inscricao && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1.5 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-3.5 text-primary" }), limite == null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							inscricao.inscritos,
							" inscrito",
							inscricao.inscritos === 1 ? "" : "s",
							" · vagas livres"
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: restantes !== null && restantes <= 3 ? "text-primary" : void 0,
							children: [
								inscricao.inscritos,
								"/",
								limite,
								" · ",
								restantes,
								" vaga",
								restantes === 1 ? "" : "s"
							]
						})]
					}), inscricao.inscrito ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-semibold text-primary",
							children: "Você está inscrito"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							disabled: inscricao.ocupado,
							onClick: inscricao.onCancelar,
							children: "Cancelar inscrição"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						disabled: !inscricao.podeInscrever || esgotado || encerradas || inscricao.ocupado,
						onClick: inscricao.onInscrever,
						children: encerradas ? "Inscrições encerradas" : esgotado ? "Esgotado" : "Inscrever-se"
					})]
				})
			]
		})]
	});
}
function Eventos() {
	const qc = useQueryClient();
	const { aluno, isAdmin, isProfessor } = useAuth();
	const { data = [], isLoading } = useQuery({
		queryKey: qk.eventos,
		queryFn: fetchEventos
	});
	const { data: ocupacao } = useQuery({
		queryKey: qk.eventosOcupacao,
		queryFn: fetchEventosOcupacao,
		refetchInterval: 2e4
	});
	const { data: minhas } = useQuery({
		queryKey: ["minhas-inscricoes-eventos", aluno?.id],
		queryFn: () => fetchMinhasInscricoesEventos(aluno?.id),
		enabled: Boolean(aluno?.id)
	});
	const podeInscrever = Boolean(aluno?.id) && !isAdmin && !isProfessor;
	const atualizar = () => {
		qc.invalidateQueries({ queryKey: qk.eventosOcupacao });
		qc.invalidateQueries({ queryKey: ["minhas-inscricoes-eventos"] });
	};
	const inscrever = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.rpc("inscrever_evento", { p_evento_id: id });
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Inscrição confirmada!");
			atualizar();
		},
		onError: (e) => {
			toast.error(erroInscricaoEvento(e));
			atualizar();
		}
	});
	const cancelar = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.rpc("cancelar_inscricao_evento", { p_evento_id: id });
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Inscrição cancelada.");
			atualizar();
		},
		onError: (e) => toast.error(erroInscricaoEvento(e))
	});
	const ocupado = inscrever.isPending || cancelar.isPending;
	const hoje = todayISO();
	const publicados = data.filter((e) => e.publicado);
	const proximos = publicados.filter((e) => e.data >= hoje).sort((a, b) => a.data.localeCompare(b.data));
	const anteriores = publicados.filter((e) => e.data < hoje);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
		eyebrow: "Comunidade",
		title: "Eventos"
	}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" }) : publicados.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum evento publicado no momento." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "Próximos"
			}), proximos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum evento programado." }) : proximos.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventoCard, {
				evento: e,
				inscricao: {
					inscritos: ocupacao?.get(e.id) ?? 0,
					inscrito: minhas?.has(e.id) ?? false,
					podeInscrever,
					ocupado,
					onInscrever: () => inscrever.mutate(e.id),
					onCancelar: () => cancelar.mutate(e.id)
				}
			}, e.id))]
		}), anteriores.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "Anteriores"
			}), anteriores.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventoCard, {
				evento: e,
				passado: true
			}, e.id))]
		})]
	})] });
}
export { EventoImagem, Eventos as component };
