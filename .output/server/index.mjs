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
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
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
		"mtime": "2026-12-29T02:37:07.576Z",
		"size": 4878,
		"path": "../public/favicon.png"
	},
	"/google637b2f92ab331919.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"35-QtcyNqR1ldTiNd+xVH0frAk3TiI\"",
		"mtime": "2026-12-29T02:37:07.576Z",
		"size": 53,
		"path": "../public/google637b2f92ab331919.html"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"28c-U50wGEinVNsMkokjRW9tXS0Sux0\"",
		"mtime": "2026-12-29T02:37:07.577Z",
		"size": 652,
		"path": "../public/manifest.webmanifest"
	},
	"/offline.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"483-EaiWvteDKcIR0m/ouhyvcbGIESk\"",
		"mtime": "2026-12-29T02:37:07.577Z",
		"size": 1155,
		"path": "../public/offline.html"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"60-Tb4mZZdVuQKD1Uiaw1Fq15sAGms\"",
		"mtime": "2026-12-29T02:37:07.577Z",
		"size": 96,
		"path": "../public/robots.txt"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"183-oakQCcAQOPXpUJOcLAVkkoN08BY\"",
		"mtime": "2026-12-29T02:37:07.577Z",
		"size": 387,
		"path": "../public/sitemap.xml"
	},
	"/og.png": {
		"type": "image/png",
		"etag": "\"3d259-uDBdX+ljsEjV8dJwj6kKFLIN3KQ\"",
		"mtime": "2026-12-29T02:37:07.577Z",
		"size": 250457,
		"path": "../public/og.png"
	},
	"/sw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8c1-1/DiNjDN68NMUOt1STnT0HUD+xE\"",
		"mtime": "2026-12-29T02:37:07.577Z",
		"size": 2241,
		"path": "../public/sw.js"
	},
	"/assets/AdminGuard-CbUIuL3c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9-0LWWcNdkOWGYsuNOk8obiHrCiIM\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 505,
		"path": "../public/assets/AdminGuard-CbUIuL3c.js"
	},
	"/assets/AppShell-CoUHChFg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"197dc-LP3/8FXcyP1l9KVvPSCxaq6kRXE\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 104412,
		"path": "../public/assets/AppShell-CoUHChFg.js"
	},
	"/assets/PlanoDetails-DvntU6W9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10a5-0gddN2DbW0Iea8/xsnEomNj42NQ\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 4261,
		"path": "../public/assets/PlanoDetails-DvntU6W9.js"
	},
	"/assets/RecordDialog-OvgzcVey.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e7-drkY20l/ZejiQ4WTXbpVJ9vOh9E\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 4839,
		"path": "../public/assets/RecordDialog-OvgzcVey.js"
	},
	"/assets/SegundaEtapa-BPGfPQBU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1317-91sM8ndB3ncr84Bamf8kynpWfME\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 4887,
		"path": "../public/assets/SegundaEtapa-BPGfPQBU.js"
	},
	"/assets/WhatsAppButton-uIaSMr60.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"466-9YSXg20IGS7qZ3DTq0HNfFfxF4k\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 1126,
		"path": "../public/assets/WhatsAppButton-uIaSMr60.js"
	},
	"/assets/_id-FQMqMvCQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99e-UXoqhcUCPwslRELbESOEdIiq0ko\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 2462,
		"path": "../public/assets/_id-FQMqMvCQ.js"
	},
	"/assets/admin-DHQv3goI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e7f-r3bI2S4VJoqSYikdCDImyu3PuQE\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 7807,
		"path": "../public/assets/admin-DHQv3goI.js"
	},
	"/assets/admin-users.functions-B8ThegB3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43e-qEsYIRkQb3iZRKuRZx0+MLNYHfI\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 1086,
		"path": "../public/assets/admin-users.functions-B8ThegB3.js"
	},
	"/assets/agenda-BzJN0v8t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef3-X+guoOKWVulRQPCzIKss27QQDC0\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 3827,
		"path": "../public/assets/agenda-BzJN0v8t.js"
	},
	"/assets/alert-dialog-Bcvtev79.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e26-O2Pyt+44dzFBM2aMuPyUZfqnsS8\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 3622,
		"path": "../public/assets/alert-dialog-Bcvtev79.js"
	},
	"/assets/agenda-DsgmCmf0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33ff-TBJfIkbeXlDdgQk+AG2bBSgecc8\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 13311,
		"path": "../public/assets/agenda-DsgmCmf0.js"
	},
	"/assets/alunos-CYjV4kWf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3127-oqRFrSgW6Fsik6lD3luP7CvSJbU\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 12583,
		"path": "../public/assets/alunos-CYjV4kWf.js"
	},
	"/assets/assiduidade-B0gVZdcz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bfc-H2kMoYiwSfQ5Tarh7U1erMHr+aE\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 3068,
		"path": "../public/assets/assiduidade-B0gVZdcz.js"
	},
	"/assets/aulas-DYahkZq2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b72-J509yOvQgmvjPF9D3VZQyvGuqcI\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 2930,
		"path": "../public/assets/aulas-DYahkZq2.js"
	},
	"/assets/app-CoHN1q0Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19bd-dNy7QH403rcIkyKYMnmUCCnKrg4\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 6589,
		"path": "../public/assets/app-CoHN1q0Y.js"
	},
	"/logo.png": {
		"type": "image/png",
		"etag": "\"1605ba-kAsthtUPMChtdN7kI1fbSW2aYbU\"",
		"mtime": "2026-12-29T02:37:07.576Z",
		"size": 1443258,
		"path": "../public/logo.png"
	},
	"/assets/auth-middleware-C7VmCZBk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-RNT0/friJ8q73bU9lVeVbgz8GI8\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 78,
		"path": "../public/assets/auth-middleware-C7VmCZBk.js"
	},
	"/assets/auth-usuario.functions-CGw6-HxW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"162-Qhaaz5/dBhy3v0HvBCDUgkJzAWk\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 354,
		"path": "../public/assets/auth-usuario.functions-CGw6-HxW.js"
	},
	"/assets/booking-DbXWoTUJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1093-kJlIplsBdMloRZIAtyRq3fmG700\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 4243,
		"path": "../public/assets/booking-DbXWoTUJ.js"
	},
	"/assets/camera-CQZbGCAb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15b-bnbgIGx6PLypwo2VddPCCBwQDyA\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 347,
		"path": "../public/assets/camera-CQZbGCAb.js"
	},
	"/assets/bulldog-D9Q-Zrvk.webp": {
		"type": "image/webp",
		"etag": "\"157a8-2WPLNOELYrSx39YRcnl120iLdeI\"",
		"mtime": "2026-12-29T02:37:05.799Z",
		"size": 87976,
		"path": "../public/assets/bulldog-D9Q-Zrvk.webp"
	},
	"/assets/check-3HH8djk9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"87-M9vZkbOA1WGTVRTbJ98PbKEZcjs\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 135,
		"path": "../public/assets/check-3HH8djk9.js"
	},
	"/assets/auth-DS3f5WD8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35f5-TBCOXR83eEKW7NgbB4FC/Zq4DBY\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 13813,
		"path": "../public/assets/auth-DS3f5WD8.js"
	},
	"/assets/checkin-CDwoQVza.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ab9-DcQOOa5cbqiJFGY0lirQhygzgfw\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 2745,
		"path": "../public/assets/checkin-CDwoQVza.js"
	},
	"/assets/chevron-down-Mx8Rwty6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-JQ0rxiVB4dGoVFCBbnfIfD3TArA\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 139,
		"path": "../public/assets/chevron-down-Mx8Rwty6.js"
	},
	"/assets/clock-BxHuTKNE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b4-jtd44NRxg2hTB23w8avJt14uoXo\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 180,
		"path": "../public/assets/clock-BxHuTKNE.js"
	},
	"/assets/codigo-senha.functions-uBmgy8fx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"226-sI1/sNTw4SVaO+DmDi6zxa3r5wI\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 550,
		"path": "../public/assets/codigo-senha.functions-uBmgy8fx.js"
	},
	"/assets/chevron-right-ByGdU1Kh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-JdL0irXQ8fx2F2NeJ/qN9D/BG8M\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 141,
		"path": "../public/assets/chevron-right-ByGdU1Kh.js"
	},
	"/assets/eventos-DRqKFjP1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1353-qOCo1RaKRP14CcQQ8dqOnv3+M10\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 4947,
		"path": "../public/assets/eventos-DRqKFjP1.js"
	},
	"/assets/eventos-d52MX8I0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2079-Qfk34AggJfDktN6L52VDIhuv6DA\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 8313,
		"path": "../public/assets/eventos-d52MX8I0.js"
	},
	"/assets/eye-Ca96rtL8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b-pJ26QfDhPCjGN/bWDRZn5hYn0Rg\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 267,
		"path": "../public/assets/eye-Ca96rtL8.js"
	},
	"/assets/financeiro-CgHvbrjy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2603-XEH6P9C8X4FEZH96aVTR5c4KAzE\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 9731,
		"path": "../public/assets/financeiro-CgHvbrjy.js"
	},
	"/assets/financeiro-sbgJhJzB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16c5-XJHTepF1EP/oQeRG7Zp0z8T0FAU\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 5829,
		"path": "../public/assets/financeiro-sbgJhJzB.js"
	},
	"/assets/client-tC7p6c8o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"336f9-rVd7OlFU3doKxB/f/K1P6dmpJrM\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 210681,
		"path": "../public/assets/client-tC7p6c8o.js"
	},
	"/assets/horarios-CVTx72Wi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15be9-mU/Gsvc2HDeQ2D42JSFmooKcCok\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 89065,
		"path": "../public/assets/horarios-CVTx72Wi.js"
	},
	"/assets/invariant-DEEwAagU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c-eVh/3DMi1s3cxf4N/OJar+ew1jA\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 60,
		"path": "../public/assets/invariant-DEEwAagU.js"
	},
	"/assets/key-round-BKNvec6d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16e-zrZj2JUBDQsUd0LJMvVFPhDmr5Y\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 366,
		"path": "../public/assets/key-round-BKNvec6d.js"
	},
	"/assets/label-CKOs240v.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a1-RMKWq3slccnlkPPygzq1RUp3gOg\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 1697,
		"path": "../public/assets/label-CKOs240v.js"
	},
	"/assets/layout-grid-jk6u1jE5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165-ehJ3h17fhTm+iCItxCN1TwHv5Vo\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 357,
		"path": "../public/assets/layout-grid-jk6u1jE5.js"
	},
	"/assets/index-CerBe_Wi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"69e2b-pThkHUY0b1hvKmHg93ClW99QVQQ\"",
		"mtime": "2026-12-29T02:37:05.794Z",
		"size": 433707,
		"path": "../public/assets/index-CerBe_Wi.js"
	},
	"/assets/link-BGKy25Qi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb3-fc+4O/EcP5Zf09fHvD8ttF++Zw0\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 11187,
		"path": "../public/assets/link-BGKy25Qi.js"
	},
	"/assets/loader-circle-54xxh0mO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-ZxBK+53N2TvCfL87oXX8fXFvTzI\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 155,
		"path": "../public/assets/loader-circle-54xxh0mO.js"
	},
	"/assets/message-circle-DcRRCFsI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc-+ae0crTyTujcdjli1NOgelCSnxk\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 252,
		"path": "../public/assets/message-circle-DcRRCFsI.js"
	},
	"/assets/modalidades-1Nb5UXer.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"550-sm8/UNYkZic0wLGW1D7wCn9mM7c\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 1360,
		"path": "../public/assets/modalidades-1Nb5UXer.js"
	},
	"/assets/not-found-DIgawKw1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37-RTB6YH5iXRKeXz1Sn6ZQ+vS0lnc\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 55,
		"path": "../public/assets/not-found-DIgawKw1.js"
	},
	"/assets/modalidades-DR_QX9hK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcd-FRwFjVLTL6VljeHgmL23AbIKfsw\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 3533,
		"path": "../public/assets/modalidades-DR_QX9hK.js"
	},
	"/assets/notificacoes-CEUWuWU7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"157-z84tA70umOTUjkl1Fhp4KShvZn0\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 343,
		"path": "../public/assets/notificacoes-CEUWuWU7.js"
	},
	"/assets/notificacoes-DLTOlkov.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45f-wd/lU33YG4RZni6Q4UDnpUUlSbc\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 1119,
		"path": "../public/assets/notificacoes-DLTOlkov.js"
	},
	"/assets/ocupacao.functions-DVTmugQX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-t3UxG1rzuI9Np+Gmm9l0Y16ltWo\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 246,
		"path": "../public/assets/ocupacao.functions-DVTmugQX.js"
	},
	"/assets/pencil-LPeocZ5t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11f-cPFPA/g2xjaaZNF8nPhe92icvCQ\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 287,
		"path": "../public/assets/pencil-LPeocZ5t.js"
	},
	"/assets/performance-DjFUvlYw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a39-vI0af4T6QnNy/38u28EigcDGZjA\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 10809,
		"path": "../public/assets/performance-DjFUvlYw.js"
	},
	"/assets/plano-format-BxVzLYaE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"637-JReEARgw7p54n0rMD7nQgXD3/68\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 1591,
		"path": "../public/assets/plano-format-BxVzLYaE.js"
	},
	"/assets/perfil-CehMIWJC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"304f-CHiWXwQwB9ZblzBvnDjHzSMthN4\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 12367,
		"path": "../public/assets/perfil-CehMIWJC.js"
	},
	"/assets/planos-BGu54KKI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1965-qPvvPXY4rFeDzlVGGv5THGquq+U\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 6501,
		"path": "../public/assets/planos-BGu54KKI.js"
	},
	"/assets/planos-CCbA8sCq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d0f-jyyqLPLiocKhXjP8fPcYq8xTZ4k\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 7439,
		"path": "../public/assets/planos-CCbA8sCq.js"
	},
	"/assets/plus-C5jvAUZb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4-zZ3NNf+/56Dl7KDrA9QnqHFCsf4\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 164,
		"path": "../public/assets/plus-C5jvAUZb.js"
	},
	"/assets/preload-helper-R0Ue5mFf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"88c-pppOBFjM0zjnyNwEGk4sqnqNTVs\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 2188,
		"path": "../public/assets/preload-helper-R0Ue5mFf.js"
	},
	"/assets/privacidade-CkY9TRh7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7f-XQO0dhQj5/dXAiXXxzXDGQVmBig\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 3967,
		"path": "../public/assets/privacidade-CkY9TRh7.js"
	},
	"/assets/redirect-DmtLUW0N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184-TRM49T5nvIhX8okm9YKQe/jdlzE\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 388,
		"path": "../public/assets/redirect-DmtLUW0N.js"
	},
	"/assets/reset-password-Cf_kyFUS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"924-GOYDCvqscMPjiu8VFREP5n4BbIU\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 2340,
		"path": "../public/assets/reset-password-Cf_kyFUS.js"
	},
	"/assets/root-DLTE-HSj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20-vSYConOtSP6ciwr9zKsPixNwWmc\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 32,
		"path": "../public/assets/root-DLTE-HSj.js"
	},
	"/assets/route-2zibQtfE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5ed-RfNbyl6jTqEjQ0ep+BdNWVfrUyM\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 1517,
		"path": "../public/assets/route-2zibQtfE.js"
	},
	"/assets/routes-BqMqr3Fg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2264-ydjQjJHz5bR041GUmjuk+l1Q0RE\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 8804,
		"path": "../public/assets/routes-BqMqr3Fg.js"
	},
	"/assets/select-DID8ovuC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7cd7-Ydks/O32DXDgq2NfSYzsKOgoY/s\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 31959,
		"path": "../public/assets/select-DID8ovuC.js"
	},
	"/assets/styles-DA2Dp6c7.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"12f62-3ABDtJlZgDuRBY4W3jwCZWG4k30\"",
		"mtime": "2026-12-29T02:37:05.799Z",
		"size": 77666,
		"path": "../public/assets/styles-DA2Dp6c7.css"
	},
	"/assets/switch-N4UXPCy4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10c3-E4qkgClS5esKmn+VJNhi8CDaqMs\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 4291,
		"path": "../public/assets/switch-N4UXPCy4.js"
	},
	"/assets/textarea-CGe61Cen.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"206-DbWHpw6rQkIcePvPQVL2dOAHkz0\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 518,
		"path": "../public/assets/textarea-CGe61Cen.js"
	},
	"/assets/treinos-d79LBhW4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcb-Q9cdxg5gV4SU9bd5sOTURjjDWPg\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 3531,
		"path": "../public/assets/treinos-d79LBhW4.js"
	},
	"/assets/useMutation-C4idjEhk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d0-jc2RGv2HSRH8NRzzXJKGkqmyuqw\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 2256,
		"path": "../public/assets/useMutation-C4idjEhk.js"
	},
	"/assets/trash-2-Cvy7xzHd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"153-cplN1SO63OPVnXprEJvB0kRrD/M\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 339,
		"path": "../public/assets/trash-2-Cvy7xzHd.js"
	},
	"/assets/useQuery--O529fBJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"225d-Epp2U+BXMKNDTcifq7uKhQGMjjs\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 8797,
		"path": "../public/assets/useQuery--O529fBJ.js"
	},
	"/assets/useRouter-BwiS45aQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21cd-CFibkUjFSCxDeAWPiLq6qG0UAtg\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 8653,
		"path": "../public/assets/useRouter-BwiS45aQ.js"
	},
	"/assets/useServerFn-DXiNfRPI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"171-cxdrOO/5V8evtCJ1xshgJ+CwuPA\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 369,
		"path": "../public/assets/useServerFn-DXiNfRPI.js"
	},
	"/assets/whatsapp-DBT3Ri3E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7192-/KSkUIPp5LZPOg6QCh2tWvO+8sM\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 29074,
		"path": "../public/assets/whatsapp-DBT3Ri3E.js"
	},
	"/assets/usuarios-CfDFwLKF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc1-H+1wuP0C7TPZ+51PbC5CzGYA0O4\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 4033,
		"path": "../public/assets/usuarios-CfDFwLKF.js"
	},
	"/assets/wod-CGQIgrIU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b19-7a7f3I4hAU4DupqQH/iI1e21aS8\"",
		"mtime": "2026-12-29T02:37:05.799Z",
		"size": 2841,
		"path": "../public/assets/wod-CGQIgrIU.js"
	},
	"/assets/wine-barbell-logo.png.asset-7lMEkzX1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"511-frtM091zlm0atQgKWrPjqwUeBdk\"",
		"mtime": "2026-12-29T02:37:05.798Z",
		"size": 1297,
		"path": "../public/assets/wine-barbell-logo.png.asset-7lMEkzX1.js"
	},
	"/icons/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"570d-4Hn0Qd2BCrsMRe1a3Y3/KMUSqWE\"",
		"mtime": "2026-12-29T02:37:07.575Z",
		"size": 22285,
		"path": "../public/icons/apple-touch-icon.png"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"606c-bCa3d2WO6XcaKvexbZu0U7i5V8w\"",
		"mtime": "2026-12-29T02:37:07.575Z",
		"size": 24684,
		"path": "../public/icons/icon-192.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"1fd2a-YlT5vr+IpepPtCsJCZNKp8SVj2I\"",
		"mtime": "2026-12-29T02:37:07.575Z",
		"size": 130346,
		"path": "../public/icons/icon-512.png"
	},
	"/icons/icon-maskable-512.png": {
		"type": "image/png",
		"etag": "\"15195-ONoWz0Sy3wOXD68FPwR8uBfb3Jo\"",
		"mtime": "2026-12-29T02:37:07.575Z",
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
