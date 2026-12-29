import { t as createServerRpc } from "./createServerRpc-DqMTYkvB.mjs";
import { r as createServerFn } from "./server-C6T9PmcU.mjs";
// node_modules/.nitro/vite/services/ssr/assets/vitrine.functions-Dx9-cHl9.js
var carregarVitrine_createServerFn_handler = createServerRpc({
	id: "2b8831580a55bc380407a3d0b6918d4cc46f7c1406bcf4993262e95219ebb112",
	name: "carregarVitrine",
	filename: "src/lib/vitrine.functions.ts"
}, (opts) => carregarVitrine.__executeServer(opts));
var carregarVitrine = createServerFn({ method: "GET" }).handler(carregarVitrine_createServerFn_handler, async () => {
	try {
		const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
		const [planos, modalidades] = await Promise.all([supabaseAdmin.from("planos").select("id, nome, descricao, beneficios, tipo, duracao_meses, preco_centavos, ilimitado").eq("ativo", true).order("ordem", { ascending: true }), supabaseAdmin.from("modalidades").select("id, nome, descricao, o_que_e").eq("ativo", true).order("nome", { ascending: true })]);
		return {
			planos: planos.data ?? [],
			modalidades: modalidades.data ?? []
		};
	} catch (e) {
		console.error("[vitrine]", e);
		return {
			planos: [],
			modalidades: []
		};
	}
});
export { carregarVitrine_createServerFn_handler };
