import { t as createSsrRpc } from "./createSsrRpc-BRDRsnX6.mjs";
import { r as createServerFn } from "./server-jcsKY8IM.mjs";
import { a as string, i as object } from "../_libs/zod.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-D6FEmTCV.mjs";
// node_modules/.nitro/vite/services/ssr/assets/codigo-senha.functions-CSbVnWjg.js
var loginSchema = string().trim().min(1, "Informe seu usuário ou e-mail.").max(255);
var codigoSchema = string().regex(/^\d{6}$/, "O código tem 6 números.");
var senhaSchema = string().min(6, "A senha deve ter pelo menos 6 caracteres.").max(200);
/** Sessão nova com a senha recém-gravada; as sessões de outros aparelhos caem. */
/** Pede o código. A resposta é sempre a mesma, exista ou não a conta. */
var pedirCodigoSenha = createServerFn({ method: "POST" }).validator((data) => object({ login: loginSchema }).parse(data)).handler(createSsrRpc("a19a63927ff30b37725ab0e14ab1fdb20d491844c45b202d18bde49d42f07257"));
/** Confere o código sem gastar (para a animação de acerto/erro). */
var verificarCodigoSenha = createServerFn({ method: "POST" }).validator((data) => object({
	login: loginSchema,
	codigo: codigoSchema
}).parse(data)).handler(createSsrRpc("80318d57f8e927da5d5a6fe4386195ad97b95cf22ee9427a37282945c4d3fce8"));
/** Confere de novo, grava a senha nova, gasta o código e já entra. */
var confirmarCodigoSenha = createServerFn({ method: "POST" }).validator((data) => object({
	login: loginSchema,
	codigo: codigoSchema,
	senha: senhaSchema
}).parse(data)).handler(createSsrRpc("cd704c85555515f10e94e989a631cbe844b4a6f60012941480dd167cc3631a7e"));
/** Primeiro acesso com senha provisória: grava a senha escolhida e libera o app. */
var trocarSenhaProvisoria = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((data) => object({ senha: senhaSchema }).parse(data)).handler(createSsrRpc("5ad5c830f1526edb207ca104a91d27778be09b91dba3e06145dc00cb56e8e484"));
export { verificarCodigoSenha as i, pedirCodigoSenha as n, trocarSenhaProvisoria as r, confirmarCodigoSenha as t };
