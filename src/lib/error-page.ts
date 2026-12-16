export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#0A0A0A" />
    <title>Algo deu errado — Wine Barbell Club</title>
    <style>
      html,body{margin:0;height:100%;background:#0A0A0A;color:#fff;font-family:Inter,system-ui,sans-serif}
      main{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center}
      img{width:120px;height:auto}
      h1{font-size:20px;margin:24px 0 8px}
      p{color:#A3A3A3;font-size:14px;max-width:320px;line-height:1.5;margin:0}
      .acoes{display:flex;gap:8px;margin-top:24px;flex-wrap:wrap;justify-content:center}
      button,a{border-radius:8px;padding:12px 20px;font-size:14px;font-weight:600;text-decoration:none;cursor:pointer;font-family:inherit}
      button{background:#B49B63;color:#0A0A0A;border:0}
      a{background:transparent;color:#B49B63;border:1px solid #B49B63}
      small{margin-top:32px;color:#737373;font-size:12px}
      small a{border:0;padding:0;font-weight:400;color:#B49B63}
    </style>
  </head>
  <body>
    <main>
      <img src="/icons/icon-192.png" alt="Wine Barbell Club" />
      <h1>Esta página não carregou</h1>
      <p>Tivemos um problema do nosso lado. Tente de novo em instantes ou volte para o início.</p>
      <div class="acoes">
        <button type="button" onclick="location.reload()">Tentar novamente</button>
        <a href="/">Início</a>
      </div>
      <small>v${__APP_VERSION__} · by: <a href="https://www.efcsys.com" target="_blank" rel="noopener">efcsys</a></small>
    </main>
  </body>
</html>`;
}
