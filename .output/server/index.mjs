globalThis.__nitro_main__ = import.meta.url;
import { i as serve, r as NodeResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
import { a as toEventHandler, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
// #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs").then((n) => n.n)) };
globalThis.__nitro_vite_envs__ = services;
// node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
// #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"28c-U50wGEinVNsMkokjRW9tXS0Sux0\"",
		"mtime": "2026-12-29T03:27:21.831Z",
		"size": 652,
		"path": "../public/manifest.webmanifest"
	},
	"/offline.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"483-EaiWvteDKcIR0m/ouhyvcbGIESk\"",
		"mtime": "2026-12-29T03:27:21.831Z",
		"size": 1155,
		"path": "../public/offline.html"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"130e-hQLf9A0h9+infUBqEw8dF3co4vE\"",
		"mtime": "2026-12-29T03:27:21.831Z",
		"size": 4878,
		"path": "../public/favicon.png"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"60-Tb4mZZdVuQKD1Uiaw1Fq15sAGms\"",
		"mtime": "2026-12-29T03:27:21.832Z",
		"size": 96,
		"path": "../public/robots.txt"
	},
	"/og.png": {
		"type": "image/png",
		"etag": "\"3d259-uDBdX+ljsEjV8dJwj6kKFLIN3KQ\"",
		"mtime": "2026-12-29T03:27:21.832Z",
		"size": 250457,
		"path": "../public/og.png"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"183-oakQCcAQOPXpUJOcLAVkkoN08BY\"",
		"mtime": "2026-12-29T03:27:21.832Z",
		"size": 387,
		"path": "../public/sitemap.xml"
	},
	"/sw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8c1-1/DiNjDN68NMUOt1STnT0HUD+xE\"",
		"mtime": "2026-12-29T03:27:21.832Z",
		"size": 2241,
		"path": "../public/sw.js"
	},
	"/google637b2f92ab331919.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"35-QtcyNqR1ldTiNd+xVH0frAk3TiI\"",
		"mtime": "2026-12-29T03:27:21.831Z",
		"size": 53,
		"path": "../public/google637b2f92ab331919.html"
	},
	"/assets/AdminGuard-CRryhKJb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9-7FlbIyG4ml+hsL/nSXy/lOp/5Ik\"",
		"mtime": "2026-12-29T03:27:18.854Z",
		"size": 505,
		"path": "../public/assets/AdminGuard-CRryhKJb.js"
	},
	"/assets/PlanoDetails-Dnzr-fFs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10a5-gbheKZ0FIXTUahDs3RZHZx9fGsU\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 4261,
		"path": "../public/assets/PlanoDetails-Dnzr-fFs.js"
	},
	"/assets/RecordDialog-LsC8ztTJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e7-Am65mXBF0Ngf1DqgpIjfIHZVKU8\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 4839,
		"path": "../public/assets/RecordDialog-LsC8ztTJ.js"
	},
	"/assets/AppShell-BO-UDm3p.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1986d-ZEcCFRMsJEwtX3TrS3LPWhbXuNM\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 104557,
		"path": "../public/assets/AppShell-BO-UDm3p.js"
	},
	"/assets/SegundaEtapa-DhA9vP1t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1317-VIjrOZAcwumXvCWCQvmNGJTtKgo\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 4887,
		"path": "../public/assets/SegundaEtapa-DhA9vP1t.js"
	},
	"/assets/WhatsAppButton-DoyEWsR-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"466-Ka3XK5fOUgm/jiMHOVj0zlLOxoY\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 1126,
		"path": "../public/assets/WhatsAppButton-DoyEWsR-.js"
	},
	"/assets/_id-DcSwayvk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99e-qO07kAMxi28mqHPakGBy6FIyd7s\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 2462,
		"path": "../public/assets/_id-DcSwayvk.js"
	},
	"/assets/admin-CqeUYfLm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e7f-EvXlZpFG3DlsUQYu/lSSqYokUx0\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 7807,
		"path": "../public/assets/admin-CqeUYfLm.js"
	},
	"/assets/admin-users.functions-BnZpHouD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43e-i/FqIET2h/S5co82jm7lcJH/P50\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 1086,
		"path": "../public/assets/admin-users.functions-BnZpHouD.js"
	},
	"/assets/agenda-CN4n_LLI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef3-KgrJN/TnX0JcvIjNPmUwEYPr/E0\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 3827,
		"path": "../public/assets/agenda-CN4n_LLI.js"
	},
	"/assets/agenda-Drp4TGYE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33ff-afnCTSfVHyAaqfdGP58LCbEBAJg\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 13311,
		"path": "../public/assets/agenda-Drp4TGYE.js"
	},
	"/assets/alert-dialog-PVN0wXJs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e26-R/+5a8sJ7+fUqPNQvfRa6VXEGRY\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 3622,
		"path": "../public/assets/alert-dialog-PVN0wXJs.js"
	},
	"/assets/alunos-CtaJKEXM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3127-HcrD5HYRUz8+Pnff4NH/YNnpvO4\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 12583,
		"path": "../public/assets/alunos-CtaJKEXM.js"
	},
	"/assets/app-BGPfZf7U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19bd-ekoJQTwlTAopy6Cm7Lj3KBRHBdc\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 6589,
		"path": "../public/assets/app-BGPfZf7U.js"
	},
	"/assets/assiduidade-Bc1bHTxd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bfc-P1C+XJjaoWSzRjm1A632nsnEX3s\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 3068,
		"path": "../public/assets/assiduidade-Bc1bHTxd.js"
	},
	"/assets/aulas-0Ok9NYi7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b72-dKjddTdXcXOjG3Xx29nNyWF4CAo\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 2930,
		"path": "../public/assets/aulas-0Ok9NYi7.js"
	},
	"/logo.png": {
		"type": "image/png",
		"etag": "\"1605ba-kAsthtUPMChtdN7kI1fbSW2aYbU\"",
		"mtime": "2026-12-29T03:27:21.832Z",
		"size": 1443258,
		"path": "../public/logo.png"
	},
	"/assets/auth-DQcB-TCk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35f4-lycl0UXISo0QJW+e8GjGtebcLtw\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 13812,
		"path": "../public/assets/auth-DQcB-TCk.js"
	},
	"/assets/auth-middleware-DBV8voHN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-7i1PhiHFjWsvVinqAI3Dmehs8JM\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 78,
		"path": "../public/assets/auth-middleware-DBV8voHN.js"
	},
	"/assets/auth-usuario.functions-C1S7envW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"162-FEOUvhJf9y5bjXwktqK9mKRGb4I\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 354,
		"path": "../public/assets/auth-usuario.functions-C1S7envW.js"
	},
	"/assets/booking-BfV9uaK0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1093-CdUNlCMosaHj9T+3RA+qhrRiMGg\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 4243,
		"path": "../public/assets/booking-BfV9uaK0.js"
	},
	"/assets/bulldog-D9Q-Zrvk.webp": {
		"type": "image/webp",
		"etag": "\"157a8-2WPLNOELYrSx39YRcnl120iLdeI\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 87976,
		"path": "../public/assets/bulldog-D9Q-Zrvk.webp"
	},
	"/assets/check-3HH8djk9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"87-M9vZkbOA1WGTVRTbJ98PbKEZcjs\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 135,
		"path": "../public/assets/check-3HH8djk9.js"
	},
	"/assets/camera-CQZbGCAb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15b-bnbgIGx6PLypwo2VddPCCBwQDyA\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 347,
		"path": "../public/assets/camera-CQZbGCAb.js"
	},
	"/assets/checkin-DZLQ0e6a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ab9-b6JdOmNBmjxGE2wz05h4QkOiz7k\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 2745,
		"path": "../public/assets/checkin-DZLQ0e6a.js"
	},
	"/assets/chevron-down-Mx8Rwty6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-JQ0rxiVB4dGoVFCBbnfIfD3TArA\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 139,
		"path": "../public/assets/chevron-down-Mx8Rwty6.js"
	},
	"/assets/chevron-right-ByGdU1Kh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-JdL0irXQ8fx2F2NeJ/qN9D/BG8M\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 141,
		"path": "../public/assets/chevron-right-ByGdU1Kh.js"
	},
	"/assets/codigo-senha.functions-CDXwhRpa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"226-t+Iuurkt9pS865KMfOqRR/fPhjE\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 550,
		"path": "../public/assets/codigo-senha.functions-CDXwhRpa.js"
	},
	"/assets/eventos-B85xDk35.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1353-Jw9YwjbsyeOTwoFyBFZAw42RZGc\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 4947,
		"path": "../public/assets/eventos-B85xDk35.js"
	},
	"/assets/eventos-Cr8LGt01.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2079-uySFq3fKq0ZRLQGAPyrrmBFRYLE\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 8313,
		"path": "../public/assets/eventos-Cr8LGt01.js"
	},
	"/assets/client-oIwVPigi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"32f12-uUoj/AIpt45QfU2xH9c1rWj+ApY\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 208658,
		"path": "../public/assets/client-oIwVPigi.js"
	},
	"/assets/eye-Ca96rtL8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b-pJ26QfDhPCjGN/bWDRZn5hYn0Rg\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 267,
		"path": "../public/assets/eye-Ca96rtL8.js"
	},
	"/assets/clock-BxHuTKNE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b4-jtd44NRxg2hTB23w8avJt14uoXo\"",
		"mtime": "2026-12-29T03:27:18.857Z",
		"size": 180,
		"path": "../public/assets/clock-BxHuTKNE.js"
	},
	"/assets/financeiro-BGKa2OnT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16c5-mvhGSSqOKnxQIZ0KTIlWmNVewOM\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 5829,
		"path": "../public/assets/financeiro-BGKa2OnT.js"
	},
	"/assets/financeiro-UZemvjDu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2603-MQ6+/oPLTAxa5xdXbrT74KJ4KZo\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 9731,
		"path": "../public/assets/financeiro-UZemvjDu.js"
	},
	"/assets/invariant-DEEwAagU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c-eVh/3DMi1s3cxf4N/OJar+ew1jA\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 60,
		"path": "../public/assets/invariant-DEEwAagU.js"
	},
	"/assets/key-round-BKNvec6d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16e-zrZj2JUBDQsUd0LJMvVFPhDmr5Y\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 366,
		"path": "../public/assets/key-round-BKNvec6d.js"
	},
	"/assets/label-BcgTcLm-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a1-SkkQkMJRBLW+MsAoFi0qqkS1kg8\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 1697,
		"path": "../public/assets/label-BcgTcLm-.js"
	},
	"/assets/horarios-CjV1yS4k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15be9-PP5x+wn36+Vubg80QrqxTtYnip4\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 89065,
		"path": "../public/assets/horarios-CjV1yS4k.js"
	},
	"/assets/layout-grid-jk6u1jE5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165-ehJ3h17fhTm+iCItxCN1TwHv5Vo\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 357,
		"path": "../public/assets/layout-grid-jk6u1jE5.js"
	},
	"/assets/index-DWGkSr3z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"69e27-yPUM1DvH8JrfsqxTuvZOm+paIhg\"",
		"mtime": "2026-12-29T03:27:18.850Z",
		"size": 433703,
		"path": "../public/assets/index-DWGkSr3z.js"
	},
	"/assets/link-BGKy25Qi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb3-fc+4O/EcP5Zf09fHvD8ttF++Zw0\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 11187,
		"path": "../public/assets/link-BGKy25Qi.js"
	},
	"/assets/loader-circle-54xxh0mO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-ZxBK+53N2TvCfL87oXX8fXFvTzI\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 155,
		"path": "../public/assets/loader-circle-54xxh0mO.js"
	},
	"/assets/message-circle-DcRRCFsI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc-+ae0crTyTujcdjli1NOgelCSnxk\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 252,
		"path": "../public/assets/message-circle-DcRRCFsI.js"
	},
	"/assets/modalidades-BSYWXx1N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcd-nOBFmrtvE7Gqpa1cPXP9haG9ICo\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 3533,
		"path": "../public/assets/modalidades-BSYWXx1N.js"
	},
	"/assets/modalidades-GI3HLXxX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"550-Dug1rKSnI2FOp4/AFKorO/urSSM\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 1360,
		"path": "../public/assets/modalidades-GI3HLXxX.js"
	},
	"/assets/not-found-DIgawKw1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37-RTB6YH5iXRKeXz1Sn6ZQ+vS0lnc\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 55,
		"path": "../public/assets/not-found-DIgawKw1.js"
	},
	"/assets/notificacoes-DPP3k7Aa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"157-o3SLnDZg3Dfo+t0mGHULcSsmnWk\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 343,
		"path": "../public/assets/notificacoes-DPP3k7Aa.js"
	},
	"/assets/notificacoes-SRajFCqC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45f-lJDHzsNjKFXnvDHsjcwSDujnL6w\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 1119,
		"path": "../public/assets/notificacoes-SRajFCqC.js"
	},
	"/assets/perfil-C8UBixMo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"304f-gNgeUDRjmpGfQzRhMM+zbG6n0IY\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 12367,
		"path": "../public/assets/perfil-C8UBixMo.js"
	},
	"/assets/performance-DcbXDKHP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a39-SMFvh2DETbkbSr01iM/kKv3GMXo\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 10809,
		"path": "../public/assets/performance-DcbXDKHP.js"
	},
	"/assets/plano-format-BxVzLYaE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"637-JReEARgw7p54n0rMD7nQgXD3/68\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 1591,
		"path": "../public/assets/plano-format-BxVzLYaE.js"
	},
	"/assets/ocupacao.functions-Bd_GNKRn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-ihyr1YC/XVPcg7AgP3C6IRAgegc\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 246,
		"path": "../public/assets/ocupacao.functions-Bd_GNKRn.js"
	},
	"/assets/planos-Ci1RUmul.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d0f-o6UsCqMc9LcjthDj6pYnP8PYm9g\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 7439,
		"path": "../public/assets/planos-Ci1RUmul.js"
	},
	"/assets/planos-DQJZvjaE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1965-wUADGvSHP7j+9S9jHboza7+t/9A\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 6501,
		"path": "../public/assets/planos-DQJZvjaE.js"
	},
	"/assets/pencil-LPeocZ5t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11f-cPFPA/g2xjaaZNF8nPhe92icvCQ\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 287,
		"path": "../public/assets/pencil-LPeocZ5t.js"
	},
	"/assets/plus-C5jvAUZb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4-zZ3NNf+/56Dl7KDrA9QnqHFCsf4\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 164,
		"path": "../public/assets/plus-C5jvAUZb.js"
	},
	"/assets/preload-helper-R0Ue5mFf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"88c-pppOBFjM0zjnyNwEGk4sqnqNTVs\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 2188,
		"path": "../public/assets/preload-helper-R0Ue5mFf.js"
	},
	"/assets/privacidade-BZVIwu7q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7e-iyvC+UtlLkmmMHLcFu66zkUo5IM\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 3966,
		"path": "../public/assets/privacidade-BZVIwu7q.js"
	},
	"/assets/redirect-DmtLUW0N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184-TRM49T5nvIhX8okm9YKQe/jdlzE\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 388,
		"path": "../public/assets/redirect-DmtLUW0N.js"
	},
	"/assets/reset-password-B6jGrQJa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"924-DFx++21ucN70z/9QHeXG5djUdM4\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 2340,
		"path": "../public/assets/reset-password-B6jGrQJa.js"
	},
	"/assets/root-DLTE-HSj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20-vSYConOtSP6ciwr9zKsPixNwWmc\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 32,
		"path": "../public/assets/root-DLTE-HSj.js"
	},
	"/assets/route-Dh4wcQWp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5ed-3LbRYVvFGfZJhcRt5un+dahM+YY\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 1517,
		"path": "../public/assets/route-Dh4wcQWp.js"
	},
	"/assets/routes-Bgyixt35.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2263-yNkN6AcaTywLuUaJeN3pR1yGrVc\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 8803,
		"path": "../public/assets/routes-Bgyixt35.js"
	},
	"/assets/select-BmGO1bYF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7cd7-BUplCtXXyeL0FO61wTFqxNHXLM8\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 31959,
		"path": "../public/assets/select-BmGO1bYF.js"
	},
	"/assets/styles-DA2Dp6c7.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"12f62-3ABDtJlZgDuRBY4W3jwCZWG4k30\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 77666,
		"path": "../public/assets/styles-DA2Dp6c7.css"
	},
	"/assets/switch-DmyYxL61.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10c3-x+/cimq8y1wvNkgFSJ5kgTBtldo\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 4291,
		"path": "../public/assets/switch-DmyYxL61.js"
	},
	"/assets/textarea-CtarROPk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"206-CaGA46TJzQWPxl8Ox9T7JjgH8bw\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 518,
		"path": "../public/assets/textarea-CtarROPk.js"
	},
	"/assets/treinos-D4AtYKey.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcb-D+7m5tl2p1rivpqYjcF98Fw0BbY\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 3531,
		"path": "../public/assets/treinos-D4AtYKey.js"
	},
	"/assets/useMutation-DY3rJPUn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d0-m4RZZhX+mrTAnFyMg3oMrlv6wYA\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 2256,
		"path": "../public/assets/useMutation-DY3rJPUn.js"
	},
	"/assets/trash-2-Cvy7xzHd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"153-cplN1SO63OPVnXprEJvB0kRrD/M\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 339,
		"path": "../public/assets/trash-2-Cvy7xzHd.js"
	},
	"/assets/useQuery-DRXyWv12.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"225d-0S3Mx3OqLiuHN63rrVl6u4iql1E\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 8797,
		"path": "../public/assets/useQuery-DRXyWv12.js"
	},
	"/assets/useRouter-BwiS45aQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21cd-CFibkUjFSCxDeAWPiLq6qG0UAtg\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 8653,
		"path": "../public/assets/useRouter-BwiS45aQ.js"
	},
	"/assets/useServerFn-DXiNfRPI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"171-cxdrOO/5V8evtCJ1xshgJ+CwuPA\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 369,
		"path": "../public/assets/useServerFn-DXiNfRPI.js"
	},
	"/assets/usuarios-D95NWz2w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc1-gCIdw0IZdXijI7qDn4ukbfhjxho\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 4033,
		"path": "../public/assets/usuarios-D95NWz2w.js"
	},
	"/assets/wine-barbell-logo.png.asset-7lMEkzX1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"511-frtM091zlm0atQgKWrPjqwUeBdk\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 1297,
		"path": "../public/assets/wine-barbell-logo.png.asset-7lMEkzX1.js"
	},
	"/assets/whatsapp-B3hqgDYd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7192-4pCMEoCDvuOoy2ebQ8uJ1zEHUpQ\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 29074,
		"path": "../public/assets/whatsapp-B3hqgDYd.js"
	},
	"/assets/wod-CPRiUNIj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b19-HptZLA1wYnpWGdGSlFFUd6XaJO8\"",
		"mtime": "2026-12-29T03:27:18.858Z",
		"size": 2841,
		"path": "../public/assets/wod-CPRiUNIj.js"
	},
	"/icons/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"570d-4Hn0Qd2BCrsMRe1a3Y3/KMUSqWE\"",
		"mtime": "2026-12-29T03:27:21.830Z",
		"size": 22285,
		"path": "../public/icons/apple-touch-icon.png"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"606c-bCa3d2WO6XcaKvexbZu0U7i5V8w\"",
		"mtime": "2026-12-29T03:27:21.831Z",
		"size": 24684,
		"path": "../public/icons/icon-192.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"1fd2a-YlT5vr+IpepPtCsJCZNKp8SVj2I\"",
		"mtime": "2026-12-29T03:27:21.831Z",
		"size": 130346,
		"path": "../public/icons/icon-512.png"
	},
	"/icons/icon-maskable-512.png": {
		"type": "image/png",
		"etag": "\"15195-ONoWz0Sy3wOXD68FPwR8uBfb3Jo\"",
		"mtime": "2026-12-29T03:27:21.831Z",
		"size": 86421,
		"path": "../public/icons/icon-maskable-512.png"
	}
};
// #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
// #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
// node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
// #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_ZMQQhZ = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_ZMQQhZ
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
// node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
// #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
// #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
// node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
// node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
// #nitro/virtual/tracing
var tracingSrvxPlugins = [];
// node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
export { node_server_default as default };
