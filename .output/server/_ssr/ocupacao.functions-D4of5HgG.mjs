import { t as createSsrRpc } from "./createSsrRpc-CvA7gsXB.mjs";
import { r as createServerFn } from "./server-B8vs1BKr.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-BvStxamI.mjs";
// node_modules/.nitro/vite/services/ssr/assets/ocupacao.functions-D4of5HgG.js
/**
* Vagas ocupadas por aula. O aluno só enxerga as próprias reservas (RLS), então a contagem
* é feita no servidor e volta só o número de reservas confirmadas por aula, sem dados de ninguém.
* Considera aulas dos últimos 60 dias em diante e lê em páginas (o banco devolve no máximo 1000 linhas).
*/
var contarOcupacao = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("c543ecf7a0423d66c365662bb61790401c9e8385e3ebb895c94e3838806bd7e4"));
export { contarOcupacao };
