import { o as __toESM } from "../_runtime.mjs";
import { t as useServerFn } from "./useServerFn-C4MBUhiH.mjs";
import { t as supabase } from "./client-Dp2CVmuw.mjs";
import { l as painelPronto, p as Button } from "./router-BFC8nUvG.mjs";
import { r as trocarSenhaProvisoria } from "./codigo-senha.functions-DvcQZrrl.mjs";
import { t as wine_barbell_logo_png_asset_default } from "./wine-barbell-logo.png.asset-BPNT0Zck.mjs";
import { n as Label, t as Input } from "./label-CBrCXHTP.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as LoaderCircle } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/reset-password-BhS7rXd7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CriarSenha() {
	(0, import_react.useEffect)(() => {
		painelPronto({ anima: false });
	}, []);
	const trocar = useServerFn(trocarSenhaProvisoria);
	const [nova, setNova] = (0, import_react.useState)("");
	const [repetir, setRepetir] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const navigate = useNavigate();
	async function handleSubmit(e) {
		e.preventDefault();
		if (nova !== repetir) return toast.error("As duas senhas não são iguais.");
		setBusy(true);
		try {
			const sessao = await trocar({ data: { senha: nova } });
			const { error } = await supabase.auth.setSession(sessao);
			if (error) throw error;
			toast.success("Senha criada. Bora treinar!");
			navigate({
				to: "/app",
				replace: true
			});
		} catch (err) {
			let msg = err instanceof Error ? err.message : "Não foi possível salvar a senha.";
			try {
				const zod = JSON.parse(msg);
				if (Array.isArray(zod) && zod[0]?.message) msg = zod[0].message;
			} catch {}
			toast.error(msg);
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "flex min-h-screen items-center justify-center px-6",
		style: { backgroundColor: "#000000" },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleSubmit,
			className: "w-full max-w-sm space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: wine_barbell_logo_png_asset_default.url,
					alt: "Wine Barbell Club",
					className: "mx-auto h-24 w-auto",
					width: 512,
					height: 768
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-center font-display text-4xl text-gold-gradient",
					children: "Crie sua senha"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-sm text-muted-foreground",
					children: "Você entrou com uma senha provisória. Escolha a sua para continuar."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "senha",
						children: "Nova senha"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "senha",
						type: "password",
						autoComplete: "new-password",
						minLength: 6,
						required: true,
						autoFocus: true,
						value: nova,
						onChange: (e) => setNova(e.target.value),
						placeholder: "Mínimo 6 caracteres"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "repetir",
						children: "Confirmar a senha"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "repetir",
						type: "password",
						autoComplete: "new-password",
						minLength: 6,
						required: true,
						value: repetir,
						onChange: (e) => setRepetir(e.target.value),
						placeholder: "Digite de novo"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					className: "w-full",
					size: "lg",
					disabled: busy,
					children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }), "Salvar e entrar"]
				})
			]
		})
	});
}
export { CriarSenha as component };
