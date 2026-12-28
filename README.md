# Wine Barbell Club

PWA de gestão de estúdio de treinamento (LPO e Híbrido).

- `docs/referencias/briefing.md`: briefing completo do app
- `docs/referencias/mockup.html`: mockup de referência das telas
- `public/logo.png`: logo oficial

## Rodar e publicar
- No computador: `npm ci --include=dev` e `npm run dev`.
- **Antes de cada commit que muda o app:** `npm run build` e commitar o `.output/` junto. A Shard Cloud não monta nada: ela só roda `node index.js`, que liga `.output/server/index.mjs` (cabe em 512 MB).
- O `.npmrc` (`omit=dev` e `save=false`) faz o `npm i` da Shard não instalar nada nem reescrever o `package-lock`; para adicionar pacote use `npm install -D --save nome`; todo pacote fica em `devDependencies` porque o servidor montado já leva o que precisa.
- O CI (`.github/workflows/ci.yml`) confere tipos, testes e se o `.output/` commitado está em dia com o código.
- Valores públicos do navegador (`VITE_*`) ficam em `.env.production`. Segredos só no painel da Shard (nomes em `.env.example`).
