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
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"130e-hQLf9A0h9+infUBqEw8dF3co4vE\"",
		"mtime": "2026-12-29T04:06:03.989Z",
		"size": 4878,
		"path": "../public/favicon.png"
	},
	"/google637b2f92ab331919.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"35-QtcyNqR1ldTiNd+xVH0frAk3TiI\"",
		"mtime": "2026-12-29T04:06:03.989Z",
		"size": 53,
		"path": "../public/google637b2f92ab331919.html"
	},
	"/offline.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"483-EaiWvteDKcIR0m/ouhyvcbGIESk\"",
		"mtime": "2026-12-29T04:06:03.989Z",
		"size": 1155,
		"path": "../public/offline.html"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"28c-U50wGEinVNsMkokjRW9tXS0Sux0\"",
		"mtime": "2026-12-29T04:06:03.989Z",
		"size": 652,
		"path": "../public/manifest.webmanifest"
	},
	"/og.png": {
		"type": "image/png",
		"etag": "\"3d259-uDBdX+ljsEjV8dJwj6kKFLIN3KQ\"",
		"mtime": "2026-12-29T04:06:03.990Z",
		"size": 250457,
		"path": "../public/og.png"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"60-Tb4mZZdVuQKD1Uiaw1Fq15sAGms\"",
		"mtime": "2026-12-29T04:06:03.989Z",
		"size": 96,
		"path": "../public/robots.txt"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"183-oakQCcAQOPXpUJOcLAVkkoN08BY\"",
		"mtime": "2026-12-29T04:06:03.990Z",
		"size": 387,
		"path": "../public/sitemap.xml"
	},
	"/sw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8c1-1/DiNjDN68NMUOt1STnT0HUD+xE\"",
		"mtime": "2026-12-29T04:06:03.990Z",
		"size": 2241,
		"path": "../public/sw.js"
	},
	"/assets/AppShell-D8w5-a_i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1986d-IwepMXA1XDo28+/DadWDu3e+JLw\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 104557,
		"path": "../public/assets/AppShell-D8w5-a_i.js"
	},
	"/assets/AdminGuard-Coo9q5VZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9-ZmwDjL7mPve926AK9rgp85mHdRI\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 505,
		"path": "../public/assets/AdminGuard-Coo9q5VZ.js"
	},
	"/assets/PlanoDetails-4Hqihs-U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10a5-X9F5C0SGYhCW1aOUsY/SdtiXLjc\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 4261,
		"path": "../public/assets/PlanoDetails-4Hqihs-U.js"
	},
	"/assets/RecordDialog-CVeAgcxW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e7-S3+XAY3KIUs+ovwAoj2sPIV9k2w\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 4839,
		"path": "../public/assets/RecordDialog-CVeAgcxW.js"
	},
	"/assets/SegundaEtapa-BeqGrvoM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1317-kS0sXq0tzLso+JhgcLq58/ijRNY\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 4887,
		"path": "../public/assets/SegundaEtapa-BeqGrvoM.js"
	},
	"/assets/WhatsAppButton-NUqio5Wg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"466-jQeBa2A7z5uZmV6HBfR7yfnmUHQ\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 1126,
		"path": "../public/assets/WhatsAppButton-NUqio5Wg.js"
	},
	"/assets/_id-C1oWCURo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99e-PLq1YIK198zjxVk0Jrf/AxsQMpc\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 2462,
		"path": "../public/assets/_id-C1oWCURo.js"
	},
	"/assets/admin-DpylgBlI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e7f-08v5i2vyRL+ulTIxw3PtSg9vwcI\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 7807,
		"path": "../public/assets/admin-DpylgBlI.js"
	},
	"/assets/admin-users.functions-B8hpWUaL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43e-msz+zykaTT1VvuG7KpuEB7o15kw\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 1086,
		"path": "../public/assets/admin-users.functions-B8hpWUaL.js"
	},
	"/assets/agenda-CMKs8ggW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef3-EoMQO4e6JsQWWC6Ny8wSzxJLYgc\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 3827,
		"path": "../public/assets/agenda-CMKs8ggW.js"
	},
	"/assets/agenda-ChHaDpiJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33ff-62KxaxesQkbrP96heqsCgOoYB4s\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 13311,
		"path": "../public/assets/agenda-ChHaDpiJ.js"
	},
	"/assets/alert-dialog-CO45j0_T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e26-gCzqhwrGQK1m6IGcVpaDDtASfwg\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 3622,
		"path": "../public/assets/alert-dialog-CO45j0_T.js"
	},
	"/assets/alunos-0FUT_9W9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3127-WPOyNuxd4TfGLBJtcU9jeuhhk5g\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 12583,
		"path": "../public/assets/alunos-0FUT_9W9.js"
	},
	"/assets/app-DyDxEmJB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19bd-Mcb6LP3tmTEihp5UyJBwe+O9teU\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 6589,
		"path": "../public/assets/app-DyDxEmJB.js"
	},
	"/assets/aulas-FbcYoX4K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b72-RNlvk+1EQ809y834PzSvQHp5Wic\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 2930,
		"path": "../public/assets/aulas-FbcYoX4K.js"
	},
	"/assets/assiduidade-BwTH2uWG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bfc-V84vn7eT5n5vE2QHI5VphSuCSCg\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 3068,
		"path": "../public/assets/assiduidade-BwTH2uWG.js"
	},
	"/logo.png": {
		"type": "image/png",
		"etag": "\"1605ba-kAsthtUPMChtdN7kI1fbSW2aYbU\"",
		"mtime": "2026-12-29T04:06:04.029Z",
		"size": 1443258,
		"path": "../public/logo.png"
	},
	"/assets/auth-4e4KAh4e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35f4-qfzkUN55rmS9+TSd1Jbz0rNfXy0\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 13812,
		"path": "../public/assets/auth-4e4KAh4e.js"
	},
	"/assets/auth-usuario.functions-DhrtmXh2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"162-SWPPFr1JHW4sf5xCTYcBN2WuidQ\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 354,
		"path": "../public/assets/auth-usuario.functions-DhrtmXh2.js"
	},
	"/assets/booking-BtdB7gFu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1093-OSMlVPkjKWbZHBNcAnSXeuvTA/M\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 4243,
		"path": "../public/assets/booking-BtdB7gFu.js"
	},
	"/assets/auth-middleware-CqoSZ3vd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-nJeR/dMDTD+p68AlOdL7OV7UCgE\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 78,
		"path": "../public/assets/auth-middleware-CqoSZ3vd.js"
	},
	"/assets/bulldog-D9Q-Zrvk.webp": {
		"type": "image/webp",
		"etag": "\"157a8-2WPLNOELYrSx39YRcnl120iLdeI\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 87976,
		"path": "../public/assets/bulldog-D9Q-Zrvk.webp"
	},
	"/assets/check-3HH8djk9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"87-M9vZkbOA1WGTVRTbJ98PbKEZcjs\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 135,
		"path": "../public/assets/check-3HH8djk9.js"
	},
	"/assets/camera-CQZbGCAb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15b-bnbgIGx6PLypwo2VddPCCBwQDyA\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 347,
		"path": "../public/assets/camera-CQZbGCAb.js"
	},
	"/assets/checkin-B4uzfgiw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ab9-/SvgmYFmjqlWKxhPSbRyVnR/vf8\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 2745,
		"path": "../public/assets/checkin-B4uzfgiw.js"
	},
	"/assets/chevron-down-Mx8Rwty6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-JQ0rxiVB4dGoVFCBbnfIfD3TArA\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 139,
		"path": "../public/assets/chevron-down-Mx8Rwty6.js"
	},
	"/assets/chevron-right-ByGdU1Kh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-JdL0irXQ8fx2F2NeJ/qN9D/BG8M\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 141,
		"path": "../public/assets/chevron-right-ByGdU1Kh.js"
	},
	"/assets/clock-BxHuTKNE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b4-jtd44NRxg2hTB23w8avJt14uoXo\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 180,
		"path": "../public/assets/clock-BxHuTKNE.js"
	},
	"/assets/client-oIwVPigi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"32f12-uUoj/AIpt45QfU2xH9c1rWj+ApY\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 208658,
		"path": "../public/assets/client-oIwVPigi.js"
	},
	"/assets/codigo-senha.functions-B-FdLuLn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"226-uqD+JIE9X5RFue9WWu0vE3S2GWo\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 550,
		"path": "../public/assets/codigo-senha.functions-B-FdLuLn.js"
	},
	"/assets/eventos-DbYTU78R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1353-OPqOVIJDBV1TRf2GjMfbjcAbbeo\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 4947,
		"path": "../public/assets/eventos-DbYTU78R.js"
	},
	"/assets/eventos-Dmu5vQcX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2079-xwwBr/kcFPuHoQ2aCYnSNwmOBf4\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 8313,
		"path": "../public/assets/eventos-Dmu5vQcX.js"
	},
	"/assets/eye-Ca96rtL8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b-pJ26QfDhPCjGN/bWDRZn5hYn0Rg\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 267,
		"path": "../public/assets/eye-Ca96rtL8.js"
	},
	"/assets/financeiro-CEQHXZ31.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16c5-Ifnq0Rbzj3N99EYx1OX3RxELOpg\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 5829,
		"path": "../public/assets/financeiro-CEQHXZ31.js"
	},
	"/assets/financeiro-CI5MfOdS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2603-fI0Nw/QH8gZza8ay96ATzxvz0Tc\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 9731,
		"path": "../public/assets/financeiro-CI5MfOdS.js"
	},
	"/assets/horarios-C1i8MS8x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15be9-q5a60qrd3x71PX5JLJtOQEOBY9k\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 89065,
		"path": "../public/assets/horarios-C1i8MS8x.js"
	},
	"/assets/invariant-DEEwAagU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c-eVh/3DMi1s3cxf4N/OJar+ew1jA\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 60,
		"path": "../public/assets/invariant-DEEwAagU.js"
	},
	"/assets/key-round-BKNvec6d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16e-zrZj2JUBDQsUd0LJMvVFPhDmr5Y\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 366,
		"path": "../public/assets/key-round-BKNvec6d.js"
	},
	"/assets/index-BAVSyr5P.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"69e27-LbEcAvxUzA2/Lp5J8QGq/tKigQA\"",
		"mtime": "2026-12-29T04:06:02.409Z",
		"size": 433703,
		"path": "../public/assets/index-BAVSyr5P.js"
	},
	"/assets/layout-grid-jk6u1jE5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165-ehJ3h17fhTm+iCItxCN1TwHv5Vo\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 357,
		"path": "../public/assets/layout-grid-jk6u1jE5.js"
	},
	"/assets/label-DmTT5mHE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a1-i0NUpKEFKWdS6k47/ZtRTxG1XWc\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 1697,
		"path": "../public/assets/label-DmTT5mHE.js"
	},
	"/assets/link-BGKy25Qi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb3-fc+4O/EcP5Zf09fHvD8ttF++Zw0\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 11187,
		"path": "../public/assets/link-BGKy25Qi.js"
	},
	"/assets/loader-circle-54xxh0mO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-ZxBK+53N2TvCfL87oXX8fXFvTzI\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 155,
		"path": "../public/assets/loader-circle-54xxh0mO.js"
	},
	"/assets/message-circle-DcRRCFsI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc-+ae0crTyTujcdjli1NOgelCSnxk\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 252,
		"path": "../public/assets/message-circle-DcRRCFsI.js"
	},
	"/assets/modalidades-Bdz2fi0L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"550-h72FJWa3jvl5muMtRlJLHhc0Ops\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 1360,
		"path": "../public/assets/modalidades-Bdz2fi0L.js"
	},
	"/assets/modalidades-C4Tt7TY0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcd-baBa6ilXm0CP+dzkGdgVWsTJc+4\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 3533,
		"path": "../public/assets/modalidades-C4Tt7TY0.js"
	},
	"/assets/not-found-DIgawKw1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37-RTB6YH5iXRKeXz1Sn6ZQ+vS0lnc\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 55,
		"path": "../public/assets/not-found-DIgawKw1.js"
	},
	"/assets/notificacoes-CV9nJkvq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45f-DRoKk+jlJALLnSwAlob2I87HP28\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 1119,
		"path": "../public/assets/notificacoes-CV9nJkvq.js"
	},
	"/assets/notificacoes-DxToYJlS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"157-doq8Tm3io7+UFYrzo11xHqaMiQQ\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 343,
		"path": "../public/assets/notificacoes-DxToYJlS.js"
	},
	"/assets/ocupacao.functions-CBxepSRj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-qZ+YPY5QWbr56fOxyhg4HHoPjFc\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 246,
		"path": "../public/assets/ocupacao.functions-CBxepSRj.js"
	},
	"/assets/pencil-LPeocZ5t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11f-cPFPA/g2xjaaZNF8nPhe92icvCQ\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 287,
		"path": "../public/assets/pencil-LPeocZ5t.js"
	},
	"/assets/perfil-CnT8vrcR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"304f-nFLH9/ffE42sXx+D8vpiYmwBvCY\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 12367,
		"path": "../public/assets/perfil-CnT8vrcR.js"
	},
	"/assets/performance-3jwpkkr1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a39-H5lCZO/fn+MzMoFfONtY1P75wVw\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 10809,
		"path": "../public/assets/performance-3jwpkkr1.js"
	},
	"/assets/plano-format-BxVzLYaE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"637-JReEARgw7p54n0rMD7nQgXD3/68\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 1591,
		"path": "../public/assets/plano-format-BxVzLYaE.js"
	},
	"/assets/planos-B2mhPNiP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1965-1TOPvkBsDC8Pg17EiN9yLwvsuog\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 6501,
		"path": "../public/assets/planos-B2mhPNiP.js"
	},
	"/assets/planos-B8pHuA3g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d0f-vE7Tliwjwd5CiXSBn36yshpsvZs\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 7439,
		"path": "../public/assets/planos-B8pHuA3g.js"
	},
	"/assets/plus-C5jvAUZb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4-zZ3NNf+/56Dl7KDrA9QnqHFCsf4\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 164,
		"path": "../public/assets/plus-C5jvAUZb.js"
	},
	"/assets/preload-helper-R0Ue5mFf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"88c-pppOBFjM0zjnyNwEGk4sqnqNTVs\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 2188,
		"path": "../public/assets/preload-helper-R0Ue5mFf.js"
	},
	"/assets/privacidade-CeZJk2MP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7e-7B1IhphDElroBh5auKaTrbtclH4\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 3966,
		"path": "../public/assets/privacidade-CeZJk2MP.js"
	},
	"/assets/redirect-DmtLUW0N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184-TRM49T5nvIhX8okm9YKQe/jdlzE\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 388,
		"path": "../public/assets/redirect-DmtLUW0N.js"
	},
	"/assets/reset-password-Dh9EnTHy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"924-caFc/NNES4YJzQus1c0emOAHtVs\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 2340,
		"path": "../public/assets/reset-password-Dh9EnTHy.js"
	},
	"/assets/root-DLTE-HSj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20-vSYConOtSP6ciwr9zKsPixNwWmc\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 32,
		"path": "../public/assets/root-DLTE-HSj.js"
	},
	"/assets/route-BN5uUOv9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5ed-hH8Lx+aUEJipn1ev1CLF36ett8w\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 1517,
		"path": "../public/assets/route-BN5uUOv9.js"
	},
	"/assets/routes-DlRxEnGF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2263-JRnwM0+E7pOpt/shmrnHJudXYsQ\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 8803,
		"path": "../public/assets/routes-DlRxEnGF.js"
	},
	"/assets/select-CAzFXrL0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7cd7-vMYeXhWioinm1uyB9dEOSbs5CKg\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 31959,
		"path": "../public/assets/select-CAzFXrL0.js"
	},
	"/assets/styles-DA2Dp6c7.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"12f62-3ABDtJlZgDuRBY4W3jwCZWG4k30\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 77666,
		"path": "../public/assets/styles-DA2Dp6c7.css"
	},
	"/assets/switch-DDvxp2t7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10c3-tTByphdhY5jx2L6/NQ5kLMqXCeE\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 4291,
		"path": "../public/assets/switch-DDvxp2t7.js"
	},
	"/assets/textarea-iFiz-ARh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"206-OLPm3jn48QjPxSY84f/u/iXYQ+A\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 518,
		"path": "../public/assets/textarea-iFiz-ARh.js"
	},
	"/assets/trash-2-Cvy7xzHd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"153-cplN1SO63OPVnXprEJvB0kRrD/M\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 339,
		"path": "../public/assets/trash-2-Cvy7xzHd.js"
	},
	"/assets/treinos-Vd_NR6pg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcb-VgHJ3HewR3T61r8oKYBl38mECAE\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 3531,
		"path": "../public/assets/treinos-Vd_NR6pg.js"
	},
	"/assets/useMutation-B9k5CL1j.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d0-er3y8wcgGFvfphVYBjxe1Hk+QL4\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 2256,
		"path": "../public/assets/useMutation-B9k5CL1j.js"
	},
	"/assets/useQuery-BQDYV4Fm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"225d-xUxev4d/jw7S5HrG7h174tcMccw\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 8797,
		"path": "../public/assets/useQuery-BQDYV4Fm.js"
	},
	"/assets/useRouter-BwiS45aQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21cd-CFibkUjFSCxDeAWPiLq6qG0UAtg\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 8653,
		"path": "../public/assets/useRouter-BwiS45aQ.js"
	},
	"/assets/useServerFn-DXiNfRPI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"171-cxdrOO/5V8evtCJ1xshgJ+CwuPA\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 369,
		"path": "../public/assets/useServerFn-DXiNfRPI.js"
	},
	"/assets/usuarios-DkLD7GMW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc1-QEbmAxW/h2casOx2cpjnKwWRG3E\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 4033,
		"path": "../public/assets/usuarios-DkLD7GMW.js"
	},
	"/assets/wine-barbell-logo.png.asset-7lMEkzX1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"511-frtM091zlm0atQgKWrPjqwUeBdk\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 1297,
		"path": "../public/assets/wine-barbell-logo.png.asset-7lMEkzX1.js"
	},
	"/assets/wod-S90hw5fn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b19-MtxExyS74ts+d0bdUEMK/ZLada0\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 2841,
		"path": "../public/assets/wod-S90hw5fn.js"
	},
	"/icons/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"570d-4Hn0Qd2BCrsMRe1a3Y3/KMUSqWE\"",
		"mtime": "2026-12-29T04:06:03.988Z",
		"size": 22285,
		"path": "../public/icons/apple-touch-icon.png"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"606c-bCa3d2WO6XcaKvexbZu0U7i5V8w\"",
		"mtime": "2026-12-29T04:06:03.989Z",
		"size": 24684,
		"path": "../public/icons/icon-192.png"
	},
	"/assets/whatsapp-BZ9HV08f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7192-i757Sw1bkMQhCq3dibIj9dUtmGI\"",
		"mtime": "2026-12-29T04:06:02.412Z",
		"size": 29074,
		"path": "../public/assets/whatsapp-BZ9HV08f.js"
	},
	"/icons/icon-maskable-512.png": {
		"type": "image/png",
		"etag": "\"15195-ONoWz0Sy3wOXD68FPwR8uBfb3Jo\"",
		"mtime": "2026-12-29T04:06:03.989Z",
		"size": 86421,
		"path": "../public/icons/icon-maskable-512.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"1fd2a-YlT5vr+IpepPtCsJCZNKp8SVj2I\"",
		"mtime": "2026-12-29T04:06:03.989Z",
		"size": 130346,
		"path": "../public/icons/icon-512.png"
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
