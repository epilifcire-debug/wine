import { i as __toESM } from "../_runtime.mjs";
import { $ as qk, K as fetchTreinos, L as fetchModalidades, h as cn } from "./router-BU5Luo4p.mjs";
import { f as todayISO, m as youtubeEmbed, o as formatDateLong } from "./format-iArLZJhg.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-BQAUnoSa.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
// node_modules/.nitro/vite/services/ssr/assets/wod-Df7ENWRX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Wod() {
	const [filtro, setFiltro] = (0, import_react.useState)("todas");
	const { data: modalidades = [] } = useQuery({
		queryKey: qk.modalidades,
		queryFn: fetchModalidades
	});
	const { data: treinos = [], isLoading } = useQuery({
		queryKey: qk.treinos,
		queryFn: fetchTreinos
	});
	const hoje = todayISO();
	const lista = treinos.filter((t) => filtro === "todas" || t.modalidade_id === filtro).filter((t) => t.data <= hoje).slice(0, 20);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
			eyebrow: "Treino",
			title: "WOD"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4",
			children: [{
				id: "todas",
				nome: "Todas"
			}, ...modalidades].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setFiltro(m.id),
				className: cn("shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide uppercase transition-colors", filtro === m.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface text-muted-foreground"),
				children: m.nome
			}, m.id))
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando treinos…" }) : lista.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum treino publicado ainda." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-4",
			children: lista.map((t) => {
				const embed = youtubeEmbed(t.video_youtube_url);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "surface-panel overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-border px-5 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: t.modalidades?.nome
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl text-foreground",
							children: t.nome
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: formatDateLong(t.data)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 px-5 py-4 text-sm",
						children: [
							t.objetivo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Objetivo",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t.objetivo })
							}),
							t.exercicios && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Exercícios",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "whitespace-pre-line",
									children: t.exercicios
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-3",
								children: [
									t.series && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Séries",
										children: t.series
									}),
									t.repeticoes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Repetições",
										children: t.repeticoes
									}),
									t.tempo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Tempo",
										children: t.tempo
									})
								]
							}),
							t.observacoes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Observações",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "whitespace-pre-line",
									children: t.observacoes
								})
							}),
							embed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "aspect-video overflow-hidden rounded-lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
									src: embed,
									title: `Vídeo do treino ${t.nome}`,
									className: "h-full w-full",
									allow: "accelerometer; clipboard-write; encrypted-media; picture-in-picture",
									allowFullScreen: true,
									loading: "lazy"
								})
							})
						]
					})]
				}, t.id);
			})
		})
	] });
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "eyebrow",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-0.5 text-foreground",
		children
	})] });
}
export { Wod as component };
