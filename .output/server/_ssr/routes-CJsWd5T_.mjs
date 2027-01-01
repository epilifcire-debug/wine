import { o as __toESM } from "../_runtime.mjs";
import { a as Route$40, f as useAuth, o as SITE, s as linkMapa } from "./router-BMgBcPgx.mjs";
import { s as itensPlano } from "./plano-format-DFjygXP3.mjs";
import { n as linkWhatsapp } from "./WhatsAppButton-NtepmOfl.mjs";
import { t as wine_barbell_logo_png_asset_default } from "./wine-barbell-logo.png.asset-BPNT0Zck.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-CJsWd5T_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MODALIDADES_PADRAO = [
	{
		nome: "LPO",
		texto: "Levantamento de Peso Olímpico: arranco (snatch) e arremesso (clean & jerk) com técnica, progressão de carga e acompanhamento de perto."
	},
	{
		nome: "Treino Híbrido",
		texto: "Força e condicionamento no mesmo treino, com o WOD do dia publicado no app."
	},
	{
		nome: "Calistenia",
		texto: "Controle do corpo, mobilidade e força com o peso do corpo, no Studio WBC."
	}
];
function reais(centavos) {
	return (centavos / 100).toLocaleString("pt-BR", {
		style: "currency",
		currency: "BRL"
	});
}
function periodo(p) {
	if (p.tipo === "avulso" || p.duracao_meses <= 0) return "avulso";
	if (p.duracao_meses === 1) return "por mês";
	if (p.duracao_meses === 3) return "trimestral";
	return `${p.duracao_meses} meses`;
}
function emAppInstalado() {
	if (typeof window === "undefined") return false;
	return window.matchMedia?.("(display-mode: standalone)").matches || navigator.standalone === true;
}
function Index() {
	const { session, loading } = useAuth();
	const navigate = useNavigate();
	const vitrine = Route$40.useLoaderData();
	const [mostrar, setMostrar] = (0, import_react.useState)(true);
	const tinhaSessao = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		try {
			const temSessao = Object.keys(localStorage).some((k) => k.startsWith("sb-") && k.endsWith("-auth-token"));
			if (temSessao || emAppInstalado()) {
				tinhaSessao.current = temSessao;
				setMostrar(false);
			}
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		if (loading) return;
		if (session) {
			setMostrar(false);
			navigate({
				to: "/app",
				replace: true
			});
		} else if (emAppInstalado() || tinhaSessao.current) {
			setMostrar(false);
			navigate({
				to: "/auth",
				replace: true
			});
		}
	}, [
		loading,
		session,
		navigate
	]);
	if (!mostrar) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-6 bg-black px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: wine_barbell_logo_png_asset_default.url,
			alt: SITE.nome,
			className: "w-56 max-w-[70vw]",
			width: 612,
			height: 900
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "eyebrow",
			children: "Carregando…"
		})]
	});
	const modalidades = vitrine.modalidades.length ? vitrine.modalidades.map((m) => ({
		nome: m.nome,
		texto: m.descricao || m.o_que_e || ""
	})) : MODALIDADES_PADRAO;
	const local = `${SITE.cidade} – ${SITE.uf}`;
	const whats = linkWhatsapp(SITE.whatsapp, `Olá! Vim pelo site e quero conhecer o ${SITE.nome}.`);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#0A0A0A] text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-20 border-b border-white/10 bg-[#0A0A0A]/90 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl items-center justify-between px-5 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "/",
						className: "flex items-center gap-3",
						"aria-label": SITE.nome,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: wine_barbell_logo_png_asset_default.url,
							alt: "",
							className: "h-10 w-auto",
							width: 612,
							height: 900
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-xl text-[#B49B63]",
							children: SITE.nome
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/auth",
						className: "rounded-md bg-[#B49B63] px-4 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-90",
						children: "Entrar"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto flex max-w-5xl flex-col items-center gap-8 px-5 pb-16 pt-12 text-center md:flex-row md:text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold uppercase tracking-[0.2em] text-[#B49B63]",
								children: local
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "font-display mt-3 text-5xl leading-none md:text-7xl",
								children: ["Levantamento Olímpico e Treino Híbrido em ", SITE.cidade]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-5 max-w-xl text-base text-white/75 md:text-lg",
								children: [
									"O ",
									SITE.nome,
									" é um clube de força em ",
									local,
									": LPO, treino híbrido e calistenia com técnica de verdade. Reserve suas aulas pelo app, veja o WOD do dia e acompanhe sua evolução."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-7 flex flex-wrap justify-center gap-3 md:justify-start",
								children: [whats ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: whats,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "rounded-md bg-[#B49B63] px-5 py-3 font-semibold text-black transition-opacity hover:opacity-90",
									children: "Agendar aula experimental"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/auth",
									className: "rounded-md bg-[#B49B63] px-5 py-3 font-semibold text-black transition-opacity hover:opacity-90",
									children: "Criar minha conta"
								}), vitrine.planos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#planos",
									className: "rounded-md border border-white/20 px-5 py-3 font-semibold text-white transition-colors hover:border-[#B49B63]",
									children: "Ver planos"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: wine_barbell_logo_png_asset_default.url,
						alt: `Logo do ${SITE.nome}`,
						className: "w-48 md:w-72",
						width: 612,
						height: 900
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-t border-white/10 bg-[#111] py-16",
					"aria-labelledby": "modalidades",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-5xl px-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "modalidades",
							className: "font-display text-4xl text-[#B49B63]",
							children: "Modalidades"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 grid gap-4 md:grid-cols-3",
							children: modalidades.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-xl border border-white/10 bg-[#0A0A0A] p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-2xl",
									children: m.nome
								}), m.texto && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-white/70",
									children: m.texto
								})]
							}, m.nome))
						})]
					})
				}),
				vitrine.planos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "planos",
					className: "py-16",
					"aria-labelledby": "titulo-planos",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-5xl px-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "titulo-planos",
								className: "font-display text-4xl text-[#B49B63]",
								children: "Planos"
							}),
							vitrine.planos.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-white/50 sm:hidden",
								children: [
									"Deslize para o lado para ver os ",
									vitrine.planos.length,
									" planos."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "planos-trilho mt-6 sm:mt-8",
								children: vitrine.planos.map((p, i) => {
									const itens = itensPlano(p.beneficios).slice(0, 5);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: `plano-cartao flex flex-col rounded-xl border bg-[#111] p-5 ${i === 0 ? "border-[#B49B63]" : "border-white/10"}`,
										children: [
											i === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mb-2 self-start rounded-full bg-[#B49B63] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-black",
												children: "Destaque"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-2xl",
												children: p.nome
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-2xl font-semibold text-[#B49B63]",
												children: [
													reais(p.preco_centavos),
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm font-normal text-white/60",
														children: periodo(p)
													})
												]
											}),
											p.descricao && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-3 text-sm text-white/70",
												children: p.descricao
											}),
											itens.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "mt-3 space-y-1 text-sm text-white/70",
												children: itens.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", i] }, i))
											})
										]
									}, p.id);
								})
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-t border-white/10 bg-[#111] py-16",
					"aria-labelledby": "app",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-5xl px-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "app",
								className: "font-display text-4xl text-[#B49B63]",
								children: "Tudo pelo app"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-6 grid gap-3 text-white/80 md:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "rounded-xl border border-white/10 bg-[#0A0A0A] p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "block text-white",
											children: "Reserve sua aula"
										}), "Escolha o dia e o horário e garanta sua vaga."]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "rounded-xl border border-white/10 bg-[#0A0A0A] p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "block text-white",
											children: "WOD do dia"
										}), "Veja o treino antes de chegar."]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "rounded-xl border border-white/10 bg-[#0A0A0A] p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "block text-white",
											children: "Sua evolução"
										}), "Registre cargas e recordes e acompanhe seu progresso."]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/auth",
								className: "mt-8 inline-block rounded-md bg-[#B49B63] px-5 py-3 font-semibold text-black transition-opacity hover:opacity-90",
								children: "Entrar ou criar conta"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-16",
					"aria-labelledby": "onde",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-5xl px-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "onde",
								className: "font-display text-4xl text-[#B49B63]",
								children: "Onde estamos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("address", {
								className: "mt-4 not-italic text-white/80",
								children: [SITE.enderecoConfirmado && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									SITE.endereco.rua,
									" – ",
									SITE.endereco.bairro,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {})
								] }), local]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: linkMapa(),
									target: "_blank",
									rel: "noopener noreferrer",
									className: "rounded-md border border-white/20 px-5 py-3 font-semibold transition-colors hover:border-[#B49B63]",
									children: "Ver no Google Maps"
								}), SITE.instagram && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `https://www.instagram.com/${SITE.instagram}/`,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "rounded-md border border-white/20 px-5 py-3 font-semibold transition-colors hover:border-[#B49B63]",
									children: ["Instagram @", SITE.instagram]
								})]
							})
						]
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "border-t border-white/10 py-8 text-center text-xs text-white/50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" ",
						SITE.nome,
						" · ",
						local
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1",
						children: [
							SITE.razaoSocial,
							" · CNPJ ",
							SITE.cnpj
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/privacidade",
							className: "hover:text-white",
							children: "Política de privacidade"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2",
						children: [
							"by:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://www.efcsys.com",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "hover:text-white",
								children: "efcsys"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-[11px]",
						children: ["v", "2.0.3"]
					})
				]
			})
		]
	});
}
export { Index as component };
