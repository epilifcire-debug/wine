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
		"mtime": "2026-12-28T09:09:06.671Z",
		"size": 4878,
		"path": "../public/favicon.png"
	},
	"/google637b2f92ab331919.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"35-QtcyNqR1ldTiNd+xVH0frAk3TiI\"",
		"mtime": "2026-12-28T09:09:06.671Z",
		"size": 53,
		"path": "../public/google637b2f92ab331919.html"
	},
	"/offline.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"483-EaiWvteDKcIR0m/ouhyvcbGIESk\"",
		"mtime": "2026-12-28T09:09:06.672Z",
		"size": 1155,
		"path": "../public/offline.html"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"28c-U50wGEinVNsMkokjRW9tXS0Sux0\"",
		"mtime": "2026-12-28T09:09:06.672Z",
		"size": 652,
		"path": "../public/manifest.webmanifest"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"60-Tb4mZZdVuQKD1Uiaw1Fq15sAGms\"",
		"mtime": "2026-12-28T09:09:06.672Z",
		"size": 96,
		"path": "../public/robots.txt"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"183-oakQCcAQOPXpUJOcLAVkkoN08BY\"",
		"mtime": "2026-12-28T09:09:06.672Z",
		"size": 387,
		"path": "../public/sitemap.xml"
	},
	"/sw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8c1-1/DiNjDN68NMUOt1STnT0HUD+xE\"",
		"mtime": "2026-12-28T09:09:06.672Z",
		"size": 2241,
		"path": "../public/sw.js"
	},
	"/og.png": {
		"type": "image/png",
		"etag": "\"3d259-uDBdX+ljsEjV8dJwj6kKFLIN3KQ\"",
		"mtime": "2026-12-28T09:09:06.672Z",
		"size": 250457,
		"path": "../public/og.png"
	},
	"/assets/AdminGuard-CgnAvHqz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9-ZVv4u1S9H0tNL1lt/z22+TP//C0\"",
		"mtime": "2026-12-28T09:09:05.024Z",
		"size": 505,
		"path": "../public/assets/AdminGuard-CgnAvHqz.js"
	},
	"/assets/PlanoDetails-DWt_NtyS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10a5-In5bqzxnSmqzbGEpkCE0ld+InV4\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 4261,
		"path": "../public/assets/PlanoDetails-DWt_NtyS.js"
	},
	"/assets/RecordDialog-D72E6M4K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e7-9hRHqw6ASTb3xvSMjOBqC9Y89/0\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 4839,
		"path": "../public/assets/RecordDialog-D72E6M4K.js"
	},
	"/assets/WhatsAppButton-NfmNCdta.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"466-uFEs7OhY81Ll8l77AX1it1UHIAk\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 1126,
		"path": "../public/assets/WhatsAppButton-NfmNCdta.js"
	},
	"/assets/_id-DXMVq5Lb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99e-3CdLqP8m7Ew65s9Yz/T/1ubDYdM\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 2462,
		"path": "../public/assets/_id-DXMVq5Lb.js"
	},
	"/assets/admin-OBy5234K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e7f-wNorkFigCdFXNsKrsYn0IDaAiGU\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 7807,
		"path": "../public/assets/admin-OBy5234K.js"
	},
	"/assets/admin-users.functions-DQIDez-e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c3-fVLKPrpS7k8HCP1bmnWH7919l4M\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 963,
		"path": "../public/assets/admin-users.functions-DQIDez-e.js"
	},
	"/assets/agenda-D0FEiAN9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef3-WNnmJ3O91szrKGMBKmfMEDS5lJc\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 3827,
		"path": "../public/assets/agenda-D0FEiAN9.js"
	},
	"/assets/AppShell-D5vLikqK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"197dc-NgjQr+vNfX8fFpPxhk9/TzkErCA\"",
		"mtime": "2026-12-28T09:09:05.024Z",
		"size": 104412,
		"path": "../public/assets/AppShell-D5vLikqK.js"
	},
	"/assets/agenda-DPDvKgLD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33ff-6dRmGIX5T64IZ30gE5RfIFAovQg\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 13311,
		"path": "../public/assets/agenda-DPDvKgLD.js"
	},
	"/assets/alert-dialog-DaAM4pEi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e26-yshu55opGLeAKLRveG2vCuyRwew\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 3622,
		"path": "../public/assets/alert-dialog-DaAM4pEi.js"
	},
	"/assets/alunos-CRFRzD-4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3127-BO27bS075vPrELIHNOzS4DTFcLA\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 12583,
		"path": "../public/assets/alunos-CRFRzD-4.js"
	},
	"/assets/app-Cz7kGVTP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19bd-t1dBwDtZOdOkj+/G5f7SgAyZVsg\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 6589,
		"path": "../public/assets/app-Cz7kGVTP.js"
	},
	"/assets/aulas-BYOKMUg4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b72-ztIfsuoBx5EwpGvK3x2EkyoIlFI\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 2930,
		"path": "../public/assets/aulas-BYOKMUg4.js"
	},
	"/assets/assiduidade-_EHaoHOn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bfc-/S5gglTfTiTZRn6qMUrCRKSNSaQ\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 3068,
		"path": "../public/assets/assiduidade-_EHaoHOn.js"
	},
	"/assets/auth-DZhMkPl2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"392a-+em7w5zsMJgsESa6E2WzFPhjRpU\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 14634,
		"path": "../public/assets/auth-DZhMkPl2.js"
	},
	"/logo.png": {
		"type": "image/png",
		"etag": "\"1605ba-kAsthtUPMChtdN7kI1fbSW2aYbU\"",
		"mtime": "2026-12-28T09:09:06.672Z",
		"size": 1443258,
		"path": "../public/logo.png"
	},
	"/assets/auth-middleware-B3fT4tAl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-+02MSf7dt7SqgPM296XWdoGq4m4\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 78,
		"path": "../public/assets/auth-middleware-B3fT4tAl.js"
	},
	"/assets/auth-usuario.functions-CMId0kVi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"162-RUgFHKA9y1hxYcn7NlF9bggwdgM\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 354,
		"path": "../public/assets/auth-usuario.functions-CMId0kVi.js"
	},
	"/assets/booking-Cy36wevJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1093-cb4iobLBJ/D44hdJZPm1ySHVeDk\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 4243,
		"path": "../public/assets/booking-Cy36wevJ.js"
	},
	"/assets/bulldog-D9Q-Zrvk.webp": {
		"type": "image/webp",
		"etag": "\"157a8-2WPLNOELYrSx39YRcnl120iLdeI\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 87976,
		"path": "../public/assets/bulldog-D9Q-Zrvk.webp"
	},
	"/assets/camera-CQZbGCAb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15b-bnbgIGx6PLypwo2VddPCCBwQDyA\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 347,
		"path": "../public/assets/camera-CQZbGCAb.js"
	},
	"/assets/check-3HH8djk9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"87-M9vZkbOA1WGTVRTbJ98PbKEZcjs\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 135,
		"path": "../public/assets/check-3HH8djk9.js"
	},
	"/assets/checkin-DrxWlOTo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ab9-M+7VmP2EdXAwb+4AhlhExHzvW5Y\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 2745,
		"path": "../public/assets/checkin-DrxWlOTo.js"
	},
	"/assets/chevron-down-Mx8Rwty6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-JQ0rxiVB4dGoVFCBbnfIfD3TArA\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 139,
		"path": "../public/assets/chevron-down-Mx8Rwty6.js"
	},
	"/assets/chevron-right-ByGdU1Kh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-JdL0irXQ8fx2F2NeJ/qN9D/BG8M\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 141,
		"path": "../public/assets/chevron-right-ByGdU1Kh.js"
	},
	"/assets/client-tC7p6c8o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"336f9-rVd7OlFU3doKxB/f/K1P6dmpJrM\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 210681,
		"path": "../public/assets/client-tC7p6c8o.js"
	},
	"/assets/clock-BxHuTKNE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b4-jtd44NRxg2hTB23w8avJt14uoXo\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 180,
		"path": "../public/assets/clock-BxHuTKNE.js"
	},
	"/assets/codigo-senha.functions-Dbruba-q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bf-9QcfrW81tppvoE5NGTcLi1vkm4w\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 703,
		"path": "../public/assets/codigo-senha.functions-Dbruba-q.js"
	},
	"/assets/eventos-C2sI6PTR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1353-e4QyVw9u3nFXU5iNJSfCnBDLgno\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 4947,
		"path": "../public/assets/eventos-C2sI6PTR.js"
	},
	"/assets/eventos-DG8zxqaT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2079-m1ggDaAzXQVhD0os2Tr8J9Ud8QY\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 8313,
		"path": "../public/assets/eventos-DG8zxqaT.js"
	},
	"/assets/eye-Ca96rtL8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b-pJ26QfDhPCjGN/bWDRZn5hYn0Rg\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 267,
		"path": "../public/assets/eye-Ca96rtL8.js"
	},
	"/assets/financeiro-BmOYD0Y1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16c5-kiaQ686CzGBmu5mYp8idUGibQCU\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 5829,
		"path": "../public/assets/financeiro-BmOYD0Y1.js"
	},
	"/assets/financeiro-CWkLGuSi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2603-ukUyekPIdI0Eaf2Jnt3Vx9QxTIs\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 9731,
		"path": "../public/assets/financeiro-CWkLGuSi.js"
	},
	"/assets/horarios-DNbKomvr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15be9-mq4Mc/aVQxROnrjkdoDmNxhtPJU\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 89065,
		"path": "../public/assets/horarios-DNbKomvr.js"
	},
	"/assets/invariant-DEEwAagU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c-eVh/3DMi1s3cxf4N/OJar+ew1jA\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 60,
		"path": "../public/assets/invariant-DEEwAagU.js"
	},
	"/assets/key-round-BKNvec6d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16e-zrZj2JUBDQsUd0LJMvVFPhDmr5Y\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 366,
		"path": "../public/assets/key-round-BKNvec6d.js"
	},
	"/assets/label-BXW2yszc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a1-yHN6ZhgWt3VqfOjrfa4WuvVwvfI\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 1697,
		"path": "../public/assets/label-BXW2yszc.js"
	},
	"/assets/layout-grid-jk6u1jE5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165-ehJ3h17fhTm+iCItxCN1TwHv5Vo\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 357,
		"path": "../public/assets/layout-grid-jk6u1jE5.js"
	},
	"/assets/link-BGKy25Qi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb3-fc+4O/EcP5Zf09fHvD8ttF++Zw0\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 11187,
		"path": "../public/assets/link-BGKy25Qi.js"
	},
	"/assets/index-B7K_nzPL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"69dd7-noGMsz/YDyLRo3Bvv6E6A27tiU0\"",
		"mtime": "2026-12-28T09:09:05.021Z",
		"size": 433623,
		"path": "../public/assets/index-B7K_nzPL.js"
	},
	"/assets/message-circle-DcRRCFsI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc-+ae0crTyTujcdjli1NOgelCSnxk\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 252,
		"path": "../public/assets/message-circle-DcRRCFsI.js"
	},
	"/assets/modalidades-BDgRZfMu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcd-Uq4JvGXoU3gQo955SV0mc+cMhh8\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 3533,
		"path": "../public/assets/modalidades-BDgRZfMu.js"
	},
	"/assets/not-found-DIgawKw1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37-RTB6YH5iXRKeXz1Sn6ZQ+vS0lnc\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 55,
		"path": "../public/assets/not-found-DIgawKw1.js"
	},
	"/assets/notificacoes-DHlO8rCV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45f-UfTr7iDUMKBHQDlAm558h78odVM\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 1119,
		"path": "../public/assets/notificacoes-DHlO8rCV.js"
	},
	"/assets/notificacoes-MIRW1_80.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"157-XvK26+ZhthLzsb2nWtUyG0QAWqk\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 343,
		"path": "../public/assets/notificacoes-MIRW1_80.js"
	},
	"/assets/modalidades-CuyezGqV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"550-mWqHMfzpoDW20ChN8t7wzP5wr1I\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 1360,
		"path": "../public/assets/modalidades-CuyezGqV.js"
	},
	"/assets/ocupacao.functions-Cl0ibXbp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-YQKfHAzZPSEpu1yKzaQ8ZEIrAhA\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 246,
		"path": "../public/assets/ocupacao.functions-Cl0ibXbp.js"
	},
	"/assets/pencil-LPeocZ5t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11f-cPFPA/g2xjaaZNF8nPhe92icvCQ\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 287,
		"path": "../public/assets/pencil-LPeocZ5t.js"
	},
	"/assets/perfil-8aJO_S5L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"304f-T1cCqD8tMQd2KUYsXa5kyT18jrU\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 12367,
		"path": "../public/assets/perfil-8aJO_S5L.js"
	},
	"/assets/performance-DJ6xjrGG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a39-RZU31mbZzLgyLsWGhaxctM5b2lM\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 10809,
		"path": "../public/assets/performance-DJ6xjrGG.js"
	},
	"/assets/plano-format-BxVzLYaE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"637-JReEARgw7p54n0rMD7nQgXD3/68\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 1591,
		"path": "../public/assets/plano-format-BxVzLYaE.js"
	},
	"/assets/planos-BVX-YSqL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d0f-ALH9fC/gI6IXZtA1+WTaKL7ui70\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 7439,
		"path": "../public/assets/planos-BVX-YSqL.js"
	},
	"/assets/plus-C5jvAUZb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4-zZ3NNf+/56Dl7KDrA9QnqHFCsf4\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 164,
		"path": "../public/assets/plus-C5jvAUZb.js"
	},
	"/assets/planos-C-EPNZrT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1965-ZwaOawHJikBjFi32c2BlCU/V4tM\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 6501,
		"path": "../public/assets/planos-C-EPNZrT.js"
	},
	"/assets/preload-helper-R0Ue5mFf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"88c-pppOBFjM0zjnyNwEGk4sqnqNTVs\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 2188,
		"path": "../public/assets/preload-helper-R0Ue5mFf.js"
	},
	"/assets/privacidade-Dhdfe6_B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7f-otgkqGtDhiQcNa4nOvEZAlQK81U\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 3967,
		"path": "../public/assets/privacidade-Dhdfe6_B.js"
	},
	"/assets/redirect-DmtLUW0N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184-TRM49T5nvIhX8okm9YKQe/jdlzE\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 388,
		"path": "../public/assets/redirect-DmtLUW0N.js"
	},
	"/assets/reset-password-G80DinNh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8fb-7wIB67ej00jl0GwtNkshaXAAN7g\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 2299,
		"path": "../public/assets/reset-password-G80DinNh.js"
	},
	"/assets/root-DLTE-HSj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20-vSYConOtSP6ciwr9zKsPixNwWmc\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 32,
		"path": "../public/assets/root-DLTE-HSj.js"
	},
	"/assets/route-DTTbnODI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a5-osLQF6oZT1W3EjwqoQQJ1sl5P1U\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 421,
		"path": "../public/assets/route-DTTbnODI.js"
	},
	"/assets/routes-C67uYZ_k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2264-yTDtnGa2AvgPExWmqcToP/biiPs\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 8804,
		"path": "../public/assets/routes-C67uYZ_k.js"
	},
	"/assets/select-b05-d7Qf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7cd7-gmrzMUAoAnuw7wuakBv+O9VGH9E\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 31959,
		"path": "../public/assets/select-b05-d7Qf.js"
	},
	"/assets/switch-BM7Vv_V6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10c3-EcR7NFT6Ny03OXlGZKoEvEqGzfA\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 4291,
		"path": "../public/assets/switch-BM7Vv_V6.js"
	},
	"/assets/styles--CAobgo3.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"12e54-qU45VuADezmTy5NBKtB1J27DddM\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 77396,
		"path": "../public/assets/styles--CAobgo3.css"
	},
	"/assets/textarea-BkDqpfmY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"206-toA7PYyGnN8MWlshpJRDlf8Y704\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 518,
		"path": "../public/assets/textarea-BkDqpfmY.js"
	},
	"/assets/trash-2-Cvy7xzHd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"153-cplN1SO63OPVnXprEJvB0kRrD/M\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 339,
		"path": "../public/assets/trash-2-Cvy7xzHd.js"
	},
	"/assets/treinos-CMnmRq51.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcb-j08DvHJQxBkvGJO+4r80ncOpLLI\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 3531,
		"path": "../public/assets/treinos-CMnmRq51.js"
	},
	"/assets/useQuery-DCzfZKtz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"225d-Bx+TMdlhkC+BEhQDJYhWEQS7kg4\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 8797,
		"path": "../public/assets/useQuery-DCzfZKtz.js"
	},
	"/assets/useRouter-BwiS45aQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21cd-CFibkUjFSCxDeAWPiLq6qG0UAtg\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 8653,
		"path": "../public/assets/useRouter-BwiS45aQ.js"
	},
	"/assets/useServerFn-DXiNfRPI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"171-cxdrOO/5V8evtCJ1xshgJ+CwuPA\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 369,
		"path": "../public/assets/useServerFn-DXiNfRPI.js"
	},
	"/assets/useMutation-Dx51p6hO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d0-yGHf2E5wrFU44/DNodB/RTkks5Y\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 2256,
		"path": "../public/assets/useMutation-Dx51p6hO.js"
	},
	"/assets/usuarios-5eEcyDSJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cfb-eAoGfvoqItrZh8oatNAQciAOjCg\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 3323,
		"path": "../public/assets/usuarios-5eEcyDSJ.js"
	},
	"/assets/whatsapp-CyasKpEj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7192-CEGSqpzDtd12p9ueNiNL5OTo+2g\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 29074,
		"path": "../public/assets/whatsapp-CyasKpEj.js"
	},
	"/assets/wine-barbell-logo.png.asset-7lMEkzX1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"511-frtM091zlm0atQgKWrPjqwUeBdk\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 1297,
		"path": "../public/assets/wine-barbell-logo.png.asset-7lMEkzX1.js"
	},
	"/assets/wod-BbVEet0y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b19-2p+qe9hwWeBR/l//UFAZ3reYZ1Y\"",
		"mtime": "2026-12-28T09:09:05.025Z",
		"size": 2841,
		"path": "../public/assets/wod-BbVEet0y.js"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"606c-bCa3d2WO6XcaKvexbZu0U7i5V8w\"",
		"mtime": "2026-12-28T09:09:06.671Z",
		"size": 24684,
		"path": "../public/icons/icon-192.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"1fd2a-YlT5vr+IpepPtCsJCZNKp8SVj2I\"",
		"mtime": "2026-12-28T09:09:06.671Z",
		"size": 130346,
		"path": "../public/icons/icon-512.png"
	},
	"/icons/icon-maskable-512.png": {
		"type": "image/png",
		"etag": "\"15195-ONoWz0Sy3wOXD68FPwR8uBfb3Jo\"",
		"mtime": "2026-12-28T09:09:06.671Z",
		"size": 86421,
		"path": "../public/icons/icon-maskable-512.png"
	},
	"/icons/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"570d-4Hn0Qd2BCrsMRe1a3Y3/KMUSqWE\"",
		"mtime": "2026-12-28T09:09:06.670Z",
		"size": 22285,
		"path": "../public/icons/apple-touch-icon.png"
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
