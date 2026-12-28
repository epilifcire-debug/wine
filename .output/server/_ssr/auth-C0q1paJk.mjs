import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CO4HDJL2.mjs";
import { c as entrarComBulldog, f as useAuth, l as painelPronto, p as Button, u as prepararBulldog } from "./router-BOx6tV90.mjs";
import { t as wine_barbell_logo_png_asset_default } from "./wine-barbell-logo.png.asset-BPNT0Zck.mjs";
import { n as Label, t as Input } from "./label-CBrCXHTP.mjs";
import { t as useServerFn } from "./useServerFn-C4MBUhiH.mjs";
import { d as telefoneValido, l as maskTelefone, r as erroTelefone } from "./format-iArLZJhg.mjs";
import { r as entrarComUsuario, t as cadastrarConta } from "./auth-usuario.functions-dhios7_z.mjs";
import { i as verificarCodigoSenha, n as pedirCodigoSenha, t as confirmarCodigoSenha } from "./codigo-senha.functions-c_nHtI1Y.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as LoaderCircle } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/auth-C0q1paJk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ROWS = 32;
function rowOffsets() {
	const a = Math.random() * Math.PI * 2;
	const raw = Array.from({ length: ROWS }, (_, i) => Math.sin(a + i * .1));
	const lo = Math.min(...raw), hi = Math.max(...raw);
	return raw.map((v) => hi === lo ? .5 : (v - lo) / (hi - lo));
}
var clamp = (t) => t < 0 ? 0 : t > 1 ? 1 : t;
var ease = (t) => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
function forma(ta, tb, oa, ob, spread) {
	const x = (p, off) => 106 - 112 * ease(clamp((p - off * spread) / (1 - spread)));
	const a = clamp(ta * 2), b = clamp(tb * 2 - 1), ida = [], volta = [];
	for (let i = 0; i < ROWS; i++) {
		const y = (i / 31 * 102 - 1).toFixed(2);
		ida.push(`${x(a, oa[i]).toFixed(2)}% ${y}%`);
		volta.unshift(`${x(b, ob[i]).toFixed(2)}% ${y}%`);
	}
	return `polygon(${ida.concat(volta).join(",")})`;
}
function camada(card, cls, cor, z) {
	let el = card.querySelector(":scope > ." + cls);
	if (!el) {
		el = document.createElement("div");
		el.className = cls;
		el.setAttribute("aria-hidden", "true");
		el.style.cssText = `position:absolute;inset:0;z-index:${z};pointer-events:none;background:var(${cor});clip-path:polygon(110% 0,110% 0,110% 100%,110% 100%)`;
		card.appendChild(el);
	}
	return el;
}
/**
* Roda a onda e chama onMeio quando o card está todo coberto (troque o conteúdo ali).
* Com prefers-reduced-motion, só chama onMeio. Devolve uma Promise que resolve no fim.
*/
function ondaTroca(card, { onMeio = () => {}, duracao = 1300, spread = .38 } = {}) {
	if (card.dataset.ondaRodando) return Promise.resolve(false);
	if (matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve(onMeio()).then(() => true);
	card.dataset.ondaRodando = "1";
	const onda = camada(card, "onda-troca", "--onda", 50);
	const borda = camada(card, "onda-troca-borda", "--onda-borda", 49);
	const oa = rowOffsets(), ob = rowOffsets();
	let t0 = performance.now();
	let trocou = false;
	return new Promise((fim) => {
		(function quadro(agora) {
			const t = clamp((agora - t0) / duracao);
			onda.style.clipPath = forma(t, t, oa, ob, spread);
			borda.style.clipPath = forma(t + .007, t - .007, oa, ob, spread);
			if (!trocou && t >= .5) {
				trocou = true;
				const r = onMeio();
				if (r instanceof Promise) {
					const pausa = performance.now();
					r.finally(() => {
						t0 += performance.now() - pausa;
						requestAnimationFrame(quadro);
					});
					return;
				}
			}
			if (t < 1) {
				requestAnimationFrame(quadro);
				return;
			}
			onda.remove();
			borda.remove();
			delete card.dataset.ondaRodando;
			fim(true);
		})(t0);
	});
}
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
var PAINEL = {
	login: [
		"Bem-vindo de volta",
		"Bora treinar",
		"Entre para ver suas aulas, reservar horários e acompanhar seu plano."
	],
	signup: [
		"Primeira vez aqui?",
		"Entre pro crew",
		"Crie sua conta, escolha um plano e reserve sua primeira aula na Atalaia."
	],
	reset: [
		"Criar ou recuperar senha",
		"Sem estresse",
		"Mandamos um código de 6 números pelo WhatsApp ou pelo e-mail da sua conta."
	]
};
function AuthPage() {
	const { session, loading: authLoading } = useAuth();
	const navigate = useNavigate();
	const [mode, setMode] = (0, import_react.useState)("login");
	const [email, setEmail] = (0, import_react.useState)("");
	const [senha, setSenha] = (0, import_react.useState)("");
	const [nome, setNome] = (0, import_react.useState)("");
	const [usuario, setUsuario] = (0, import_react.useState)("");
	const [telefone, setTelefone] = (0, import_react.useState)("");
	const loginUsuario = useServerFn(entrarComUsuario);
	const cadastrar = useServerFn(cadastrarConta);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const card = (0, import_react.useRef)(null);
	const entrando = (0, import_react.useRef)(false);
	function irParaPainel() {
		return entrarComBulldog(() => navigate({
			to: "/app",
			replace: true
		}));
	}
	function trocar(proximo) {
		if (!card.current) return setMode(proximo);
		ondaTroca(card.current, { onMeio: () => setMode(proximo) }).then((rodou) => rodou && card.current?.querySelector("input")?.focus({ preventScroll: true }));
	}
	(0, import_react.useEffect)(prepararBulldog, []);
	(0, import_react.useEffect)(() => {
		if (!authLoading && !session) painelPronto({ anima: false });
		if (authLoading || !session || entrando.current) return;
		navigate({
			to: "/app",
			replace: true
		});
	}, [
		authLoading,
		session,
		navigate
	]);
	async function handleSubmit(e) {
		e.preventDefault();
		setBusy(true);
		entrando.current = true;
		try {
			if (mode === "login") {
				const login = email.trim();
				if (login.includes("@")) {
					const { error } = await supabase.auth.signInWithPassword({
						email: login,
						password: senha
					});
					if (error) throw error;
				} else {
					const sessao = await loginUsuario({ data: {
						usuario: login,
						senha
					} });
					const { error } = await supabase.auth.setSession(sessao);
					if (error) throw error;
				}
				await irParaPainel();
			} else {
				if (!telefoneValido(telefone)) throw new Error(erroTelefone(telefone) ?? "Informe seu WhatsApp com DDD.");
				const sessao = await cadastrar({ data: {
					nome,
					usuario,
					email: email.trim(),
					telefone,
					senha
				} });
				const { error } = await supabase.auth.setSession(sessao);
				if (error) throw error;
				toast.success("Conta criada! Bem-vindo ao Wine Barbell Club.");
				await irParaPainel();
			}
		} catch (err) {
			entrando.current = false;
			const msg = mensagemErro(err);
			toast.error(msg.includes("Invalid login") ? "Usuário, e-mail ou senha incorretos." : msg.includes("already registered") ? "Este e-mail já está cadastrado." : msg);
		} finally {
			setBusy(false);
		}
	}
	async function handleGoogle(token, nonce) {
		setBusy(true);
		entrando.current = true;
		const { error } = await supabase.auth.signInWithIdToken({
			provider: "google",
			token,
			nonce
		});
		if (error) {
			entrando.current = false;
			toast.error("Não foi possível entrar com o Google.");
			setBusy(false);
			return;
		}
		await irParaPainel();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center px-4 py-8",
		style: { backgroundColor: "#000000" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: card,
				className: `login-card${mode === "signup" ? " signup" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "login-rim",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "login-brand",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "login-chk",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: wine_barbell_logo_png_asset_default.url,
								alt: "Wine Barbell Club",
								className: "login-logo",
								width: 512,
								height: 768
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "login-tag",
								children: PAINEL[mode][0]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "login-title",
								children: PAINEL[mode][1]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "login-text",
								children: PAINEL[mode][2]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "login-side",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-[44px] leading-none tracking-wide text-foreground",
								children: mode === "signup" ? "Criar conta" : mode === "reset" ? "Recuperar senha" : "Entrar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: mode === "signup" ? "Leva um minuto. Sem confirmação por e-mail." : mode === "reset" ? "O código vale 10 minutos." : "Use seu usuário ou e-mail."
							}),
							mode === "reset" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecuperarSenha, {
								loginInicial: email,
								onVoltar: () => trocar("login"),
								onEntrou: async (sessao) => {
									entrando.current = true;
									const { error } = await supabase.auth.setSession(sessao);
									if (error) {
										entrando.current = false;
										throw error;
									}
									toast.success("Senha salva. Bem-vindo de volta!");
									await irParaPainel();
								}
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSubmit,
									className: "mt-6 space-y-4",
									children: [
										mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "nome",
												children: "Nome completo"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "nome",
												value: nome,
												onChange: (e) => setNome(e.target.value),
												required: true,
												maxLength: 120,
												placeholder: "Seu nome"
											})]
										}),
										mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "usuario",
													children: "Nome de usuário"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "usuario",
													autoComplete: "username",
													autoCapitalize: "none",
													value: usuario,
													onChange: (e) => setUsuario(e.target.value.toLowerCase().replace(/[^a-z0-9._]/g, "")),
													required: true,
													minLength: 3,
													maxLength: 20,
													placeholder: "ex.: joao.silva"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-muted-foreground",
													children: "Use para entrar. Letras, números, ponto ou _."
												})
											]
										}),
										mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "telefone",
													children: "WhatsApp"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "telefone",
													type: "tel",
													inputMode: "numeric",
													autoComplete: "tel-national",
													value: telefone,
													onChange: (e) => setTelefone(maskTelefone(e.target.value)),
													required: true,
													"aria-invalid": Boolean(telefone && erroTelefone(telefone)),
													placeholder: "(79)99999-9999"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `text-[11px] ${telefone && erroTelefone(telefone) ? "text-destructive" : "text-muted-foreground"}`,
													children: telefone && erroTelefone(telefone) || "Obrigatório. É por ele que o estúdio fala com você."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "email",
												children: mode === "login" ? "Usuário ou e-mail" : "E-mail (opcional)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "email",
												type: mode === "login" ? "text" : "email",
												autoComplete: mode === "login" ? "username" : "email",
												autoCapitalize: "none",
												value: email,
												onChange: (e) => setEmail(e.target.value),
												required: mode === "login",
												maxLength: 255,
												placeholder: mode === "login" ? "usuário ou voce@email.com" : "voce@email.com"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "senha",
												children: "Senha"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "senha",
												type: "password",
												autoComplete: mode === "login" ? "current-password" : "new-password",
												value: senha,
												onChange: (e) => setSenha(e.target.value),
												required: true,
												minLength: 6,
												placeholder: "••••••••"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "submit",
											className: "w-full",
											size: "lg",
											disabled: busy,
											children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }), mode === "login" ? "Entrar" : "Criar conta"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "my-5 flex items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] tracking-[0.2em] text-muted-foreground uppercase",
											children: "ou"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BotaoGoogle, {
									onCredencial: handleGoogle,
									disabled: busy
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 space-y-2 text-center text-sm",
									children: [mode === "login" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "text-muted-foreground underline-offset-4 hover:underline",
										onClick: () => trocar("reset"),
										children: "Criar ou recuperar senha"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-muted-foreground",
										children: [
											"Não tem conta?",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "font-semibold text-primary",
												onClick: () => trocar("signup"),
												children: "Criar agora"
											})
										]
									})] }), mode !== "login" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "text-muted-foreground underline-offset-4 hover:underline",
										onClick: () => trocar("login"),
										children: "Voltar para o login"
									})]
								})
							] })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-center text-[11px] text-muted-foreground",
				children: ["v", "1.27.0"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "/privacidade",
				className: "mt-1 text-center text-[11px] text-muted-foreground underline-offset-4 hover:underline",
				children: "Política de privacidade"
			})
		]
	});
}
/** Mensagem legível de um erro de servidor (o zod chega como JSON). */
function mensagemErro(err) {
	let msg = err instanceof Error ? err.message : "Erro inesperado";
	try {
		const zod = JSON.parse(msg);
		if (Array.isArray(zod) && zod[0]?.message) msg = zod[0].message;
	} catch {}
	return msg;
}
/** Criar ou recuperar senha com código de 6 números (WhatsApp ou e-mail). */
function RecuperarSenha({ loginInicial, onVoltar, onEntrou }) {
	const pedir = useServerFn(pedirCodigoSenha);
	const verificar = useServerFn(verificarCodigoSenha);
	const confirmar = useServerFn(confirmarCodigoSenha);
	const [etapa, setEtapa] = (0, import_react.useState)("pedir");
	const [login, setLogin] = (0, import_react.useState)(loginInicial.trim());
	const [aviso, setAviso] = (0, import_react.useState)("");
	const [codigo, setCodigo] = (0, import_react.useState)("");
	const [estado, setEstado] = (0, import_react.useState)("digitando");
	const [nova, setNova] = (0, import_react.useState)("");
	const [repetir, setRepetir] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function enviarCodigo(e) {
		e?.preventDefault();
		setBusy(true);
		try {
			const r = await pedir({ data: { login } });
			setAviso(r.aviso);
			setCodigo("");
			setEstado("digitando");
			setEtapa("codigo");
		} catch (err) {
			toast.error(mensagemErro(err));
		} finally {
			setBusy(false);
		}
	}
	async function digitar(v) {
		setCodigo(v);
		if (estado === "erro") setEstado("digitando");
		if (v.length < 6) return;
		setEstado("conferindo");
		try {
			await verificar({ data: {
				login,
				codigo: v
			} });
			setEstado("ok");
		} catch (err) {
			setEstado("erro");
			toast.error(mensagemErro(err));
			setTimeout(() => setCodigo(""), 400);
		}
	}
	async function salvar(e) {
		e.preventDefault();
		if (nova !== repetir) return toast.error("As duas senhas não são iguais.");
		setBusy(true);
		try {
			await onEntrou(await confirmar({ data: {
				login,
				codigo,
				senha: nova
			} }));
		} catch (err) {
			toast.error(mensagemErro(err));
			setBusy(false);
		}
	}
	const voltar = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 space-y-2 text-center text-sm",
		children: [etapa === "codigo" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "block w-full font-semibold text-primary disabled:opacity-50",
			disabled: busy,
			onClick: () => enviarCodigo(),
			children: "Reenviar código"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "text-muted-foreground underline-offset-4 hover:underline",
			onClick: onVoltar,
			children: "Voltar para entrar"
		})]
	});
	if (etapa === "pedir") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: enviarCodigo,
		className: "mt-6 space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "login-codigo",
				children: "Usuário ou e-mail"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "login-codigo",
				autoComplete: "username",
				autoCapitalize: "none",
				value: login,
				onChange: (e) => setLogin(e.target.value),
				required: true,
				maxLength: 255,
				placeholder: "usuário ou voce@email.com"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			type: "submit",
			className: "w-full",
			size: "lg",
			disabled: busy,
			children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }), "Enviar código"]
		})]
	}), voltar] });
	if (etapa === "codigo") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-sm text-muted-foreground",
			children: aviso
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodigoOtp, {
				valor: codigo,
				onChange: digitar,
				estado,
				onFimOk: () => setEtapa("senha")
			})
		}),
		voltar
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: salvar,
		className: "otp-libera mt-6 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "nova-senha",
					children: "Nova senha"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "nova-senha",
					type: "password",
					autoComplete: "new-password",
					value: nova,
					onChange: (e) => setNova(e.target.value),
					required: true,
					minLength: 6,
					autoFocus: true,
					placeholder: "Mínimo 6 caracteres"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "repetir-senha",
					children: "Confirmar a senha"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "repetir-senha",
					type: "password",
					autoComplete: "new-password",
					value: repetir,
					onChange: (e) => setRepetir(e.target.value),
					required: true,
					minLength: 6,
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
	}), voltar] });
}
var GOOGLE_CLIENT_ID = "462534113463-t2lrtopm4ahlhqur7oae7rv6fuha7cg3.apps.googleusercontent.com";
var gsiPromise = null;
function carregarGsi() {
	const w = window;
	if (w.google?.accounts?.id) return Promise.resolve(w.google);
	gsiPromise ??= new Promise((resolve, reject) => {
		const s = document.createElement("script");
		s.src = "https://accounts.google.com/gsi/client";
		s.async = true;
		s.onload = () => w.google ? resolve(w.google) : reject(/* @__PURE__ */ new Error("GIS"));
		s.onerror = () => {
			gsiPromise = null;
			reject(/* @__PURE__ */ new Error("GIS"));
		};
		document.head.appendChild(s);
	});
	return gsiPromise;
}
async function sha256Hex(texto) {
	const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
	return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}
function BotaoGoogle({ onCredencial, disabled }) {
	const ref = (0, import_react.useRef)(null);
	const cb = (0, import_react.useRef)(onCredencial);
	cb.current = onCredencial;
	(0, import_react.useEffect)(() => {
		let vivo = true;
		(async () => {
			try {
				const google = await carregarGsi();
				const nonce = crypto.randomUUID();
				const hash = await sha256Hex(nonce);
				if (!vivo || !ref.current) return;
				google.accounts.id.initialize({
					client_id: GOOGLE_CLIENT_ID,
					nonce: hash,
					ux_mode: "popup",
					callback: (r) => r.credential && cb.current(r.credential, nonce)
				});
				google.accounts.id.renderButton(ref.current, {
					theme: "filled_black",
					size: "large",
					shape: "pill",
					text: "continue_with",
					locale: "pt-BR",
					width: Math.min(ref.current.offsetWidth || 320, 400)
				});
			} catch {
				if (vivo) toast.error("Não foi possível carregar o login com Google.");
			}
		})();
		return () => {
			vivo = false;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: "flex min-h-11 w-full justify-center",
		style: disabled ? {
			pointerEvents: "none",
			opacity: .6
		} : void 0
	});
}
export { AuthPage as component };
