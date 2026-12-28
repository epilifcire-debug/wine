import { $ as qk, L as fetchModalidades, Q as precoBRL } from "./router-BOx6tV90.mjs";
import { a as duracaoPlano, c as limiteSemanalPlano, i as diasPlano, l as quantidadeAulasPlano, r as diasAcessoLivrePlano, s as itensPlano, u as recorrenciaPlano } from "./plano-format-DFjygXP3.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { B as Check } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/PlanoDetails-D5KmXjNu.js
var import_jsx_runtime = require_jsx_runtime();
function PlanoDetails({ plano, atual = false, mostrarStatus = false }) {
	const beneficios = itensPlano(plano.beneficios);
	const { data: modalidades = [] } = useQuery({
		queryKey: qk.modalidades,
		queryFn: fetchModalidades
	});
	const turmasIds = plano.modalidades_permitidas ?? [];
	const turmas = turmasIds.length === 0 ? "Todas" : modalidades.filter((m) => turmasIds.includes(m.id)).map((m) => m.nome).join(", ") || "—";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl text-foreground",
					children: plano.nome
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 flex-wrap justify-end gap-1",
					children: [atual && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-md bg-primary/15 px-2 py-1 text-[11px] font-semibold text-primary",
						children: "Seu plano"
					}), mostrarStatus && !plano.ativo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-md border border-border px-2 py-1 text-[11px] font-semibold text-muted-foreground",
						children: "Inativo"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-3 grid gap-2 text-sm sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted-foreground",
						children: "Recorrência"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-medium text-foreground",
						children: recorrenciaPlano(plano)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted-foreground",
						children: "Preço"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-display text-xl text-primary",
						children: precoBRL(plano.preco_centavos)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted-foreground",
						children: "Forma de pagamento"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-medium text-foreground",
						children: plano.forma_pagamento || "Não informada"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted-foreground",
						children: "Duração"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-medium text-foreground",
						children: duracaoPlano(plano)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted-foreground",
						children: "Quantidade de aulas"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-medium text-foreground",
						children: quantidadeAulasPlano(plano)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted-foreground",
						children: "Limite semanal"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-medium text-foreground",
						children: limiteSemanalPlano(plano)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted-foreground",
						children: "Dias liberados"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-medium text-foreground",
						children: diasPlano(plano)
					})] }),
					diasAcessoLivrePlano(plano) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs text-muted-foreground",
							children: "Acesso livre, sem reserva de aula"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "font-medium text-foreground",
							children: [diasAcessoLivrePlano(plano), " · treino de força"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted-foreground",
						children: "Turmas"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-medium text-foreground",
						children: turmas
					})] }),
					plano.preco_recorrencia_centavos ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs text-muted-foreground",
							children: "Renovação com recorrência"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-medium text-primary",
							children: precoBRL(plano.preco_recorrencia_centavos)
						})]
					}) : null
				]
			}),
			plano.regras_acesso && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 border-t border-border pt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase text-muted-foreground",
					children: "Regras de acesso"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm whitespace-pre-line text-foreground",
					children: plano.regras_acesso.replace(/\\r\\n|\\n|\\r/g, "\n")
				})]
			}),
			beneficios.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 border-t border-border pt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase text-muted-foreground",
					children: "Benefícios"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-1.5",
					children: beneficios.map((beneficio) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start gap-2 text-sm text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-0.5 size-3.5 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: beneficio })]
					}, beneficio))
				})]
			}),
			plano.descricao && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 border-t border-border pt-3 text-sm whitespace-pre-line text-muted-foreground",
				children: plano.descricao.replace(/\\r\\n|\\n|\\r/g, "\n")
			})
		]
	});
}
export { PlanoDetails as t };
