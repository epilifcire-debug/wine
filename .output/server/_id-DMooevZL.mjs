import { t as supabase } from "./_ssr/client-CO4HDJL2.mjs";
import { m as youtubeEmbed } from "./_ssr/format-iArLZJhg.mjs";
import { l as EmptyState } from "./_ssr/AppShell-BQAUnoSa.mjs";
import { n as Route$9 } from "./_ssr/router-BU5Luo4p.mjs";
import { b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useQuery } from "./_libs/tanstack__react-query.mjs";
import { K as ArrowLeft } from "./_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/_id-DMooevZL.js
var import_jsx_runtime = require_jsx_runtime();
function DetalheModalidade() {
	const { id } = Route$9.useParams();
	const { data, isLoading } = useQuery({
		queryKey: ["modalidades", id],
		queryFn: async () => {
			const { data, error } = await supabase.from("modalidades").select("*").eq("id", id).maybeSingle();
			if (error) throw error;
			return data;
		}
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" });
	if (!data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Modalidade não encontrada." });
	const embed = youtubeEmbed(data.video_youtube_url);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/modalidades",
				className: "inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Modalidades"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Modalidade"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-4xl text-gold-gradient",
					children: data.nome
				}),
				data.descricao && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: data.descricao
				})
			] }),
			embed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "aspect-video overflow-hidden rounded-xl border border-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					src: embed,
					title: `Vídeo sobre ${data.nome}`,
					className: "h-full w-full",
					allow: "accelerometer; clipboard-write; encrypted-media; picture-in-picture",
					allowFullScreen: true,
					loading: "lazy"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bloco, {
				titulo: "O que é",
				texto: data.o_que_e
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bloco, {
				titulo: "Como funciona uma aula",
				texto: data.como_funciona
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bloco, {
				titulo: "Exercícios e movimentos",
				texto: data.exercicios
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bloco, {
				titulo: "Benefícios",
				texto: data.beneficios
			}),
			data.galeria_imagens?.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2",
				children: "Galeria"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2",
				children: data.galeria_imagens.map((src, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src,
					alt: `${data.nome} — foto ${i + 1}`,
					className: "h-32 w-full rounded-lg object-cover",
					loading: "lazy"
				}, i))
			})] })
		]
	});
}
function Bloco({ titulo, texto }) {
	if (!texto) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "surface-panel px-5 py-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "eyebrow",
			children: titulo
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm whitespace-pre-line text-foreground",
			children: texto
		})]
	});
}
export { DetalheModalidade as component };
