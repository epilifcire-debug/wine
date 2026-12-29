import { t as createServerRpc } from "./createServerRpc-CkcfIsxP.mjs";
import { r as createServerFn } from "./server-jcsKY8IM.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-D6FEmTCV.mjs";
import { n as dataISOBrasilia } from "./format-iArLZJhg.mjs";
// node_modules/.nitro/vite/services/ssr/assets/ocupacao.functions-DIvjFgUV.js
/**
* Vagas ocupadas por aula. O aluno só enxerga as próprias reservas (RLS), então a contagem
* é feita no servidor e volta só o número de reservas confirmadas por aula, sem dados de ninguém.
* Considera aulas dos últimos 60 dias em diante e lê em páginas (o banco devolve no máximo 1000 linhas).
*/
var contarOcupacao_createServerFn_handler = createServerRpc({
	id: "c543ecf7a0423d66c365662bb61790401c9e8385e3ebb895c94e3838806bd7e4",
	name: "contarOcupacao",
	filename: "src/lib/ocupacao.functions.ts"
}, (opts) => contarOcupacao.__executeServer(opts));
var contarOcupacao = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(contarOcupacao_createServerFn_handler, async () => {
	const { supabaseAdmin } = await import("./client.server-DP5_l0A2.mjs");
	const desde = dataISOBrasilia(/* @__PURE__ */ new Date(Date.now() - 5184e6));
	const contagem = {};
	const pagina = 1e3;
	for (let de = 0; de < 5e4; de += pagina) {
		const { data, error } = await supabaseAdmin.from("reservas").select("horario_id, horarios!inner(data)").eq("status", "confirmada").gte("horarios.data", desde).order("id", { ascending: true }).range(de, de + pagina - 1);
		if (error) throw error;
		for (const row of data ?? []) {
			const id = row.horario_id;
			contagem[id] = (contagem[id] ?? 0) + 1;
		}
		if (!data || data.length < pagina) break;
	}
	return contagem;
});
export { contarOcupacao_createServerFn_handler };
