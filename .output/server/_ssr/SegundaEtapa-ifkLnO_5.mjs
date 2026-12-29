import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-Dp2CVmuw.mjs";
import { p as Button } from "./router-BH0sOT7Z.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { C as LoaderCircle } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/SegundaEtapa-ifkLnO_5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var VISTO = [
	[-34, 2],
	[-22, 13],
	[-10, 24],
	[6, 9],
	[22, -6],
	[38, -22]
];
/**
* Código de 6 números. Um input de verdade fica por cima das caixas: colar, teclado numérico
* e o preenchimento automático de código do celular funcionam.
*/
function CodigoOtp({ valor, onChange, estado = "digitando", onFimOk }) {
	const input = (0, import_react.useRef)(null);
	const [entrando, setEntrando] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		input.current?.focus();
		const t = setTimeout(() => setEntrando(false), 800);
		return () => clearTimeout(t);
	}, []);
	(0, import_react.useEffect)(() => {
		if (estado !== "ok") return;
		const reduzir = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
		const t = setTimeout(() => onFimOk?.(), reduzir ? 0 : 1650);
		return () => clearTimeout(t);
	}, [estado]);
	(0, import_react.useEffect)(() => {
		if (estado === "erro") input.current?.focus();
	}, [estado]);
	const largura = typeof window !== "undefined" && window.innerWidth <= 360 ? 46 : 52;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `otp${entrando && estado === "digitando" ? " otp--entrada" : ""} otp--${estado}`,
		onClick: () => input.current?.focus(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: input,
				className: "otp-input",
				value: valor,
				"aria-label": "Código de 6 números",
				inputMode: "numeric",
				autoComplete: "one-time-code",
				maxLength: 6,
				disabled: estado === "conferindo" || estado === "ok",
				onChange: (e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 6))
			}),
			VISTO.map(([x, y], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: `otp-caixa${estado === "digitando" && i === Math.min(valor.length, 5) ? " ativa" : ""}`,
				style: {
					"--i": i,
					"--dx": `${x - (i - 2.5) * largura}px`,
					"--dy": `${y}px`
				},
				children: valor[i] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "otp-digito",
					children: valor[i]
				}, valor[i] + i) : null
			}, i)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				className: "otp-visto",
				viewBox: "0 0 92 64",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 34 L36 56 L84 10" })
			})
		]
	});
}
/** "ok" (sessão já passou pelo código), "codigo" (tem autenticador, falta o código) ou "cadastrar" (ainda não tem). */
async function etapaPendente() {
	const { data, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
	if (error) throw error;
	if (data.currentLevel === "aal2") return "ok";
	return data.nextLevel === "aal2" ? "codigo" : "cadastrar";
}
async function limparPendentes() {
	const { data } = await supabase.auth.mfa.listFactors();
	for (const f of data?.all ?? []) if (f.factor_type === "totp" && f.status !== "verified") await supabase.auth.mfa.unenroll({ factorId: f.id });
}
function mensagem(e) {
	const t = String(e?.message ?? e ?? "");
	if (t === "sem-fator") return "Não encontrei o autenticador desta conta. Saia e entre de novo.";
	if (/rate|too many|429/i.test(t)) return "Muitas tentativas. Espere alguns minutos e tente de novo.";
	if (/invalid|code|totp|challenge/i.test(t)) return "Código incorreto. Confira se o horário do celular está automático.";
	return "Não deu para conferir agora. Verifique a internet e tente de novo.";
}
/** Passo depois da senha: código de 6 números ou, na primeira vez, o cadastro com QR. */
function SegundaEtapa({ modo, onPronto, onSair }) {
	const [fator, setFator] = (0, import_react.useState)(null);
	const [codigo, setCodigo] = (0, import_react.useState)("");
	const [estado, setEstado] = (0, import_react.useState)("digitando");
	const [erro, setErro] = (0, import_react.useState)("");
	const [copiado, setCopiado] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let vivo = true;
		(async () => {
			try {
				if (modo === "codigo") {
					const { data, error } = await supabase.auth.mfa.listFactors();
					if (error) throw error;
					const f = data.totp.find((x) => x.status === "verified");
					if (!f) throw new Error("sem-fator");
					if (vivo) setFator({ id: f.id });
					return;
				}
				await limparPendentes();
				const { data, error } = await supabase.auth.mfa.enroll({
					factorType: "totp",
					friendlyName: `Google Authenticator ${Date.now()}`,
					issuer: "Wine Barbell Club"
				});
				if (error) throw error;
				if (vivo) setFator({
					id: data.id,
					qr: data.totp.qr_code,
					uri: data.totp.uri,
					segredo: data.totp.secret
				});
			} catch (e) {
				if (vivo) setErro(mensagem(e));
			}
		})();
		return () => {
			vivo = false;
		};
	}, [modo]);
	async function digitar(v) {
		setCodigo(v);
		if (estado === "erro") setEstado("digitando");
		if (v.length < 6 || !fator) return;
		setEstado("conferindo");
		setErro("");
		const { error } = await supabase.auth.mfa.challengeAndVerify({
			factorId: fator.id,
			code: v
		});
		if (error) {
			setEstado("erro");
			setErro(mensagem(error));
			setTimeout(() => setCodigo(""), 400);
			return;
		}
		setEstado("ok");
	}
	const cadastro = modo === "cadastrar";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: cadastro ? "Conta de administração agora entra com a senha e um código do Google Authenticator. Leia o QR com o app e digite o código de 6 números." : "Abra o Google Authenticator e digite o código de \"Wine Barbell Club\"."
			}),
			cadastro && fator?.qr && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center gap-3 rounded-xl border border-border bg-card/60 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: fator.qr,
						alt: "QR para o Google Authenticator",
						width: 184,
						height: 184,
						className: "rounded-lg bg-white p-2"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						size: "sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: fator.uri,
							children: "Abrir no autenticador"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-xs text-muted-foreground underline-offset-4 hover:underline",
						onClick: () => navigator.clipboard.writeText(fator.segredo ?? "").then(() => setCopiado(true), () => setCopiado(false)),
						children: copiado ? "Chave copiada" : "Copiar chave"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "break-all text-center text-[11px] text-muted-foreground",
						children: fator.segredo
					})
				]
			}),
			fator ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodigoOtp, {
				valor: codigo,
				onChange: digitar,
				estado,
				onFimOk: onPronto
			}) : !erro && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-center gap-2 text-sm text-muted-foreground",
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }),
					" ",
					cadastro ? "Gerando o QR…" : "Carregando…"
				]
			}),
			erro && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "text-sm font-semibold text-destructive",
				children: erro
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "block w-full text-center text-sm text-muted-foreground underline-offset-4 hover:underline",
				onClick: onSair,
				children: "Sair"
			})
		]
	});
}
export { SegundaEtapa as n, etapaPendente as r, CodigoOtp as t };
