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
		"mtime": "2026-12-29T04:32:08.205Z",
		"size": 4878,
		"path": "../public/favicon.png"
	},
	"/google637b2f92ab331919.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"35-QtcyNqR1ldTiNd+xVH0frAk3TiI\"",
		"mtime": "2026-12-29T04:32:08.205Z",
		"size": 53,
		"path": "../public/google637b2f92ab331919.html"
	},
	"/logo.png": {
		"type": "image/png",
		"etag": "\"14a1c-5Rv/gdI41bvfuogaUXFRY9tAKe8\"",
		"mtime": "2026-12-29T04:32:08.205Z",
		"size": 84508,
		"path": "../public/logo.png"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"28c-U50wGEinVNsMkokjRW9tXS0Sux0\"",
		"mtime": "2026-12-29T04:32:08.205Z",
		"size": 652,
		"path": "../public/manifest.webmanifest"
	},
	"/offline.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"483-EaiWvteDKcIR0m/ouhyvcbGIESk\"",
		"mtime": "2026-12-29T04:32:08.205Z",
		"size": 1155,
		"path": "../public/offline.html"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"60-Tb4mZZdVuQKD1Uiaw1Fq15sAGms\"",
		"mtime": "2026-12-29T04:32:08.206Z",
		"size": 96,
		"path": "../public/robots.txt"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"183-oakQCcAQOPXpUJOcLAVkkoN08BY\"",
		"mtime": "2026-12-29T04:32:08.206Z",
		"size": 387,
		"path": "../public/sitemap.xml"
	},
	"/sw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8c1-1/DiNjDN68NMUOt1STnT0HUD+xE\"",
		"mtime": "2026-12-29T04:32:08.206Z",
		"size": 2241,
		"path": "../public/sw.js"
	},
	"/og.png": {
		"type": "image/png",
		"etag": "\"3d259-uDBdX+ljsEjV8dJwj6kKFLIN3KQ\"",
		"mtime": "2026-12-29T04:32:08.206Z",
		"size": 250457,
		"path": "../public/og.png"
	},
	"/assets/AdminGuard-huQ8Z4M5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9-JgfvwRcXtyWvkZTIlWvRBOZl7hk\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 505,
		"path": "../public/assets/AdminGuard-huQ8Z4M5.js"
	},
	"/assets/NumeroRola-BK8fvTYE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f9-+foOxFHF1asBcGTZZTHhwCfovb4\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 761,
		"path": "../public/assets/NumeroRola-BK8fvTYE.js"
	},
	"/assets/AppShell-BroU52Pn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1986d-YAPXn7sEZE+QHo3UQYogHfN8ioY\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 104557,
		"path": "../public/assets/AppShell-BroU52Pn.js"
	},
	"/assets/PlanoDetails-DH8FXFuY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10a5-s6q8BeVEvJIccHqPfO1t9rifcR8\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 4261,
		"path": "../public/assets/PlanoDetails-DH8FXFuY.js"
	},
	"/assets/RecordDialog-C63X4VdQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e7-f92aH4e9KQrJYmcTSaLyOcBqnE0\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 4839,
		"path": "../public/assets/RecordDialog-C63X4VdQ.js"
	},
	"/assets/SegundaEtapa-CAuvU958.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1317-ab/grxSsPHXtEoD4GRcpHzdi2Sc\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 4887,
		"path": "../public/assets/SegundaEtapa-CAuvU958.js"
	},
	"/assets/WhatsAppButton-CcbkZhSL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"466-tQ0Qo1R9rYt3LpUrvF1xnOCg6OQ\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 1126,
		"path": "../public/assets/WhatsAppButton-CcbkZhSL.js"
	},
	"/assets/_id-LqVg1-IU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99e-6zfARmVCkEd/DeK0WN/nNMQ//AA\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 2462,
		"path": "../public/assets/_id-LqVg1-IU.js"
	},
	"/assets/admin-BMO6GbWS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bc7-iOxyTaQ8bn6ZnYjqqlE0sF+cjsE\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 7111,
		"path": "../public/assets/admin-BMO6GbWS.js"
	},
	"/assets/admin-users.functions-D8hMjhF5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43e-wwUV6+IhHnTkH9FIGXvWFEejHaA\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 1086,
		"path": "../public/assets/admin-users.functions-D8hMjhF5.js"
	},
	"/assets/agenda-Bu8fulzi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d0-rgjrCpkChAKko7qtfoSy05sSij0\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 14032,
		"path": "../public/assets/agenda-Bu8fulzi.js"
	},
	"/assets/agenda-DFkATQSc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef9-8ENFzt3lQHDCsdtNaZMODKe5Urk\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 3833,
		"path": "../public/assets/agenda-DFkATQSc.js"
	},
	"/assets/alert-dialog-B0l_BnMZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e26-IGk5ITg5okNrweLSr1roEujLMsI\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 3622,
		"path": "../public/assets/alert-dialog-B0l_BnMZ.js"
	},
	"/assets/alunos-DKouOXh6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3126-YMWAfH2eg7rdrIoCWJGxOd42daM\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 12582,
		"path": "../public/assets/alunos-DKouOXh6.js"
	},
	"/assets/app-DQ8gFm79.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a04-etqwnwktgXHvFEpqobBbctEPXaA\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 6660,
		"path": "../public/assets/app-DQ8gFm79.js"
	},
	"/assets/assiduidade-CJ1o1kfu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a20-OaBVxBNSgbmjIyA509ItLlDrGmI\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 2592,
		"path": "../public/assets/assiduidade-CJ1o1kfu.js"
	},
	"/assets/auth-CJRiOMFA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35f4-NnIaemZa/NINe1giXGB/+3E6QXg\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 13812,
		"path": "../public/assets/auth-CJRiOMFA.js"
	},
	"/assets/auth-middleware-BFrMrOjS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-ky8ZKHxlNLdEJWitEzY48hCO24c\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 78,
		"path": "../public/assets/auth-middleware-BFrMrOjS.js"
	},
	"/assets/auth-usuario.functions-BEwHZu_u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"162-o01nuFshBlPwxmvIJF9OjBF7Lt0\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 354,
		"path": "../public/assets/auth-usuario.functions-BEwHZu_u.js"
	},
	"/assets/booking-dYk8Fsw_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1093-4qXBHpNBRYWX3hQtOnq24hgOUBM\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 4243,
		"path": "../public/assets/booking-dYk8Fsw_.js"
	},
	"/assets/bulldog-D9Q-Zrvk.webp": {
		"type": "image/webp",
		"etag": "\"157a8-2WPLNOELYrSx39YRcnl120iLdeI\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 87976,
		"path": "../public/assets/bulldog-D9Q-Zrvk.webp"
	},
	"/assets/aulas-XUiIktlc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b72-fnNmA/TNsPp1aAFq4WCx+9OKuRM\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 2930,
		"path": "../public/assets/aulas-XUiIktlc.js"
	},
	"/assets/camera-CQZbGCAb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15b-bnbgIGx6PLypwo2VddPCCBwQDyA\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 347,
		"path": "../public/assets/camera-CQZbGCAb.js"
	},
	"/assets/check-3HH8djk9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"87-M9vZkbOA1WGTVRTbJ98PbKEZcjs\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 135,
		"path": "../public/assets/check-3HH8djk9.js"
	},
	"/assets/checkin-bVVO2fCj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ab9-suRQ9aUU1rR80+jnloIWEELalT4\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 2745,
		"path": "../public/assets/checkin-bVVO2fCj.js"
	},
	"/assets/chevron-down-Mx8Rwty6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-JQ0rxiVB4dGoVFCBbnfIfD3TArA\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 139,
		"path": "../public/assets/chevron-down-Mx8Rwty6.js"
	},
	"/assets/chevron-right-ByGdU1Kh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-JdL0irXQ8fx2F2NeJ/qN9D/BG8M\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 141,
		"path": "../public/assets/chevron-right-ByGdU1Kh.js"
	},
	"/assets/client-oIwVPigi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"32f12-uUoj/AIpt45QfU2xH9c1rWj+ApY\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 208658,
		"path": "../public/assets/client-oIwVPigi.js"
	},
	"/assets/clock-BxHuTKNE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b4-jtd44NRxg2hTB23w8avJt14uoXo\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 180,
		"path": "../public/assets/clock-BxHuTKNE.js"
	},
	"/assets/codigo-senha.functions-C_WMJIm9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"226-77uiY0d/wJwhxnf5Ek8Kht+HN0A\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 550,
		"path": "../public/assets/codigo-senha.functions-C_WMJIm9.js"
	},
	"/assets/eventos-C8r392d1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1353-Q0noh0/hd8zIHACtfV2FFWIY0PU\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 4947,
		"path": "../public/assets/eventos-C8r392d1.js"
	},
	"/assets/eventos-CARhSOJm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2079-7WkHjxdpQj0+a4WjtIoPH6zgUD8\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 8313,
		"path": "../public/assets/eventos-CARhSOJm.js"
	},
	"/assets/eye-Ca96rtL8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b-pJ26QfDhPCjGN/bWDRZn5hYn0Rg\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 267,
		"path": "../public/assets/eye-Ca96rtL8.js"
	},
	"/assets/financeiro-BZXa-hqR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25f9-q9pAYs/qKY6YtjQtSwR5rGsEgP4\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 9721,
		"path": "../public/assets/financeiro-BZXa-hqR.js"
	},
	"/assets/financeiro-CW_8VfK1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16c5-81NVMW+rwyZsAFjGpZDyDFS6Kis\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 5829,
		"path": "../public/assets/financeiro-CW_8VfK1.js"
	},
	"/assets/horarios-D52u3Hdg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15be9-0peZAylcnOmyqW+yG1fCpDbC3Hk\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 89065,
		"path": "../public/assets/horarios-D52u3Hdg.js"
	},
	"/assets/invariant-DEEwAagU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c-eVh/3DMi1s3cxf4N/OJar+ew1jA\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 60,
		"path": "../public/assets/invariant-DEEwAagU.js"
	},
	"/assets/key-round-BKNvec6d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16e-zrZj2JUBDQsUd0LJMvVFPhDmr5Y\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 366,
		"path": "../public/assets/key-round-BKNvec6d.js"
	},
	"/assets/label-Dgb6naT6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a1-VGsIsGUpAxim9LnvbzQwalrxC3Y\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 1697,
		"path": "../public/assets/label-Dgb6naT6.js"
	},
	"/assets/layout-grid-jk6u1jE5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165-ehJ3h17fhTm+iCItxCN1TwHv5Vo\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 357,
		"path": "../public/assets/layout-grid-jk6u1jE5.js"
	},
	"/assets/index-Hc_cUBwu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"69ea6-WCCM/7PZYZ2GEfiirPk73zU5j2M\"",
		"mtime": "2026-12-29T04:32:06.408Z",
		"size": 433830,
		"path": "../public/assets/index-Hc_cUBwu.js"
	},
	"/assets/link-BGKy25Qi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb3-fc+4O/EcP5Zf09fHvD8ttF++Zw0\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 11187,
		"path": "../public/assets/link-BGKy25Qi.js"
	},
	"/assets/loader-circle-54xxh0mO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-ZxBK+53N2TvCfL87oXX8fXFvTzI\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 155,
		"path": "../public/assets/loader-circle-54xxh0mO.js"
	},
	"/assets/message-circle-DcRRCFsI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc-+ae0crTyTujcdjli1NOgelCSnxk\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 252,
		"path": "../public/assets/message-circle-DcRRCFsI.js"
	},
	"/assets/modalidades-4Wh3skYl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcd-Pcgbbe1EunZg4O5+Sh/3+/zeRXM\"",
		"mtime": "2026-12-29T04:32:06.415Z",
		"size": 3533,
		"path": "../public/assets/modalidades-4Wh3skYl.js"
	},
	"/assets/modalidades-BN6ONG_F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"550-j9//9QTSTK7hFnLDm5cze5lXjBs\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 1360,
		"path": "../public/assets/modalidades-BN6ONG_F.js"
	},
	"/assets/not-found-DIgawKw1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37-RTB6YH5iXRKeXz1Sn6ZQ+vS0lnc\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 55,
		"path": "../public/assets/not-found-DIgawKw1.js"
	},
	"/assets/notificacoes-BXnHrfdb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"157-2I+lDL6329PyVsehS7EaEzn67Jo\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 343,
		"path": "../public/assets/notificacoes-BXnHrfdb.js"
	},
	"/assets/notificacoes-g99fWIvJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45f-TQUULIp5pku1pZzq9UBWoKQbbwM\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 1119,
		"path": "../public/assets/notificacoes-g99fWIvJ.js"
	},
	"/assets/ocupacao.functions-DOMUUq02.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-jxhCLPU1ahRdS/kPuR9LVfumJXo\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 246,
		"path": "../public/assets/ocupacao.functions-DOMUUq02.js"
	},
	"/assets/pencil-LPeocZ5t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11f-cPFPA/g2xjaaZNF8nPhe92icvCQ\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 287,
		"path": "../public/assets/pencil-LPeocZ5t.js"
	},
	"/assets/perfil-BphoTN3s.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"304f-wa4MwPS+wglgv44UZCaRNqJLiHQ\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 12367,
		"path": "../public/assets/perfil-BphoTN3s.js"
	},
	"/assets/performance-BQJiKiY-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a92-Dj15UPixslQtfXGo8WaFCPScF7o\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 10898,
		"path": "../public/assets/performance-BQJiKiY-.js"
	},
	"/assets/plano-format-BxVzLYaE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"637-JReEARgw7p54n0rMD7nQgXD3/68\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 1591,
		"path": "../public/assets/plano-format-BxVzLYaE.js"
	},
	"/assets/planos-CR7wj9M3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1965-BThYkuiNRbdGSB2+8MX/LCinvLQ\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 6501,
		"path": "../public/assets/planos-CR7wj9M3.js"
	},
	"/assets/planos-SQkLiEDF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d0f-EVQWVcApgaWGQ0eFaaY0RcujyWQ\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 7439,
		"path": "../public/assets/planos-SQkLiEDF.js"
	},
	"/assets/plus-C5jvAUZb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4-zZ3NNf+/56Dl7KDrA9QnqHFCsf4\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 164,
		"path": "../public/assets/plus-C5jvAUZb.js"
	},
	"/assets/preload-helper-R0Ue5mFf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"88c-pppOBFjM0zjnyNwEGk4sqnqNTVs\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 2188,
		"path": "../public/assets/preload-helper-R0Ue5mFf.js"
	},
	"/assets/privacidade-h0-_IHtQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7e-tUNHtsumHnYPST5jMnIo+hZOrWI\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 3966,
		"path": "../public/assets/privacidade-h0-_IHtQ.js"
	},
	"/assets/redirect-DmtLUW0N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184-TRM49T5nvIhX8okm9YKQe/jdlzE\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 388,
		"path": "../public/assets/redirect-DmtLUW0N.js"
	},
	"/assets/reset-password-BeTzZM9d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"924-LeOaUeMs9Ef/XA1j4tWvOf8VMeA\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 2340,
		"path": "../public/assets/reset-password-BeTzZM9d.js"
	},
	"/assets/root-DLTE-HSj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20-vSYConOtSP6ciwr9zKsPixNwWmc\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 32,
		"path": "../public/assets/root-DLTE-HSj.js"
	},
	"/assets/route-Bi9DZBhr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5ed-DZSqnHVv6OzrlvIj/puwKTw79CY\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 1517,
		"path": "../public/assets/route-Bi9DZBhr.js"
	},
	"/assets/select-CCc0ROWO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7cd7-TM+O4xv7NNPu/hSuZD2v/hztTUc\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 31959,
		"path": "../public/assets/select-CCc0ROWO.js"
	},
	"/assets/routes-P-ZgqdP8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23ce-oyuQqCo+oSauWzPngEVjEk02Uhc\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 9166,
		"path": "../public/assets/routes-P-ZgqdP8.js"
	},
	"/assets/styles-DI_oz1PW.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"13ac3-hJ9uXrphA1vw7b+AzKlTF90GZhQ\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 80579,
		"path": "../public/assets/styles-DI_oz1PW.css"
	},
	"/assets/textarea-BfIyR7_v.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"206-Wshne+QG2YWAryb9LTqAwIynuY8\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 518,
		"path": "../public/assets/textarea-BfIyR7_v.js"
	},
	"/assets/trash-2-Cvy7xzHd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"153-cplN1SO63OPVnXprEJvB0kRrD/M\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 339,
		"path": "../public/assets/trash-2-Cvy7xzHd.js"
	},
	"/assets/treinos-DVtnB76R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcb-GGuibRzjWXbKPp/vMulmvzY2Hqk\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 3531,
		"path": "../public/assets/treinos-DVtnB76R.js"
	},
	"/assets/useMutation-BuBWLfuq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d0-sr+C27VVZtvB01+WdxbYTX/zerI\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 2256,
		"path": "../public/assets/useMutation-BuBWLfuq.js"
	},
	"/assets/useQuery-P-WY0bPX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"225d-WjBz8659KEnfjq8lSHS4IvqMPkY\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 8797,
		"path": "../public/assets/useQuery-P-WY0bPX.js"
	},
	"/assets/useRouter-BwiS45aQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21cd-CFibkUjFSCxDeAWPiLq6qG0UAtg\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 8653,
		"path": "../public/assets/useRouter-BwiS45aQ.js"
	},
	"/assets/useServerFn-DXiNfRPI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"171-cxdrOO/5V8evtCJ1xshgJ+CwuPA\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 369,
		"path": "../public/assets/useServerFn-DXiNfRPI.js"
	},
	"/assets/usuarios-16hViRBG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc1-eRE0dDrPH3vdbtcABcFp9rglIcI\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 4033,
		"path": "../public/assets/usuarios-16hViRBG.js"
	},
	"/assets/whatsapp-DbKxiuuU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7192-m798nsI+JdwdA93RIOTwdze+aiM\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 29074,
		"path": "../public/assets/whatsapp-DbKxiuuU.js"
	},
	"/assets/wine-barbell-logo.png.asset-7lMEkzX1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"511-frtM091zlm0atQgKWrPjqwUeBdk\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 1297,
		"path": "../public/assets/wine-barbell-logo.png.asset-7lMEkzX1.js"
	},
	"/assets/wod-BzIxm-tb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b19-l/jIxDkiHeQRUIy9DQH5UKNBPbk\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 2841,
		"path": "../public/assets/wod-BzIxm-tb.js"
	},
	"/icons/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"570d-4Hn0Qd2BCrsMRe1a3Y3/KMUSqWE\"",
		"mtime": "2026-12-29T04:32:08.204Z",
		"size": 22285,
		"path": "../public/icons/apple-touch-icon.png"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"606c-bCa3d2WO6XcaKvexbZu0U7i5V8w\"",
		"mtime": "2026-12-29T04:32:08.204Z",
		"size": 24684,
		"path": "../public/icons/icon-192.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"1fd2a-YlT5vr+IpepPtCsJCZNKp8SVj2I\"",
		"mtime": "2026-12-29T04:32:08.204Z",
		"size": 130346,
		"path": "../public/icons/icon-512.png"
	},
	"/icons/icon-maskable-512.png": {
		"type": "image/png",
		"etag": "\"15195-ONoWz0Sy3wOXD68FPwR8uBfb3Jo\"",
		"mtime": "2026-12-29T04:32:08.204Z",
		"size": 86421,
		"path": "../public/icons/icon-maskable-512.png"
	},
	"/assets/switch-GDxMdBv8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10c3-XuZt6+prX75W1SERUw9LWPM/fNY\"",
		"mtime": "2026-12-29T04:32:06.416Z",
		"size": 4291,
		"path": "../public/assets/switch-GDxMdBv8.js"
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
