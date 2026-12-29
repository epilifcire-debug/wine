import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CO4HDJL2.mjs";
import { t as AdminGuard } from "./AdminGuard-BIq4fYOO.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-D_bAXl-h.mjs";
import { f as useAuth, p as Button } from "./router-BAeHU0OR.mjs";
import { d as telefoneValido, l as maskTelefone, r as erroTelefone } from "./format-iArLZJhg.mjs";
import { n as Label, t as Input } from "./label-CBrCXHTP.mjs";
import { t as Switch } from "./switch-Dd_vT8Ly.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { m as Plus, t as X } from "../_libs/lucide-react.mjs";
import { t as require_lib } from "../_libs/qrcode.mjs";
// node_modules/.nitro/vite/services/ssr/assets/whatsapp-DmydBRk4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lib = /* @__PURE__ */ __toESM(require_lib());
var ROTULO = {
	conectado: "Conectado",
	desconectado: "Desconectado",
	aguardando_qr: "Aguardando leitura do QR Code",
	desconhecido: "Sem notícias do bot"
};
function WhatsappBot() {
	const { isAdmin, loading } = useAuth();
	const { data, isLoading } = useQuery({
		queryKey: ["whatsapp-bot-status"],
		enabled: isAdmin,
		refetchInterval: 4e3,
		queryFn: async () => {
			const { data, error } = await supabase.from("whatsapp_bot_status").select("estado, qr, numero, atualizado_em").eq("id", 1).maybeSingle();
			if (error) throw error;
			return data;
		}
	});
	const [imagem, setImagem] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (data?.estado !== "aguardando_qr" || !data.qr) {
			setImagem(null);
			return;
		}
		import_lib.toDataURL(data.qr, {
			margin: 1,
			width: 280
		}).then(setImagem, () => setImagem(null));
	}, [data?.estado, data?.qr]);
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Verificando permissões…" });
	if (!isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Esta área é exclusiva da administração." });
	const semSinal = data ? Date.now() - new Date(data.atualizado_em).getTime() > 18e4 : true;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
				eyebrow: "Administração",
				title: "WhatsApp do bot"
			}),
			isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "surface-panel space-y-4 px-5 py-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Situação"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `font-display text-2xl ${data?.estado === "conectado" ? "text-primary" : "text-foreground"}`,
								children: ROTULO[data?.estado ?? "desconhecido"]
							}),
							data?.numero && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: ["Número: ", data.numero]
							})
						] }), data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								"Atualizado em ",
								new Date(data.atualizado_em).toLocaleString("pt-BR"),
								semSinal && data.estado !== "desconhecido" ? " · sem sinal recente do bot" : ""
							]
						})]
					}),
					data?.estado === "aguardando_qr" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-3 border-t border-border pt-4 text-center",
						children: [imagem ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: imagem,
							alt: "QR Code para conectar o WhatsApp do bot",
							className: "size-64 rounded-md bg-white p-2"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Aguardando o QR Code…"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-sm text-sm text-muted-foreground",
							children: "No celular do número do Wine: WhatsApp → Aparelhos conectados → Conectar um aparelho, e leia o código. Ele se renova sozinho a cada poucos segundos."
						})]
					}),
					data?.estado === "conectado" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "border-t border-border pt-4 text-sm text-muted-foreground",
						children: "O bot está enviando as confirmações de reserva normalmente."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvisosAdmin, { numeroBot: data?.numero ?? null })
		]
	});
}
/** Para quais números o bot manda os avisos de novo cadastro e de plano escolhido. */
function AvisosAdmin({ numeroBot }) {
	const qc = useQueryClient();
	const { data: config } = useQuery({
		queryKey: ["whatsapp-config"],
		queryFn: async () => {
			const { data, error } = await supabase.from("whatsapp_config").select("avisos_ativos, numeros_avisos").eq("id", 1).maybeSingle();
			if (error) throw error;
			return data ?? {
				avisos_ativos: true,
				numeros_avisos: []
			};
		}
	});
	const [numeros, setNumeros] = (0, import_react.useState)(null);
	const lista = numeros ?? (config?.numeros_avisos ?? []).map((n) => maskTelefone(n));
	const salvar = useMutation({
		mutationFn: async (novo) => {
			const { error } = await supabase.from("whatsapp_config").update({
				...novo,
				atualizado_em: (/* @__PURE__ */ new Date()).toISOString()
			}).eq("id", 1);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Avisos atualizados.");
			setNumeros(null);
			qc.invalidateQueries({ queryKey: ["whatsapp-config"] });
		},
		onError: () => toast.error("Não foi possível salvar.")
	});
	function salvarNumeros() {
		const preenchidos = lista.filter((n) => n.trim());
		const invalido = preenchidos.find((n) => !telefoneValido(n));
		if (invalido) return toast.error(erroTelefone(invalido) ?? `Número inválido: ${invalido}`);
		salvar.mutate({ numeros_avisos: [...new Set(preenchidos)] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "surface-panel space-y-4 px-5 py-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl text-foreground",
				children: "Avisos para a administração"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "O bot avisa quando um aluno novo se cadastra e quando alguém escolhe um plano, já com o contato do aluno para finalizar o pagamento."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
				"aria-label": "Ativar avisos para a administração",
				checked: config?.avisos_ativos ?? true,
				onCheckedChange: (v) => salvar.mutate({ avisos_ativos: v })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Números que recebem os avisos" }),
				lista.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						"Nenhum número extra: os avisos vão para o próprio WhatsApp do bot",
						numeroBot ? ` (${numeroBot})` : "",
						", na conversa \"Você\"."
					]
				}),
				lista.map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "tel",
						inputMode: "numeric",
						"aria-label": `Número ${i + 1}`,
						placeholder: "(79)99999-9999",
						value: n,
						onChange: (e) => setNumeros(lista.map((x, j) => j === i ? maskTelefone(e.target.value) : x))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						size: "icon",
						variant: "ghost",
						"aria-label": `Remover número ${i + 1}`,
						onClick: () => setNumeros(lista.filter((_, j) => j !== i)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}, i)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						size: "sm",
						variant: "ghost",
						onClick: () => setNumeros([...lista, ""]),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Adicionar número"]
					}), numeros !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						size: "sm",
						onClick: salvarNumeros,
						disabled: salvar.isPending,
						children: salvar.isPending ? "Salvando…" : "Salvar números"
					})]
				})
			]
		})]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsappBot, {}) });
export { SplitComponent as component };
