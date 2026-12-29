import { t as createSsrRpc } from "./createSsrRpc-Bb2qZ-nL.mjs";
import { d as telefoneValido } from "./format-iArLZJhg.mjs";
import { r as createServerFn } from "./server-Cy88kwkx.mjs";
import { a as string, i as object, r as literal } from "../_libs/zod.mjs";
// node_modules/.nitro/vite/services/ssr/assets/auth-usuario.functions-_5uy7U1A.js
function emailVisivel(email) {
	if (!email || email.toLowerCase().endsWith(`@sem-email.wbc.invalid`)) return null;
	return email;
}
var usuarioSchema = string().trim().toLowerCase().regex(/^[a-z0-9._]{3,20}$/, "O usuário deve ter de 3 a 20 caracteres: letras, números, ponto ou _.");
/** Cliente descartável só para o login (não reaproveita o cliente de serviço). */
/** ilike sem curinga: "_" e "%" do nome de usuário valem como letra, não como "qualquer caractere". */
/** Entra com nome de usuário (o e-mail nunca volta para o navegador). */
var entrarComUsuario = createServerFn({ method: "POST" }).validator((data) => object({
	usuario: string().trim().min(1).max(40),
	senha: string().min(1).max(200)
}).parse(data)).handler(createSsrRpc("f54ee3924c1974c81cc40ab1a887e6032510147f94221f02b6ff831c2e5b997f"));
/** Cadastro sem confirmação por e-mail; e-mail opcional. */
var cadastrarConta = createServerFn({ method: "POST" }).validator((data) => object({
	nome: string().trim().min(2, "Informe seu nome.").max(80),
	usuario: usuarioSchema,
	email: string().trim().toLowerCase().email("E-mail inválido.").max(120).optional().or(literal("")),
	telefone: string().trim().refine((v) => telefoneValido(v), "Informe um WhatsApp válido com DDD (ex.: (79)99999-9999)."),
	senha: string().min(6, "A senha deve ter pelo menos 6 caracteres.").max(200)
}).parse(data)).handler(createSsrRpc("8a311daf90fef0e7f9f4f8bd90ef551ff29d50e5adcc30c7d3422021e0c5ba32"));
export { emailVisivel as n, entrarComUsuario as r, cadastrarConta as t };
