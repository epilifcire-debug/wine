// Arquivo que a Shard Cloud executa (node index.js).
// O app já vem montado em .output/ (npm run build antes do commit); aqui só liga o servidor.
import { readFileSync } from "node:fs";

process.env.HOST ??= "0.0.0.0";
process.env.PORT ??= "80";

const versao = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf-8")).version;
const montada = readFileSync(new URL("./.output/versao.txt", import.meta.url), "utf-8").trim();
if (montada !== versao) console.warn(`[start] .output é da v${montada}, package.json diz v${versao}: rode npm run build`);
console.log(`[start] v${montada} na porta ${process.env.PORT}`);
await import("./.output/server/index.mjs");
