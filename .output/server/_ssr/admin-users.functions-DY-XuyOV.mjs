import { t as createSsrRpc } from "./createSsrRpc-5lpgvWg8.mjs";
import { r as createServerFn } from "./server-B7OgH4N-.mjs";
import { a as string, i as object, n as _enum } from "../_libs/zod.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-4rrmHzsa.mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin-users.functions-DY-XuyOV.js
/** True quando a conta-alvo é o Administrador Master (ninguém pode alterá-lo). */
var listarUsuarios = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("c54425093469e57aaed23a611404eea5f856fc178dd95056211ce9471b26d622"));
var definirPerfil = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((data) => object({
	userId: string().uuid(),
	perfil: _enum([
		"aluno",
		"professor",
		"admin"
	])
}).parse(data)).handler(createSsrRpc("895d433f65aa7330a6f4351cd71ec9edef5aca9d3e43886adeaef213054e4615"));
/** Administração (admin ou master) — usada nas listagens administrativas. */
/**
* Admin com Google Authenticator cadastrado só age com a sessão que passou pelo código (aal2).
* Vale mesmo antes do SQL v1.28.0: estas rotas usam a chave de serviço, que não passa pelo RLS.
*/
/**
* Fonte de verdade da página Alunos: toda conta com papel "aluno" aparece,
* tenha ou não ficha, plano, reserva ou pagamento (LEFT JOIN com alunos).
* Fichas ainda sem conta vinculada também continuam listadas.
*/
var listarAlunos = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("aa93de5c905bb856becf674c3e91ed771465aaa730d5f0672e742c856f339c4a"));
/** Contas de aluno (não administrativas) que ainda não possuem ficha. */
var listarContasSemFicha = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("76a41762a5ef66002c3ded08b8bb95f3571973c377afd0240bc9f5140d91ad42"));
/** Vincula manualmente uma ficha de aluno a uma conta de acesso. */
var vincularAlunoConta = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((data) => object({
	alunoId: string().uuid(),
	userId: string().uuid()
}).parse(data)).handler(createSsrRpc("5ebf647375021800f00ad99245d1fec1a86eae1f27150fbd5c761fe9ff304dd3"));
/** Relatório numérico da base de alunos. */
var relatorioAlunos = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("29994de4dfab76f0c7419930d2ee451a7614a2b3a38649230bd86cf7a1568ce5"));
/**
* Admin redefine a senha de uma conta (padrão EFCsys, skill recuperar-senha).
* Gera uma senha provisória de 6 números, que vale 48 h e obriga a trocar no primeiro acesso.
* Se a conta tem WhatsApp (bot conectado) ou e-mail, o código vai sozinho e a provisória fica secreta;
* senão, a provisória volta uma única vez para ser repassada à pessoa, com o motivo.
* Qualquer admin pode redefinir, exceto a senha do Administrador Master.
*/
var redefinirSenhaUsuario = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((data) => object({ userId: string().uuid() }).parse(data)).handler(createSsrRpc("1b6030ce7f69935c51b4104ae20ee3f0f66ad5af1f776a6c3494ad52919c05cf"));
/**
* Admin Master apaga o Google Authenticator de outro administrador (celular perdido ou trocado).
* Na próxima entrada, a pessoa cadastra de novo. Ninguém zera o próprio por aqui.
*/
var zerarDuasEtapas = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((data) => object({ userId: string().uuid() }).parse(data)).handler(createSsrRpc("22127e8e1555a94ef7bcb57e1098c8114d17c08251a7722a06e717d84c79c239"));
export { redefinirSenhaUsuario as a, zerarDuasEtapas as c, listarUsuarios as i, listarAlunos as n, relatorioAlunos as o, listarContasSemFicha as r, vincularAlunoConta as s, definirPerfil as t };
