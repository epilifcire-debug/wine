// Impressão digital do .output, ignorando o que muda a cada build sem mudar o app
// (data do build e mtime/ordem dos arquivos públicos). O CI compara antes e depois de montar.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const VOLATIL = /"(date|mtime)": "[^"]*"/g;
const h = createHash("sha256");
function andar(dir) {
  for (const nome of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = join(dir, nome.name);
    if (nome.isDirectory()) andar(p);
    else {
      let c = readFileSync(p, "utf-8");
      if (p.endsWith("nitro.json") || p.endsWith(join("server", "index.mjs")))
        c = c.replace(VOLATIL, "").split("\n").sort().join("\n");
      h.update(p + "\0" + c + "\0");
    }
  }
}
andar(".output");
console.log(h.digest("hex"));
