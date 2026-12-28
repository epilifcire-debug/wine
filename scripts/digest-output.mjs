// Impressão digital do .output, para o CI saber se o .output commitado está em dia com o código.
// O cliente (.output/public) sai igual byte a byte. No servidor, o Rollup muda a ordem dos trechos
// e os hashes dos nomes conforme a pasta onde se monta; por isso lá compara as linhas sem os hashes
// e sem a ordem. Data do build, mtime e a pasta do computador que montou também ficam de fora.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const HASH = /-[A-Za-z0-9_-]{8}\.(mjs|js)\b/g;
const LAZY = /_lazy_[A-Za-z0-9]{6}/g;
const VOLATIL = /"(date|mtime)": "[^"]*"/g;
// Caminho absoluto da pasta de quem montou (C:/Users/..., /home/...), até src/ ou node_modules/.
const PASTA = /(["'`])(?:[A-Za-z]:)?\/[^"'`\n]*?\/(src|node_modules)\//g;
const publico = [];
const servidor = [];

function andar(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) andar(p);
    else {
      const rel = relative(".output", p).split("\\").join("/");
      const c = readFileSync(p);
      if (rel.startsWith("public/")) publico.push(rel + "\0" + createHash("sha256").update(c).digest("hex"));
      else
        for (const linha of c.toString("utf-8").split("\\\\").join("/").replace(PASTA, "$1./$2/").replace(VOLATIL, "").replace(HASH, "-H.$1").replace(LAZY, "_lazy_X").split("\n"))
          servidor.push(rel.replace(HASH, "-H.$1") + "\0" + linha);
    }
  }
}
andar(".output");
const tudo = publico.sort().join("\n") + "\n--\n" + servidor.sort().join("\n");
// --lista mostra as linhas comparadas (o CI usa para mostrar o que mudou).
console.log(process.argv.includes("--lista") ? tudo : createHash("sha256").update(tudo).digest("hex"));
