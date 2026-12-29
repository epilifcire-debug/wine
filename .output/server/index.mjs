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
	"/google637b2f92ab331919.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"35-QtcyNqR1ldTiNd+xVH0frAk3TiI\"",
		"mtime": "2026-12-29T04:24:22.196Z",
		"size": 53,
		"path": "../public/google637b2f92ab331919.html"
	},
	"/logo.png": {
		"type": "image/png",
		"etag": "\"14a1c-5Rv/gdI41bvfuogaUXFRY9tAKe8\"",
		"mtime": "2026-12-29T04:24:22.196Z",
		"size": 84508,
		"path": "../public/logo.png"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"28c-U50wGEinVNsMkokjRW9tXS0Sux0\"",
		"mtime": "2026-12-29T04:24:22.196Z",
		"size": 652,
		"path": "../public/manifest.webmanifest"
	},
	"/offline.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"483-EaiWvteDKcIR0m/ouhyvcbGIESk\"",
		"mtime": "2026-12-29T04:24:22.196Z",
		"size": 1155,
		"path": "../public/offline.html"
	},
	"/og.png": {
		"type": "image/png",
		"etag": "\"3d259-uDBdX+ljsEjV8dJwj6kKFLIN3KQ\"",
		"mtime": "2026-12-29T04:24:22.196Z",
		"size": 250457,
		"path": "../public/og.png"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"60-Tb4mZZdVuQKD1Uiaw1Fq15sAGms\"",
		"mtime": "2026-12-29T04:24:22.196Z",
		"size": 96,
		"path": "../public/robots.txt"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"183-oakQCcAQOPXpUJOcLAVkkoN08BY\"",
		"mtime": "2026-12-29T04:24:22.196Z",
		"size": 387,
		"path": "../public/sitemap.xml"
	},
	"/sw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8c1-1/DiNjDN68NMUOt1STnT0HUD+xE\"",
		"mtime": "2026-12-29T04:24:22.196Z",
		"size": 2241,
		"path": "../public/sw.js"
	},
	"/assets/AdminGuard-BRY_7nNF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9-5wGrEojtB139GbDCy3WIXQ8Sv2E\"",
		"mtime": "2026-12-29T04:24:20.357Z",
		"size": 505,
		"path": "../public/assets/AdminGuard-BRY_7nNF.js"
	},
	"/assets/AppShell-BH_NnUAO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1986d-sdSvVCWpPMFm/xwHpT86u/9N2Rw\"",
		"mtime": "2026-12-29T04:24:20.357Z",
		"size": 104557,
		"path": "../public/assets/AppShell-BH_NnUAO.js"
	},
	"/assets/PlanoDetails-CVyu-Q5C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10a5-7tH/reZLthKM6fYPOwI6hUGo6eg\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 4261,
		"path": "../public/assets/PlanoDetails-CVyu-Q5C.js"
	},
	"/assets/RecordDialog-DS5c9Dld.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e7-dw+1genpe0QWFilNfFrqUTWV47E\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 4839,
		"path": "../public/assets/RecordDialog-DS5c9Dld.js"
	},
	"/assets/SegundaEtapa-DJELDzNr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1317-HjDyTBP4fwHjW2RSabNvF1aqGK4\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 4887,
		"path": "../public/assets/SegundaEtapa-DJELDzNr.js"
	},
	"/assets/WhatsAppButton-BgDkZTmL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"466-UwspFEv0STvbi63mRLTVort0BOo\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 1126,
		"path": "../public/assets/WhatsAppButton-BgDkZTmL.js"
	},
	"/assets/_id-DHHe8xvk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99e-K4reTsHpkHWGiXfaxRa9aEJv1Ys\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 2462,
		"path": "../public/assets/_id-DHHe8xvk.js"
	},
	"/assets/admin-BQwt3tsl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e7f-fBIp2XHI4ZkytzDoUTg+YUbUdFU\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 7807,
		"path": "../public/assets/admin-BQwt3tsl.js"
	},
	"/assets/admin-users.functions-tSyKRc27.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43e-lRtAv47VveOzkNSIgTCSY8p5sWw\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 1086,
		"path": "../public/assets/admin-users.functions-tSyKRc27.js"
	},
	"/assets/agenda-CBIsIVvZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33ff-SS8EwuqMghgNhPtpKftl7GOGLo4\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 13311,
		"path": "../public/assets/agenda-CBIsIVvZ.js"
	},
	"/assets/agenda-DLpytzma.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef3-Am1C2NysM/rLSCl2o2DlbImVBrM\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 3827,
		"path": "../public/assets/agenda-DLpytzma.js"
	},
	"/assets/alert-dialog-BUVpdJta.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e26-nxq2ITAnpcpMovlf7EjSsbCjezk\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 3622,
		"path": "../public/assets/alert-dialog-BUVpdJta.js"
	},
	"/assets/alunos-D7j0pRVT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3127-Lg0uoa1PWObHCOyu9QVPg5gnqVY\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 12583,
		"path": "../public/assets/alunos-D7j0pRVT.js"
	},
	"/assets/app-Dojj1Zam.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19bd-zaGuc38iU6jtlzvAxT0olaJVf+s\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 6589,
		"path": "../public/assets/app-Dojj1Zam.js"
	},
	"/assets/assiduidade-yjj3b6Mh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bfc-yuon9qm5ChHUqabg4VV7Q9OKdQc\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 3068,
		"path": "../public/assets/assiduidade-yjj3b6Mh.js"
	},
	"/assets/aulas-DoFaqbYV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b72-wNpvyz7kiGg2G7ESSpVAe4mWZiQ\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 2930,
		"path": "../public/assets/aulas-DoFaqbYV.js"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"130e-hQLf9A0h9+infUBqEw8dF3co4vE\"",
		"mtime": "2026-12-29T04:24:22.196Z",
		"size": 4878,
		"path": "../public/favicon.png"
	},
	"/assets/auth-BElFByTC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35f4-E/sxR5h1C7uOv8LwyQ/UbpFB4ns\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 13812,
		"path": "../public/assets/auth-BElFByTC.js"
	},
	"/assets/auth-middleware-BLA5spUr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-dpI+pc3GaYUYChqmcvKCpcefhgY\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 78,
		"path": "../public/assets/auth-middleware-BLA5spUr.js"
	},
	"/assets/auth-usuario.functions-B4MXihcc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"162-cSYGsqz2UkDCMSkJ+4YraKfZbS0\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 354,
		"path": "../public/assets/auth-usuario.functions-B4MXihcc.js"
	},
	"/assets/booking-D3vY0X30.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1093-dp+MoOEK9+VrGEJv7m9cUOF1o/I\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 4243,
		"path": "../public/assets/booking-D3vY0X30.js"
	},
	"/assets/camera-CQZbGCAb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15b-bnbgIGx6PLypwo2VddPCCBwQDyA\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 347,
		"path": "../public/assets/camera-CQZbGCAb.js"
	},
	"/assets/check-3HH8djk9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"87-M9vZkbOA1WGTVRTbJ98PbKEZcjs\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 135,
		"path": "../public/assets/check-3HH8djk9.js"
	},
	"/assets/bulldog-D9Q-Zrvk.webp": {
		"type": "image/webp",
		"etag": "\"157a8-2WPLNOELYrSx39YRcnl120iLdeI\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 87976,
		"path": "../public/assets/bulldog-D9Q-Zrvk.webp"
	},
	"/assets/chevron-down-Mx8Rwty6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-JQ0rxiVB4dGoVFCBbnfIfD3TArA\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 139,
		"path": "../public/assets/chevron-down-Mx8Rwty6.js"
	},
	"/assets/chevron-right-ByGdU1Kh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-JdL0irXQ8fx2F2NeJ/qN9D/BG8M\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 141,
		"path": "../public/assets/chevron-right-ByGdU1Kh.js"
	},
	"/assets/checkin-b2zwXQsx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ab9-u6TBe/1N8VBvOlNY0jlWDvpkbCM\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 2745,
		"path": "../public/assets/checkin-b2zwXQsx.js"
	},
	"/assets/clock-BxHuTKNE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b4-jtd44NRxg2hTB23w8avJt14uoXo\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 180,
		"path": "../public/assets/clock-BxHuTKNE.js"
	},
	"/assets/codigo-senha.functions-Dvt7AJsN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"226-8cA9d8uu47ybyzgAGqRSsI9dpTk\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 550,
		"path": "../public/assets/codigo-senha.functions-Dvt7AJsN.js"
	},
	"/assets/client-oIwVPigi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"32f12-uUoj/AIpt45QfU2xH9c1rWj+ApY\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 208658,
		"path": "../public/assets/client-oIwVPigi.js"
	},
	"/assets/eventos-CgWHNJE9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2079-DidGZdO0ujcTzbx8Rm1SReEkgPA\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 8313,
		"path": "../public/assets/eventos-CgWHNJE9.js"
	},
	"/assets/eventos-DTPuopOm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1353-mcBOggKndWsY/qnFwz1yU7WmnFw\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 4947,
		"path": "../public/assets/eventos-DTPuopOm.js"
	},
	"/assets/eye-Ca96rtL8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b-pJ26QfDhPCjGN/bWDRZn5hYn0Rg\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 267,
		"path": "../public/assets/eye-Ca96rtL8.js"
	},
	"/assets/financeiro-C_ZYUllG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2603-bPrMCriTrPfa1TYWqnFgiKuZRnM\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 9731,
		"path": "../public/assets/financeiro-C_ZYUllG.js"
	},
	"/assets/financeiro-DGpKOCEn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16c5-F9QVR821Nz3wO35Tw4m89IwExe4\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 5829,
		"path": "../public/assets/financeiro-DGpKOCEn.js"
	},
	"/assets/horarios-DRFbhtYT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15be9-dXB9dhcuT8YANhgs/g4CeaYPFEc\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 89065,
		"path": "../public/assets/horarios-DRFbhtYT.js"
	},
	"/assets/invariant-DEEwAagU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c-eVh/3DMi1s3cxf4N/OJar+ew1jA\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 60,
		"path": "../public/assets/invariant-DEEwAagU.js"
	},
	"/assets/label-DWPxNNmR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a1-cO7qvVKSJ8mQ4gaM1HY9rEJXhgo\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 1697,
		"path": "../public/assets/label-DWPxNNmR.js"
	},
	"/assets/key-round-BKNvec6d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16e-zrZj2JUBDQsUd0LJMvVFPhDmr5Y\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 366,
		"path": "../public/assets/key-round-BKNvec6d.js"
	},
	"/assets/index-pAAij6ap.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"69ec8-C5USZ5n9IK91vsorIZxD/Ok3f0E\"",
		"mtime": "2026-12-29T04:24:20.352Z",
		"size": 433864,
		"path": "../public/assets/index-pAAij6ap.js"
	},
	"/assets/layout-grid-jk6u1jE5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165-ehJ3h17fhTm+iCItxCN1TwHv5Vo\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 357,
		"path": "../public/assets/layout-grid-jk6u1jE5.js"
	},
	"/assets/link-BGKy25Qi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb3-fc+4O/EcP5Zf09fHvD8ttF++Zw0\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 11187,
		"path": "../public/assets/link-BGKy25Qi.js"
	},
	"/assets/message-circle-DcRRCFsI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc-+ae0crTyTujcdjli1NOgelCSnxk\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 252,
		"path": "../public/assets/message-circle-DcRRCFsI.js"
	},
	"/assets/loader-circle-54xxh0mO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-ZxBK+53N2TvCfL87oXX8fXFvTzI\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 155,
		"path": "../public/assets/loader-circle-54xxh0mO.js"
	},
	"/assets/modalidades-BlnI-fAW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcd-F3ad0Vs/erfKWN+kkzZIC2IA700\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 3533,
		"path": "../public/assets/modalidades-BlnI-fAW.js"
	},
	"/assets/modalidades-DX_w1yHH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"550-EI/MHyDRIv3tLXVnfBuWeRKpDkY\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 1360,
		"path": "../public/assets/modalidades-DX_w1yHH.js"
	},
	"/assets/not-found-DIgawKw1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37-RTB6YH5iXRKeXz1Sn6ZQ+vS0lnc\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 55,
		"path": "../public/assets/not-found-DIgawKw1.js"
	},
	"/assets/notificacoes-D8br8yBs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45f-S46nIunnpaEgzxCaS1i3Orfmuhw\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 1119,
		"path": "../public/assets/notificacoes-D8br8yBs.js"
	},
	"/assets/notificacoes-hO9LHC1M.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"157-2viIe4gYL/g6y7JQejwiY+UvaMk\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 343,
		"path": "../public/assets/notificacoes-hO9LHC1M.js"
	},
	"/assets/ocupacao.functions-CHJZY5xp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-8HwCwAIAeT2zao8wf5uLwqK5JGY\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 246,
		"path": "../public/assets/ocupacao.functions-CHJZY5xp.js"
	},
	"/assets/pencil-LPeocZ5t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11f-cPFPA/g2xjaaZNF8nPhe92icvCQ\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 287,
		"path": "../public/assets/pencil-LPeocZ5t.js"
	},
	"/assets/perfil-DxJt7GMI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"304f-A8jn440khTrZuQy5Vd1Gx/FrsqU\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 12367,
		"path": "../public/assets/perfil-DxJt7GMI.js"
	},
	"/assets/plano-format-BxVzLYaE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"637-JReEARgw7p54n0rMD7nQgXD3/68\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 1591,
		"path": "../public/assets/plano-format-BxVzLYaE.js"
	},
	"/assets/planos-BCARWSrc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1965-4I8NUwa1qixzJlnLJGm4mZo5d+4\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 6501,
		"path": "../public/assets/planos-BCARWSrc.js"
	},
	"/assets/planos-F0vDIpIC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d0f-/EkokydOzbt5ptAUf9DfUbPkWjs\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 7439,
		"path": "../public/assets/planos-F0vDIpIC.js"
	},
	"/assets/plus-C5jvAUZb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4-zZ3NNf+/56Dl7KDrA9QnqHFCsf4\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 164,
		"path": "../public/assets/plus-C5jvAUZb.js"
	},
	"/assets/preload-helper-R0Ue5mFf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"88c-pppOBFjM0zjnyNwEGk4sqnqNTVs\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 2188,
		"path": "../public/assets/preload-helper-R0Ue5mFf.js"
	},
	"/assets/privacidade-BwSEtD5Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7e-s63HgyzMJNBSFepaBemD/eSCRok\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 3966,
		"path": "../public/assets/privacidade-BwSEtD5Y.js"
	},
	"/assets/redirect-DmtLUW0N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184-TRM49T5nvIhX8okm9YKQe/jdlzE\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 388,
		"path": "../public/assets/redirect-DmtLUW0N.js"
	},
	"/assets/reset-password-AbIGdHwx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"924-Bd5IyjVHF8jqfRW43r05/kV7b4Q\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 2340,
		"path": "../public/assets/reset-password-AbIGdHwx.js"
	},
	"/assets/root-DLTE-HSj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20-vSYConOtSP6ciwr9zKsPixNwWmc\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 32,
		"path": "../public/assets/root-DLTE-HSj.js"
	},
	"/assets/performance-CRQFJuRW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a39-XGBAXTPH8ol0ru2E4Rr6IzSM33U\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 10809,
		"path": "../public/assets/performance-CRQFJuRW.js"
	},
	"/assets/route-BrVNNtM8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5ed-MwSNYtJSY4dl7OtYMOeqcq24VKw\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 1517,
		"path": "../public/assets/route-BrVNNtM8.js"
	},
	"/assets/routes-BsEmHnJI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2263-ksjEsf5VYCqkZzNm3a3s042AoUU\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 8803,
		"path": "../public/assets/routes-BsEmHnJI.js"
	},
	"/assets/select-DybudJPm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7cd7-oPKn/pL5X6I0Kt7T7d9I6GSpHus\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 31959,
		"path": "../public/assets/select-DybudJPm.js"
	},
	"/assets/switch-K6U8OS_Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10c3-WOhC6RFkgW3EWkLFjs0QtJt/+7k\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 4291,
		"path": "../public/assets/switch-K6U8OS_Z.js"
	},
	"/assets/styles-CEU6R_KU.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"13027-/igeUf/+LLNeB5cMXKnPOfDfCA8\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 77863,
		"path": "../public/assets/styles-CEU6R_KU.css"
	},
	"/assets/textarea-CORRGzb5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"206-B0N6cgTb6XC8IEYMXaqybzAxSGI\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 518,
		"path": "../public/assets/textarea-CORRGzb5.js"
	},
	"/assets/trash-2-Cvy7xzHd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"153-cplN1SO63OPVnXprEJvB0kRrD/M\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 339,
		"path": "../public/assets/trash-2-Cvy7xzHd.js"
	},
	"/assets/treinos-DuDLdpg2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcb-rDAyGerN1f0OOZ/hOOb0YXRY5Ho\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 3531,
		"path": "../public/assets/treinos-DuDLdpg2.js"
	},
	"/assets/useQuery-B5eCivf_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"225d-HEKbbzvYXO+BKM0smnUvzQ1A5xs\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 8797,
		"path": "../public/assets/useQuery-B5eCivf_.js"
	},
	"/assets/useMutation-tEVDDE1V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d0-EoFK2kC+bURWlrYwHPyZ5jqDOPo\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 2256,
		"path": "../public/assets/useMutation-tEVDDE1V.js"
	},
	"/assets/useRouter-BwiS45aQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21cd-CFibkUjFSCxDeAWPiLq6qG0UAtg\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 8653,
		"path": "../public/assets/useRouter-BwiS45aQ.js"
	},
	"/assets/useServerFn-DXiNfRPI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"171-cxdrOO/5V8evtCJ1xshgJ+CwuPA\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 369,
		"path": "../public/assets/useServerFn-DXiNfRPI.js"
	},
	"/assets/whatsapp-BG5AetYh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7192-acYSHHLSb/0CvJ7ySoXCWZyQGxc\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 29074,
		"path": "../public/assets/whatsapp-BG5AetYh.js"
	},
	"/assets/wine-barbell-logo.png.asset-7lMEkzX1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"511-frtM091zlm0atQgKWrPjqwUeBdk\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 1297,
		"path": "../public/assets/wine-barbell-logo.png.asset-7lMEkzX1.js"
	},
	"/assets/wod-BHgHrPkc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b19-69EhvaRz5dII4ghC3b0YGy4+Brg\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 2841,
		"path": "../public/assets/wod-BHgHrPkc.js"
	},
	"/assets/usuarios-B04QK1eD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc1-OGUGJ9tj36djIuuKnfLosPJ3XUY\"",
		"mtime": "2026-12-29T04:24:20.358Z",
		"size": 4033,
		"path": "../public/assets/usuarios-B04QK1eD.js"
	},
	"/icons/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"570d-4Hn0Qd2BCrsMRe1a3Y3/KMUSqWE\"",
		"mtime": "2026-12-29T04:24:22.195Z",
		"size": 22285,
		"path": "../public/icons/apple-touch-icon.png"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"606c-bCa3d2WO6XcaKvexbZu0U7i5V8w\"",
		"mtime": "2026-12-29T04:24:22.195Z",
		"size": 24684,
		"path": "../public/icons/icon-192.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"1fd2a-YlT5vr+IpepPtCsJCZNKp8SVj2I\"",
		"mtime": "2026-12-29T04:24:22.195Z",
		"size": 130346,
		"path": "../public/icons/icon-512.png"
	},
	"/icons/icon-maskable-512.png": {
		"type": "image/png",
		"etag": "\"15195-ONoWz0Sy3wOXD68FPwR8uBfb3Jo\"",
		"mtime": "2026-12-29T04:24:22.195Z",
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
