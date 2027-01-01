import { t as createServerRpc } from "./createServerRpc-BjlFMJH7.mjs";
import { d as telefoneValido, l as maskTelefone } from "./format-iArLZJhg.mjs";
import { a as string, i as object, r as literal } from "../_libs/zod.mjs";
import { r as createServerFn } from "./server-B8vs1BKr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/auth-usuario.functions-BkAuMrBY.js
/** Domínio interno das contas cadastradas sem e-mail (nunca recebe mensagens). */
var DOMINIO_SEM_EMAIL = "sem-email.wbc.invalid";
var usuarioSchema = string().trim().toLowerCase().regex(/^[a-z0-9._]{3,20}$/, "O usuário deve ter de 3 a 20 caracteres: letras, números, ponto ou _.");
/** Cliente descartável só para o login (não reaproveita o cliente de serviço). */
async function entrar(email, senha) {
	const { createClient } = await import("../_libs/supabase__supabase-js.mjs").then((n) => n.n);
	const { ipReal } = await import("./ip.server-DCOw1RvD.mjs");
	const url = process.env.SUPABASE_URL;
	const chave = process.env.SUPABASE_PUBLISHABLE_KEY;
	if (!url || !chave) throw new Error("Configuração do servidor incompleta (SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY).");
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
	return createClient(url, chave, {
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
}
var EMAILS_RESERVADOS = ["epilif.cire@gmail.com", "winebarbellclub@gmail.com"];
var ERRO_LOGIN = "Usuário, e-mail ou senha incorretos.";
/** ilike sem curinga: "_" e "%" do nome de usuário valem como letra, não como "qualquer caractere". */
var exato = (v) => v.replace(/[\\%_]/g, (c) => `\\${c}`);
/** Entra com nome de usuário (o e-mail nunca volta para o navegador). */
var entrarComUsuario_createServerFn_handler = createServerRpc({
	id: "f54ee3924c1974c81cc40ab1a887e6032510147f94221f02b6ff831c2e5b997f",
	name: "entrarComUsuario",
	filename: "src/lib/auth-usuario.functions.ts"
}, (opts) => entrarComUsuario.__executeServer(opts));
var entrarComUsuario = createServerFn({ method: "POST" }).validator((data) => object({
	usuario: string().trim().min(1).max(40),
	senha: string().min(1).max(200)
}).parse(data)).handler(entrarComUsuario_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const { data: perfil } = await supabaseAdmin.from("profiles").select("id").ilike("username", exato(data.usuario.toLowerCase())).maybeSingle();
	if (!perfil) throw new Error(ERRO_LOGIN);
	const { data: conta, error: contaErr } = await supabaseAdmin.auth.admin.getUserById(perfil.id);
	if (contaErr || !conta.user?.email) throw new Error(ERRO_LOGIN);
	const { data: login, error } = await entrar(conta.user.email, data.senha);
	if (error || !login.session) throw new Error(ERRO_LOGIN);
	const meta = conta.user.app_metadata ?? {};
	if (meta.trocar_senha && meta.provisoria_expira_em && new Date(meta.provisoria_expira_em) < /* @__PURE__ */ new Date()) throw new Error("A senha provisória venceu. Use Criar ou recuperar senha ou peça uma nova à administração.");
	return {
		access_token: login.session.access_token,
		refresh_token: login.session.refresh_token
	};
});
var cadastrarConta_createServerFn_handler = createServerRpc({
	id: "8a311daf90fef0e7f9f4f8bd90ef551ff29d50e5adcc30c7d3422021e0c5ba32",
	name: "cadastrarConta",
	filename: "src/lib/auth-usuario.functions.ts"
}, (opts) => cadastrarConta.__executeServer(opts));
var cadastrarConta = createServerFn({ method: "POST" }).validator((data) => object({
	nome: string().trim().min(2, "Informe seu nome.").max(80),
	usuario: usuarioSchema,
	email: string().trim().toLowerCase().email("E-mail inválido.").max(120).optional().or(literal("")),
	telefone: string().trim().refine((v) => telefoneValido(v), "Informe um WhatsApp válido com DDD (ex.: (79)99999-9999)."),
	senha: string().min(6, "A senha deve ter pelo menos 6 caracteres.").max(200)
}).parse(data)).handler(cadastrarConta_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const { data: existente } = await supabaseAdmin.from("profiles").select("id").ilike("username", exato(data.usuario)).maybeSingle();
	if (existente) throw new Error("Este nome de usuário já está em uso.");
	if (data.email && EMAILS_RESERVADOS.includes(data.email)) throw new Error("Este e-mail já está em uso.");
	const email = data.email || `${data.usuario}@${DOMINIO_SEM_EMAIL}`;
	const { error: criarErr } = await supabaseAdmin.auth.admin.createUser({
		email,
		password: data.senha,
		email_confirm: true,
		user_metadata: {
			nome: data.nome,
			username: data.usuario,
			telefone: maskTelefone(data.telefone)
		}
	});
	if (criarErr) {
		if (/already|registered|exists/i.test(criarErr.message)) throw new Error("Este e-mail já está cadastrado.");
		throw new Error("Não foi possível criar a conta. Tente novamente.");
	}
	const { data: login, error } = await entrar(email, data.senha);
	if (error || !login.session) throw new Error("Conta criada. Entre com seu usuário e senha.");
	return {
		access_token: login.session.access_token,
		refresh_token: login.session.refresh_token
	};
});
export { cadastrarConta_createServerFn_handler, entrarComUsuario_createServerFn_handler };
