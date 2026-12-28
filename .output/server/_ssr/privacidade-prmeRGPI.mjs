import { o as SITE } from "./router-BOx6tV90.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/privacidade-prmeRGPI.js
var import_jsx_runtime = require_jsx_runtime();
var ATUALIZADA = "14 de dezembro de 2026";
function Privacidade() {
	const e = SITE.endereco;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-screen px-5 py-12 text-white/80",
		style: { backgroundColor: "#000000" },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mx-auto max-w-2xl space-y-6 text-sm leading-relaxed",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "text-xs text-white/50 hover:text-white",
							children: ["← ", SITE.nome]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl text-gold-gradient",
							children: "Política de privacidade"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-white/50",
							children: ["Atualizada em ", ATUALIZADA]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Secao, {
					titulo: "Quem somos",
					children: [
						"O ",
						SITE.nome,
						" (",
						SITE.razaoSocial,
						", CNPJ ",
						SITE.cnpj,
						"), localizado na ",
						e.rua,
						", ",
						e.bairro,
						",",
						" ",
						SITE.cidade,
						"-",
						SITE.uf,
						", CEP ",
						e.cep,
						", é o controlador dos dados tratados neste site e no app de agendamento (",
						SITE.url,
						")."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Secao, {
					titulo: "Dados que coletamos",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "list-disc space-y-1 pl-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Cadastro: nome, nome de usuário, e-mail (opcional) e número de WhatsApp." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Login com Google: nome, e-mail e foto do perfil da sua Conta do Google. Não temos acesso à sua senha do Google nem a outros dados da conta." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Uso do app: plano contratado, situação de pagamento, reservas e presença nas aulas." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Dados técnicos necessários para manter você conectado (sessão de login)." })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Secao, {
					titulo: "Para que usamos",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "list-disc space-y-1 pl-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Criar e manter sua conta e permitir que você reserve aulas." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Gerenciar seu plano e entrar em contato sobre pagamento." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Enviar avisos pelo WhatsApp, como confirmações de reserva e mudanças de horário." })
						]
					}), "Não vendemos seus dados e não os usamos para publicidade."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Secao, {
					titulo: "Com quem compartilhamos",
					children: "Os dados ficam armazenados em provedores de infraestrutura contratados para hospedar o app (banco de dados e servidores), que os tratam apenas em nosso nome. As mensagens de aviso são enviadas pelo WhatsApp. Fora isso, só compartilhamos dados quando exigido por lei."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Secao, {
					titulo: "Dados do Google",
					children: "O uso das informações recebidas das APIs do Google segue a Política de Dados do Usuário dos Serviços de API do Google, incluindo os requisitos de uso limitado. Usamos esses dados apenas para identificar você no login."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Secao, {
					titulo: "Por quanto tempo guardamos",
					children: "Enquanto sua conta estiver ativa. Se você pedir a exclusão, apagamos seus dados, exceto o que a lei nos obrigar a manter (por exemplo, registros financeiros)."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Secao, {
					titulo: "Seus direitos (LGPD)",
					children: "Você pode pedir acesso, correção, exclusão ou portabilidade dos seus dados, e revogar seu consentimento, a qualquer momento, pelos contatos abaixo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Secao, {
					titulo: "Contato",
					children: [
						SITE.whatsapp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["WhatsApp ", SITE.whatsapp] }),
						SITE.instagram && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · Instagram @", SITE.instagram] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						e.rua,
						", ",
						e.bairro,
						", ",
						SITE.cidade,
						"-",
						SITE.uf
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "border-t border-white/10 pt-6 text-center text-xs text-white/50",
					children: [
						"by:",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://www.efcsys.com",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "hover:text-white",
							children: "efcsys"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-[11px]",
							children: ["v", "1.27.0"]
						})
					]
				})
			]
		})
	});
}
function Secao({ titulo, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-lg text-white",
			children: titulo
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-2",
			children
		})]
	});
}
export { Privacidade as component };
