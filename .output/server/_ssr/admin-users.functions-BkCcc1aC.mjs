import { t as createServerRpc } from "./createServerRpc-BBVn8iOR.mjs";
import { a as string, i as object, n as _enum } from "../_libs/zod.mjs";
import { r as createServerFn } from "./server-B7OgH4N-.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-4rrmHzsa.mjs";
import { n as emailVisivel } from "./auth-usuario.functions-DNw_0tLM.mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin-users.functions-BkCcc1aC.js
var ADMIN_MASTER_EMAIL = "epilif.cire@gmail.com";
/** True quando a conta-alvo é o Administrador Master (ninguém pode alterá-lo). */
async function alvoEhMaster(userId) {
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const { data } = await supabaseAdmin.auth.admin.getUserById(userId);
	return (data?.user?.email ?? "").toLowerCase() === ADMIN_MASTER_EMAIL;
}
var listarUsuarios_createServerFn_handler = createServerRpc({
	id: "c54425093469e57aaed23a611404eea5f856fc178dd95056211ce9471b26d622",
	name: "listarUsuarios",
	filename: "src/lib/admin-users.functions.ts"
}, (opts) => listarUsuarios.__executeServer(opts));
var listarUsuarios = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(listarUsuarios_createServerFn_handler, async ({ context }) => {
	await assertAdmin(context);
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const { data: users, error } = await supabaseAdmin.auth.admin.listUsers({
		page: 1,
		perPage: 1e3
	});
	if (error) throw error;
	const [{ data: roles }, { data: profiles }, { data: alunos }] = await Promise.all([
		supabaseAdmin.from("user_roles").select("user_id, role"),
		supabaseAdmin.from("profiles").select("id, nome, telefone, codigo_wbc, username"),
		supabaseAdmin.from("alunos").select("user_id, nome, telefone, ativo")
	]);
	const roleMap = /* @__PURE__ */ new Map();
	for (const r of roles ?? []) roleMap.set(r.user_id, [...roleMap.get(r.user_id) ?? [], String(r.role)]);
	const profMap = new Map((profiles ?? []).map((p) => [p.id, p]));
	const alunoMap = new Map((alunos ?? []).filter((a) => a.user_id).map((a) => [a.user_id, a]));
	return users.users.map((u) => {
		const email = (u.email ?? "").toLowerCase();
		const rs = roleMap.get(u.id) ?? [];
		const perfil = email === ADMIN_MASTER_EMAIL ? "admin_master" : rs.includes("admin") ? "admin" : rs.includes("professor") ? "professor" : "aluno";
		const p = profMap.get(u.id);
		const a = alunoMap.get(u.id);
		return {
			id: u.id,
			email: emailVisivel(u.email) ?? "Sem e-mail",
			nome: p?.nome || a?.nome || (u.email ?? "").split("@")[0],
			telefone: p?.telefone ?? a?.telefone ?? null,
			codigo_wbc: p?.codigo_wbc ?? null,
			username: p?.username ?? null,
			perfil,
			status: a?.ativo === false ? "Inativo" : "Ativo",
			criado_em: u.created_at
		};
	});
});
var definirPerfil_createServerFn_handler = createServerRpc({
	id: "895d433f65aa7330a6f4351cd71ec9edef5aca9d3e43886adeaef213054e4615",
	name: "definirPerfil",
	filename: "src/lib/admin-users.functions.ts"
}, (opts) => definirPerfil.__executeServer(opts));
var definirPerfil = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((data) => object({
	userId: string().uuid(),
	perfil: _enum([
		"aluno",
		"professor",
		"admin"
	])
}).parse(data)).handler(definirPerfil_createServerFn_handler, async ({ context, data }) => {
	await assertAdmin(context);
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	if (await alvoEhMaster(data.userId)) throw new Error("O Administrador Master não pode ter o perfil alterado.");
	if (data.userId === context.userId) throw new Error("Você não pode alterar o seu próprio perfil.");
	const { error: delErr } = await supabaseAdmin.from("user_roles").delete().eq("user_id", data.userId);
	if (delErr) throw delErr;
	await supabaseAdmin.from("alunos").update({ ativo: data.perfil === "aluno" }).eq("user_id", data.userId);
	const { error: insErr } = await supabaseAdmin.from("user_roles").insert({
		user_id: data.userId,
		role: data.perfil
	});
	if (insErr) throw insErr;
	return { ok: true };
});
/** Administração (admin ou master) — usada nas listagens administrativas. */
/**
* Admin com Google Authenticator cadastrado só age com a sessão que passou pelo código (aal2).
* Vale mesmo antes do SQL v1.28.0: estas rotas usam a chave de serviço, que não passa pelo RLS.
*/
async function exigirSegundaEtapa(context) {
	if ((context?.claims)?.aal === "aal2") return;
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const { data, error } = await supabaseAdmin.auth.admin.mfa.listFactors({ userId: context.userId });
	if (error) throw new Error("Não foi possível conferir o acesso. Tente de novo.");
	if (data.factors.some((f) => f.status === "verified")) throw new Error("Confirme o código do Google Authenticator para continuar.");
}
async function assertAdmin(context) {
	await exigirSegundaEtapa(context);
	if (String((context?.claims)?.email ?? "").toLowerCase() === ADMIN_MASTER_EMAIL) return;
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const { data } = await supabaseAdmin.from("user_roles").select("role").eq("user_id", context.userId).eq("role", "admin").maybeSingle();
	if (!data) throw new Error("Acesso restrito à administração.");
}
var listarAlunos_createServerFn_handler = createServerRpc({
	id: "aa93de5c905bb856becf674c3e91ed771465aaa730d5f0672e742c856f339c4a",
	name: "listarAlunos",
	filename: "src/lib/admin-users.functions.ts"
}, (opts) => listarAlunos.__executeServer(opts));
var listarAlunos = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(listarAlunos_createServerFn_handler, async ({ context }) => {
	await assertAdmin(context);
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const [{ data: users, error: uErr }, { data: roles }, { data: profiles }, { data: fichas }] = await Promise.all([
		supabaseAdmin.auth.admin.listUsers({
			page: 1,
			perPage: 1e3
		}),
		supabaseAdmin.from("user_roles").select("user_id, role"),
		supabaseAdmin.from("profiles").select("id, nome, telefone, codigo_wbc, username"),
		supabaseAdmin.from("alunos").select("*")
	]);
	if (uErr) throw uErr;
	const roleMap = /* @__PURE__ */ new Map();
	for (const r of roles ?? []) roleMap.set(r.user_id, [...roleMap.get(r.user_id) ?? [], String(r.role)]);
	const profMap = new Map((profiles ?? []).map((p) => [p.id, p]));
	const fichaPorUser = new Map((fichas ?? []).filter((a) => a.user_id).map((a) => [a.user_id, a]));
	const lista = [];
	for (const u of users.users) {
		const email = (u.email ?? "").toLowerCase();
		const rs = roleMap.get(u.id) ?? [];
		if (!(email !== ADMIN_MASTER_EMAIL && !rs.includes("admin") && !rs.includes("admin_master") && !rs.includes("professor"))) continue;
		const p = profMap.get(u.id);
		const a = fichaPorUser.get(u.id);
		lista.push({
			id: a?.id ?? null,
			user_id: u.id,
			nome: a?.nome || p?.nome || (u.email ?? "").split("@")[0],
			email: emailVisivel(a?.email) ?? emailVisivel(u.email) ?? null,
			telefone: a?.telefone ?? p?.telefone ?? null,
			codigo_wbc: p?.codigo_wbc ?? a?.codigo_wbc ?? null,
			genero: a?.genero ?? null,
			plano_id: a?.plano_id ?? null,
			ativo: a?.ativo !== false,
			nascimento_mascarado: a?.nascimento_mascarado ?? null,
			endereco: a?.endereco ?? null,
			contato_emergencia: a?.contato_emergencia ?? null,
			observacoes: a?.observacoes ?? null,
			foto_url: a?.foto_url ?? null,
			created_at: a?.created_at ?? u.created_at
		});
	}
	for (const a of fichas ?? []) {
		if (a.user_id) continue;
		lista.push({
			id: a.id,
			user_id: null,
			nome: a.nome,
			email: emailVisivel(a.email) ?? null,
			telefone: a.telefone ?? null,
			codigo_wbc: a.codigo_wbc ?? null,
			genero: a.genero ?? null,
			plano_id: a.plano_id ?? null,
			ativo: a.ativo !== false,
			nascimento_mascarado: a.nascimento_mascarado ?? null,
			endereco: a.endereco ?? null,
			contato_emergencia: a.contato_emergencia ?? null,
			observacoes: a.observacoes ?? null,
			foto_url: a.foto_url ?? null,
			created_at: a.created_at ?? null
		});
	}
	return lista.sort((x, y) => x.nome.localeCompare(y.nome, "pt-BR"));
});
var listarContasSemFicha_createServerFn_handler = createServerRpc({
	id: "76a41762a5ef66002c3ded08b8bb95f3571973c377afd0240bc9f5140d91ad42",
	name: "listarContasSemFicha",
	filename: "src/lib/admin-users.functions.ts"
}, (opts) => listarContasSemFicha.__executeServer(opts));
var listarContasSemFicha = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(listarContasSemFicha_createServerFn_handler, async ({ context }) => {
	await assertAdmin(context);
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const [{ data: users, error }, { data: alunos }, { data: roles }] = await Promise.all([
		supabaseAdmin.auth.admin.listUsers({
			page: 1,
			perPage: 1e3
		}),
		supabaseAdmin.from("alunos").select("user_id"),
		supabaseAdmin.from("user_roles").select("user_id, role")
	]);
	if (error) throw error;
	const comFicha = new Set((alunos ?? []).map((a) => a.user_id).filter(Boolean));
	const admins = new Set((roles ?? []).filter((r) => [
		"admin",
		"admin_master",
		"professor"
	].includes(String(r.role))).map((r) => r.user_id));
	return users.users.filter((u) => !comFicha.has(u.id) && !admins.has(u.id)).filter((u) => (u.email ?? "").toLowerCase() !== ADMIN_MASTER_EMAIL).map((u) => ({
		id: u.id,
		email: emailVisivel(u.email) ?? "Sem e-mail",
		nome: u.user_metadata?.nome || u.user_metadata?.full_name || (u.email ?? "").split("@")[0]
	}));
});
var vincularAlunoConta_createServerFn_handler = createServerRpc({
	id: "5ebf647375021800f00ad99245d1fec1a86eae1f27150fbd5c761fe9ff304dd3",
	name: "vincularAlunoConta",
	filename: "src/lib/admin-users.functions.ts"
}, (opts) => vincularAlunoConta.__executeServer(opts));
var vincularAlunoConta = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((data) => object({
	alunoId: string().uuid(),
	userId: string().uuid()
}).parse(data)).handler(vincularAlunoConta_createServerFn_handler, async ({ context, data }) => {
	await assertAdmin(context);
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const { data: existente } = await supabaseAdmin.from("alunos").select("id").eq("user_id", data.userId).maybeSingle();
	if (existente) throw new Error("Esta conta já está vinculada a outra ficha.");
	const { error } = await supabaseAdmin.from("alunos").update({ user_id: data.userId }).eq("id", data.alunoId).is("user_id", null);
	if (error) throw error;
	return { ok: true };
});
var relatorioAlunos_createServerFn_handler = createServerRpc({
	id: "29994de4dfab76f0c7419930d2ee451a7614a2b3a38649230bd86cf7a1568ce5",
	name: "relatorioAlunos",
	filename: "src/lib/admin-users.functions.ts"
}, (opts) => relatorioAlunos.__executeServer(opts));
var relatorioAlunos = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(relatorioAlunos_createServerFn_handler, async ({ context }) => {
	await assertAdmin(context);
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const [{ data: users }, { data: alunos }, { data: roles }] = await Promise.all([
		supabaseAdmin.auth.admin.listUsers({
			page: 1,
			perPage: 1e3
		}),
		supabaseAdmin.from("alunos").select("id, user_id, email, telefone, plano_id, ativo"),
		supabaseAdmin.from("user_roles").select("user_id, role")
	]);
	const todas = alunos ?? [];
	const comFicha = new Set(todas.map((a) => a.user_id).filter(Boolean));
	const admins = new Set((roles ?? []).filter((r) => [
		"admin",
		"admin_master",
		"professor"
	].includes(String(r.role))).map((r) => r.user_id));
	const emailMaster = (users?.users ?? []).find((u) => (u.email ?? "").toLowerCase() === ADMIN_MASTER_EMAIL)?.id;
	const lista = todas.filter((a) => a.ativo !== false && (!a.user_id || !admins.has(a.user_id) && a.user_id !== emailMaster));
	const chaves = /* @__PURE__ */ new Map();
	for (const a of lista) {
		const email = (a.email ?? "").trim().toLowerCase();
		const tel = (a.telefone ?? "").replace(/\D/g, "");
		for (const k of [email && `e:${email}`, tel && `t:${tel}`].filter(Boolean)) chaves.set(k, (chaves.get(k) ?? 0) + 1);
	}
	return {
		total: lista.length,
		semPlano: lista.filter((a) => !a.plano_id).length,
		semUserId: lista.filter((a) => !a.user_id).length,
		contasSemFicha: (users?.users ?? []).filter((u) => !comFicha.has(u.id) && !admins.has(u.id) && (u.email ?? "").toLowerCase() !== ADMIN_MASTER_EMAIL).length,
		duplicidades: [...chaves.values()].filter((n) => n > 1).length
	};
});
var redefinirSenhaUsuario_createServerFn_handler = createServerRpc({
	id: "1b6030ce7f69935c51b4104ae20ee3f0f66ad5af1f776a6c3494ad52919c05cf",
	name: "redefinirSenhaUsuario",
	filename: "src/lib/admin-users.functions.ts"
}, (opts) => redefinirSenhaUsuario.__executeServer(opts));
var redefinirSenhaUsuario = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((data) => object({ userId: string().uuid() }).parse(data)).handler(redefinirSenhaUsuario_createServerFn_handler, async ({ context, data }) => {
	await assertAdmin(context);
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const { data: alvo, error: alvoErr } = await supabaseAdmin.auth.admin.getUserById(data.userId);
	if (alvoErr || !alvo.user) throw new Error("Conta não encontrada.");
	if ((alvo.user.email ?? "").toLowerCase() === ADMIN_MASTER_EMAIL) throw new Error("A senha do Administrador Master só pode ser trocada por ele, no Perfil.");
	const srv = await import("./codigo-senha.server-pAGMMGn8.mjs");
	const senha = srv.gerarProvisoria();
	const { error } = await supabaseAdmin.auth.admin.updateUserById(data.userId, {
		password: senha,
		app_metadata: {
			...alvo.user.app_metadata,
			trocar_senha: true,
			provisoria_expira_em: new Date(Date.now() + srv.VALIDADE_PROVISORIA_MS).toISOString()
		}
	});
	if (error) throw new Error("Não foi possível redefinir a senha.");
	try {
		return { codigoEnviado: await srv.enviarCodigoSenha(supabaseAdmin, data.userId, alvo.user.email) };
	} catch (e) {
		return {
			senha,
			motivo: e instanceof Error ? e.message : "o código não pôde ser enviado"
		};
	}
});
var zerarDuasEtapas_createServerFn_handler = createServerRpc({
	id: "22127e8e1555a94ef7bcb57e1098c8114d17c08251a7722a06e717d84c79c239",
	name: "zerarDuasEtapas",
	filename: "src/lib/admin-users.functions.ts"
}, (opts) => zerarDuasEtapas.__executeServer(opts));
var zerarDuasEtapas = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((data) => object({ userId: string().uuid() }).parse(data)).handler(zerarDuasEtapas_createServerFn_handler, async ({ context, data }) => {
	await assertAdmin(context);
	if (String((context?.claims)?.email ?? "").toLowerCase() !== ADMIN_MASTER_EMAIL) throw new Error("Só o Administrador Master pode zerar as duas etapas.");
	if (data.userId === context.userId) throw new Error("Para trocar o seu celular, fale com o suporte.");
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const { data: lista, error } = await supabaseAdmin.auth.admin.mfa.listFactors({ userId: data.userId });
	if (error) throw new Error("Não foi possível zerar agora.");
	for (const f of lista.factors) {
		const { error: e } = await supabaseAdmin.auth.admin.mfa.deleteFactor({
			id: f.id,
			userId: data.userId
		});
		if (e) throw new Error("Não foi possível zerar agora.");
	}
	return { ok: true };
});
export { definirPerfil_createServerFn_handler, listarAlunos_createServerFn_handler, listarContasSemFicha_createServerFn_handler, listarUsuarios_createServerFn_handler, redefinirSenhaUsuario_createServerFn_handler, relatorioAlunos_createServerFn_handler, vincularAlunoConta_createServerFn_handler, zerarDuasEtapas_createServerFn_handler };
