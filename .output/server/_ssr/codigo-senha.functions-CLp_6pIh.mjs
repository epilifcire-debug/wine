import { t as createServerRpc } from "./createServerRpc-BBVn8iOR.mjs";
import { a as string, i as object } from "../_libs/zod.mjs";
import { o as getRequest, r as createServerFn } from "./server-B7OgH4N-.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-4rrmHzsa.mjs";
// node_modules/.nitro/vite/services/ssr/assets/codigo-senha.functions-CLp_6pIh.js
var loginSchema = string().trim().min(1, "Informe seu usuário ou e-mail.").max(255);
var codigoSchema = string().regex(/^\d{6}$/, "O código tem 6 números.");
var senhaSchema = string().min(6, "A senha deve ter pelo menos 6 caracteres.").max(200);
function ipDoPedido() {
	const h = getRequest()?.headers;
	return (h?.get("x-forwarded-for")?.split(",")[0] || h?.get("x-real-ip") || "?").trim();
}
/** Sessão nova com a senha recém-gravada; as sessões de outros aparelhos caem. */
async function entrarEDerrubarOutras(email, senha) {
	const { createClient } = await import("../_libs/supabase__supabase-js.mjs").then((n) => n.n);
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const { ipReal } = await import("./ip.server-CgfCz4xS.mjs");
	const url = process.env.SUPABASE_URL;
	const chave = process.env.SUPABASE_PUBLISHABLE_KEY;
	const fetchChave = (input, init) => {
		const headers = new Headers(init?.headers);
		if (chave.startsWith("sb_") && headers.get("Authorization") === `Bearer ${chave}`) headers.delete("Authorization");
		headers.set("apikey", chave);
		headers.set("x-forwarded-for", ipReal());
		return fetch(input, {
			...init,
			headers
		});
	};
	const { data, error } = await createClient(url, chave, {
		global: { fetch: fetchChave },
		auth: {
			persistSession: false,
			autoRefreshToken: false,
			storage: void 0
		}
	}).auth.signInWithPassword({
		email,
		password: senha
	});
	if (error || !data.session) throw new Error("Senha salva. Entre com seu usuário e a senha nova.");
	await supabaseAdmin.auth.admin.signOut(data.session.access_token, "others").catch(() => void 0);
	return {
		access_token: data.session.access_token,
		refresh_token: data.session.refresh_token
	};
}
/** Pede o código. A resposta é sempre a mesma, exista ou não a conta. */
var pedirCodigoSenha_createServerFn_handler = createServerRpc({
	id: "a19a63927ff30b37725ab0e14ab1fdb20d491844c45b202d18bde49d42f07257",
	name: "pedirCodigoSenha",
	filename: "src/lib/codigo-senha.functions.ts"
}, (opts) => pedirCodigoSenha.__executeServer(opts));
var pedirCodigoSenha = createServerFn({ method: "POST" }).validator((data) => object({ login: loginSchema }).parse(data)).handler(pedirCodigoSenha_createServerFn_handler, async ({ data }) => {
	const srv = await import("./codigo-senha.server-pAGMMGn8.mjs");
	const login = data.login.toLowerCase();
	if (srv.passouDoLimite(`login:${login}`, 3) || srv.passouDoLimite(`ip:${ipDoPedido()}`, 10)) throw new Error("Muitos pedidos de código. Espere uma hora e tente de novo.");
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const conta = await srv.contaPorLogin(supabaseAdmin, login);
	if (conta?.ativa) try {
		const canal = await srv.enviarCodigoSenha(supabaseAdmin, conta.id, conta.user.email);
		console.log(`[codigo-senha] código pedido, canal ${canal}`);
	} catch (e) {
		console.error("[codigo-senha] não enviado:", e instanceof Error ? e.message : e);
	}
	return {
		ok: true,
		aviso: srv.AVISO_CODIGO
	};
});
var verificarCodigoSenha_createServerFn_handler = createServerRpc({
	id: "80318d57f8e927da5d5a6fe4386195ad97b95cf22ee9427a37282945c4d3fce8",
	name: "verificarCodigoSenha",
	filename: "src/lib/codigo-senha.functions.ts"
}, (opts) => verificarCodigoSenha.__executeServer(opts));
var verificarCodigoSenha = createServerFn({ method: "POST" }).validator((data) => object({
	login: loginSchema,
	codigo: codigoSchema
}).parse(data)).handler(verificarCodigoSenha_createServerFn_handler, async ({ data }) => {
	const srv = await import("./codigo-senha.server-pAGMMGn8.mjs");
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	await srv.conferirCodigo(supabaseAdmin, data.login, data.codigo);
	return { ok: true };
});
var confirmarCodigoSenha_createServerFn_handler = createServerRpc({
	id: "cd704c85555515f10e94e989a631cbe844b4a6f60012941480dd167cc3631a7e",
	name: "confirmarCodigoSenha",
	filename: "src/lib/codigo-senha.functions.ts"
}, (opts) => confirmarCodigoSenha.__executeServer(opts));
var confirmarCodigoSenha = createServerFn({ method: "POST" }).validator((data) => object({
	login: loginSchema,
	codigo: codigoSchema,
	senha: senhaSchema
}).parse(data)).handler(confirmarCodigoSenha_createServerFn_handler, async ({ data }) => {
	const srv = await import("./codigo-senha.server-pAGMMGn8.mjs");
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const { conta, linha } = await srv.conferirCodigo(supabaseAdmin, data.login, data.codigo);
	await supabaseAdmin.from("codigos_senha").update({ usado: true }).eq("id", linha.id);
	const { error } = await supabaseAdmin.auth.admin.updateUserById(conta.id, {
		password: data.senha,
		app_metadata: {
			...conta.user.app_metadata,
			trocar_senha: false,
			provisoria_expira_em: null
		}
	});
	if (error) throw new Error("Não foi possível salvar a senha. Tente de novo.");
	return entrarEDerrubarOutras(conta.user.email, data.senha);
});
var trocarSenhaProvisoria_createServerFn_handler = createServerRpc({
	id: "5ad5c830f1526edb207ca104a91d27778be09b91dba3e06145dc00cb56e8e484",
	name: "trocarSenhaProvisoria",
	filename: "src/lib/codigo-senha.functions.ts"
}, (opts) => trocarSenhaProvisoria.__executeServer(opts));
var trocarSenhaProvisoria = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((data) => object({ senha: senhaSchema }).parse(data)).handler(trocarSenhaProvisoria_createServerFn_handler, async ({ context, data }) => {
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const { data: conta } = await supabaseAdmin.auth.admin.getUserById(context.userId);
	if (!conta?.user?.email) throw new Error("Conta não encontrada.");
	const meta = conta.user.app_metadata ?? {};
	if (meta.provisoria_expira_em && new Date(meta.provisoria_expira_em) < /* @__PURE__ */ new Date()) throw new Error("A senha provisória venceu. Use Criar ou recuperar senha ou peça uma nova à administração.");
	const { error } = await supabaseAdmin.auth.admin.updateUserById(context.userId, {
		password: data.senha,
		app_metadata: {
			...meta,
			trocar_senha: false,
			provisoria_expira_em: null
		}
	});
	if (error) throw new Error("Não foi possível salvar a senha. Tente de novo.");
	return entrarEDerrubarOutras(conta.user.email, data.senha);
});
export { confirmarCodigoSenha_createServerFn_handler, pedirCodigoSenha_createServerFn_handler, trocarSenhaProvisoria_createServerFn_handler, verificarCodigoSenha_createServerFn_handler };
