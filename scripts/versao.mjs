// Grava a versão montada em .output/versao.txt; o index.js avisa se o .output ficou para trás.
import { readFileSync, writeFileSync } from "node:fs";
const { version } = JSON.parse(readFileSync("package.json", "utf-8"));
writeFileSync(".output/versao.txt", `${version}\n`);
