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
	"/google637b2f92ab331919.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"35-QtcyNqR1ldTiNd+xVH0frAk3TiI\"",
		"mtime": "2026-12-28T09:34:55.507Z",
		"size": 53,
		"path": "../public/google637b2f92ab331919.html"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"28c-U50wGEinVNsMkokjRW9tXS0Sux0\"",
		"mtime": "2026-12-28T09:34:55.507Z",
		"size": 652,
		"path": "../public/manifest.webmanifest"
	},
	"/offline.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"483-EaiWvteDKcIR0m/ouhyvcbGIESk\"",
		"mtime": "2026-12-28T09:34:55.507Z",
		"size": 1155,
		"path": "../public/offline.html"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"60-Tb4mZZdVuQKD1Uiaw1Fq15sAGms\"",
		"mtime": "2026-12-28T09:34:55.507Z",
		"size": 96,
		"path": "../public/robots.txt"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"183-oakQCcAQOPXpUJOcLAVkkoN08BY\"",
		"mtime": "2026-12-28T09:34:55.507Z",
		"size": 387,
		"path": "../public/sitemap.xml"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"130e-hQLf9A0h9+infUBqEw8dF3co4vE\"",
		"mtime": "2026-12-28T09:34:55.507Z",
		"size": 4878,
		"path": "../public/favicon.png"
	},
	"/sw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8c1-1/DiNjDN68NMUOt1STnT0HUD+xE\"",
		"mtime": "2026-12-28T09:34:55.508Z",
		"size": 2241,
		"path": "../public/sw.js"
	},
	"/assets/AdminGuard-RxpzJkrR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9-yQapqn0N3B+etfjDuKmO7jE/aPo\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 505,
		"path": "../public/assets/AdminGuard-RxpzJkrR.js"
	},
	"/assets/PlanoDetails-DELgUQYt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10a5-RPPeNjit7g4iH/X3RvpE+mvh6IE\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 4261,
		"path": "../public/assets/PlanoDetails-DELgUQYt.js"
	},
	"/assets/AppShell-CtvqaMV7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"197dc-MQyA1KEgwDxVVmHMOQV3LE7QlPU\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 104412,
		"path": "../public/assets/AppShell-CtvqaMV7.js"
	},
	"/assets/RecordDialog-De1ubRA6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e7-5UMop4M7ZdMGkTM979XYbbXcGmI\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 4839,
		"path": "../public/assets/RecordDialog-De1ubRA6.js"
	},
	"/assets/WhatsAppButton-DCmA48B4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"466-8CNm0Uxp+oNmQYJma6tV0vVQ2rw\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 1126,
		"path": "../public/assets/WhatsAppButton-DCmA48B4.js"
	},
	"/assets/_id-Dl1pKNbw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99e-jP+bW9uPoQqnFtT1xkHb+iDXZgo\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 2462,
		"path": "../public/assets/_id-Dl1pKNbw.js"
	},
	"/og.png": {
		"type": "image/png",
		"etag": "\"3d259-uDBdX+ljsEjV8dJwj6kKFLIN3KQ\"",
		"mtime": "2026-12-28T09:34:55.508Z",
		"size": 250457,
		"path": "../public/og.png"
	},
	"/assets/admin-002rMUL6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e7f-zu6VdcBzkz61Ur5nTxt2nTTYkPc\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 7807,
		"path": "../public/assets/admin-002rMUL6.js"
	},
	"/assets/admin-users.functions-A0ZUql9A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c3-aLaTdoaVMzNFV1ziDCBSBcyTzCc\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 963,
		"path": "../public/assets/admin-users.functions-A0ZUql9A.js"
	},
	"/assets/agenda-9GciFe3s.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33ff-QGEBrXzSb8Zr8iJrpUDEnb6aVNQ\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 13311,
		"path": "../public/assets/agenda-9GciFe3s.js"
	},
	"/assets/alert-dialog-DGToX5MZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e26-ix70UqgFL5WG8GdlBnxq/cEyTXA\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 3622,
		"path": "../public/assets/alert-dialog-DGToX5MZ.js"
	},
	"/assets/alunos-B19V9baY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3127-AZfzwDciAsxIEvE0LIkiULhPi30\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 12583,
		"path": "../public/assets/alunos-B19V9baY.js"
	},
	"/assets/app-DHRcs-qw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19bd-SGCbgHxShi05w5TsfSZW1dzZ6pk\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 6589,
		"path": "../public/assets/app-DHRcs-qw.js"
	},
	"/assets/agenda-BvdczO1w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef3-cj9qqV0mdpFiWmJVtROOMaAx4+c\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 3827,
		"path": "../public/assets/agenda-BvdczO1w.js"
	},
	"/assets/assiduidade-C2yqdsNz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bfc-fkAE4lqEkN3w3A9S/2ggTtlf9Kc\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 3068,
		"path": "../public/assets/assiduidade-C2yqdsNz.js"
	},
	"/assets/aulas-vfJYRbjp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b72-18wp/9DWfetib1ybwPRHLeOxJUg\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 2930,
		"path": "../public/assets/aulas-vfJYRbjp.js"
	},
	"/assets/auth-WU4YxaUj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"392a-HNs33jr0FNFGlNPhdh2dm7CkooQ\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 14634,
		"path": "../public/assets/auth-WU4YxaUj.js"
	},
	"/logo.png": {
		"type": "image/png",
		"etag": "\"1605ba-kAsthtUPMChtdN7kI1fbSW2aYbU\"",
		"mtime": "2026-12-28T09:34:55.508Z",
		"size": 1443258,
		"path": "../public/logo.png"
	},
	"/assets/auth-middleware-vIhrqx0Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-/Pcb6KuuZ4jgX7W9i1JinEQKeXM\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 78,
		"path": "../public/assets/auth-middleware-vIhrqx0Y.js"
	},
	"/assets/auth-usuario.functions-O-7firxR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"162-UL8zfTsOIc0tkYGr7QO6f/2c/qU\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 354,
		"path": "../public/assets/auth-usuario.functions-O-7firxR.js"
	},
	"/assets/bulldog-D9Q-Zrvk.webp": {
		"type": "image/webp",
		"etag": "\"157a8-2WPLNOELYrSx39YRcnl120iLdeI\"",
		"mtime": "2026-12-28T09:34:53.392Z",
		"size": 87976,
		"path": "../public/assets/bulldog-D9Q-Zrvk.webp"
	},
	"/assets/camera-CQZbGCAb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15b-bnbgIGx6PLypwo2VddPCCBwQDyA\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 347,
		"path": "../public/assets/camera-CQZbGCAb.js"
	},
	"/assets/booking-DMIWRPxm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1093-K7ovcgTGyZUw2PMU7gh5LrBDOFA\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 4243,
		"path": "../public/assets/booking-DMIWRPxm.js"
	},
	"/assets/check-3HH8djk9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"87-M9vZkbOA1WGTVRTbJ98PbKEZcjs\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 135,
		"path": "../public/assets/check-3HH8djk9.js"
	},
	"/assets/chevron-down-Mx8Rwty6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-JQ0rxiVB4dGoVFCBbnfIfD3TArA\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 139,
		"path": "../public/assets/chevron-down-Mx8Rwty6.js"
	},
	"/assets/checkin-DVxrVI40.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ab9-LFJ61RHhmPGxeyeXOtaOM5pGZdo\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 2745,
		"path": "../public/assets/checkin-DVxrVI40.js"
	},
	"/assets/chevron-right-ByGdU1Kh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-JdL0irXQ8fx2F2NeJ/qN9D/BG8M\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 141,
		"path": "../public/assets/chevron-right-ByGdU1Kh.js"
	},
	"/assets/clock-BxHuTKNE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b4-jtd44NRxg2hTB23w8avJt14uoXo\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 180,
		"path": "../public/assets/clock-BxHuTKNE.js"
	},
	"/assets/client-tC7p6c8o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"336f9-rVd7OlFU3doKxB/f/K1P6dmpJrM\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 210681,
		"path": "../public/assets/client-tC7p6c8o.js"
	},
	"/assets/codigo-senha.functions-DT78apC6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bf-rB2h7IInC3pl68ftkhWbmJUDmGs\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 703,
		"path": "../public/assets/codigo-senha.functions-DT78apC6.js"
	},
	"/assets/eventos-B2nBdyAz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1353-a5WWuAOxGfH7b3mDmaWJ6jy8IQM\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 4947,
		"path": "../public/assets/eventos-B2nBdyAz.js"
	},
	"/assets/eventos-c1C98b-I.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2079-eIMBW/kGGRmCXCG+D2bSUNQz32A\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 8313,
		"path": "../public/assets/eventos-c1C98b-I.js"
	},
	"/assets/eye-Ca96rtL8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b-pJ26QfDhPCjGN/bWDRZn5hYn0Rg\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 267,
		"path": "../public/assets/eye-Ca96rtL8.js"
	},
	"/assets/financeiro-DVALhQxY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16c5-iOpw6XI134mYEPl+s/xoUqB/eWA\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 5829,
		"path": "../public/assets/financeiro-DVALhQxY.js"
	},
	"/assets/horarios-BKrGscSb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15be9-I0sus9xCF1VdxCGF3vVwtGErSaQ\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 89065,
		"path": "../public/assets/horarios-BKrGscSb.js"
	},
	"/assets/index-BwZ28yYx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"69dd7-bNdLrlFeJFWPe0IEElDRTD8X1p4\"",
		"mtime": "2026-12-28T09:34:53.387Z",
		"size": 433623,
		"path": "../public/assets/index-BwZ28yYx.js"
	},
	"/assets/financeiro-Dbkpq6Rz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2603-eOnzaf/ddx+1jv760xYgikHv8mQ\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 9731,
		"path": "../public/assets/financeiro-Dbkpq6Rz.js"
	},
	"/assets/invariant-DEEwAagU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c-eVh/3DMi1s3cxf4N/OJar+ew1jA\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 60,
		"path": "../public/assets/invariant-DEEwAagU.js"
	},
	"/assets/label-7othva46.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a1-ewkS/NY/bL+F13M+oUqdoJYzryw\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 1697,
		"path": "../public/assets/label-7othva46.js"
	},
	"/assets/layout-grid-jk6u1jE5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165-ehJ3h17fhTm+iCItxCN1TwHv5Vo\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 357,
		"path": "../public/assets/layout-grid-jk6u1jE5.js"
	},
	"/assets/key-round-BKNvec6d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16e-zrZj2JUBDQsUd0LJMvVFPhDmr5Y\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 366,
		"path": "../public/assets/key-round-BKNvec6d.js"
	},
	"/assets/link-BGKy25Qi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb3-fc+4O/EcP5Zf09fHvD8ttF++Zw0\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 11187,
		"path": "../public/assets/link-BGKy25Qi.js"
	},
	"/assets/message-circle-DcRRCFsI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc-+ae0crTyTujcdjli1NOgelCSnxk\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 252,
		"path": "../public/assets/message-circle-DcRRCFsI.js"
	},
	"/assets/modalidades-C8gBvb4s.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"550-cVcBrPHgsh+boxAsouhpiquQd60\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 1360,
		"path": "../public/assets/modalidades-C8gBvb4s.js"
	},
	"/assets/not-found-DIgawKw1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37-RTB6YH5iXRKeXz1Sn6ZQ+vS0lnc\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 55,
		"path": "../public/assets/not-found-DIgawKw1.js"
	},
	"/assets/modalidades-C7FdbVb0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcd-5sjYx7kq492F7nOVMQSjTifv4F4\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 3533,
		"path": "../public/assets/modalidades-C7FdbVb0.js"
	},
	"/assets/notificacoes-PBgMVP9K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45f-r4wfKHdW2LxKMCyznipcGZUj6Uc\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 1119,
		"path": "../public/assets/notificacoes-PBgMVP9K.js"
	},
	"/assets/ocupacao.functions-BIOx4cau.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-IU6EACiWiRKnH5g4FPIqJb7HKpI\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 246,
		"path": "../public/assets/ocupacao.functions-BIOx4cau.js"
	},
	"/assets/pencil-LPeocZ5t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11f-cPFPA/g2xjaaZNF8nPhe92icvCQ\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 287,
		"path": "../public/assets/pencil-LPeocZ5t.js"
	},
	"/assets/perfil-Dv0R075I.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"304f-bhph0+GKcqKLihVaynP9AZD5y48\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 12367,
		"path": "../public/assets/perfil-Dv0R075I.js"
	},
	"/assets/performance-1cKLbkDu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a39-mDrq9heshTtIjTnp7dUOqL+JitM\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 10809,
		"path": "../public/assets/performance-1cKLbkDu.js"
	},
	"/assets/planos-CglanDz3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d0f-2kaxtHL4HvT1FCKCD75wd4Q6uCk\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 7439,
		"path": "../public/assets/planos-CglanDz3.js"
	},
	"/assets/planos-Zf4wvOqZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1965-6kFcUWliTI1QIJVzXyn5uN+aRU0\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 6501,
		"path": "../public/assets/planos-Zf4wvOqZ.js"
	},
	"/assets/plus-C5jvAUZb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4-zZ3NNf+/56Dl7KDrA9QnqHFCsf4\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 164,
		"path": "../public/assets/plus-C5jvAUZb.js"
	},
	"/assets/preload-helper-R0Ue5mFf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"88c-pppOBFjM0zjnyNwEGk4sqnqNTVs\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 2188,
		"path": "../public/assets/preload-helper-R0Ue5mFf.js"
	},
	"/assets/privacidade-CZd4I15s.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7f-zh4o6fPfo4LvtKZHPvHlxZUGz8s\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 3967,
		"path": "../public/assets/privacidade-CZd4I15s.js"
	},
	"/assets/redirect-DmtLUW0N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184-TRM49T5nvIhX8okm9YKQe/jdlzE\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 388,
		"path": "../public/assets/redirect-DmtLUW0N.js"
	},
	"/assets/reset-password-CUnboV1S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8fb-rZ1tM6iSIHM/qHHuGIixmkyaaM8\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 2299,
		"path": "../public/assets/reset-password-CUnboV1S.js"
	},
	"/assets/root-DLTE-HSj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20-vSYConOtSP6ciwr9zKsPixNwWmc\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 32,
		"path": "../public/assets/root-DLTE-HSj.js"
	},
	"/assets/notificacoes-Cr9TBYkQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"157-znlGiGyKV5Sbph4VILzA+m/nFZ0\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 343,
		"path": "../public/assets/notificacoes-Cr9TBYkQ.js"
	},
	"/assets/route-DesQtycz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a5-MSWLsHlCkQxGHx9+o9e5Ndlvu9c\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 421,
		"path": "../public/assets/route-DesQtycz.js"
	},
	"/assets/routes-pKXTxHzu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2264-ipLVa2jF13FUoWrne2jqPuISMpM\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 8804,
		"path": "../public/assets/routes-pKXTxHzu.js"
	},
	"/assets/select--i1K0PTW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7cd7-F8n/Omv/D8R1CXgUSkMiz0f61bM\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 31959,
		"path": "../public/assets/select--i1K0PTW.js"
	},
	"/assets/styles--CAobgo3.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"12e54-qU45VuADezmTy5NBKtB1J27DddM\"",
		"mtime": "2026-12-28T09:34:53.392Z",
		"size": 77396,
		"path": "../public/assets/styles--CAobgo3.css"
	},
	"/assets/switch-DXO612mX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10c3-t0WxQYV4Kpk0my3rZEjD2hAojdA\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 4291,
		"path": "../public/assets/switch-DXO612mX.js"
	},
	"/assets/textarea--A6jrJ_z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"206-KmLvCpyPOujiqINOn7oYEvo7ftI\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 518,
		"path": "../public/assets/textarea--A6jrJ_z.js"
	},
	"/assets/plano-format-BxVzLYaE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"637-JReEARgw7p54n0rMD7nQgXD3/68\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 1591,
		"path": "../public/assets/plano-format-BxVzLYaE.js"
	},
	"/assets/trash-2-Cvy7xzHd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"153-cplN1SO63OPVnXprEJvB0kRrD/M\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 339,
		"path": "../public/assets/trash-2-Cvy7xzHd.js"
	},
	"/assets/treinos-D9EJWcnb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcb-on8kwNNChNceTamedCqXmMFTV2c\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 3531,
		"path": "../public/assets/treinos-D9EJWcnb.js"
	},
	"/assets/useMutation-0q5PDctu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d0-FqZptlAHDML9YPHAp7f6DwgUwZg\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 2256,
		"path": "../public/assets/useMutation-0q5PDctu.js"
	},
	"/assets/useQuery-CgClvdwo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"225d-qlvIKnRzBlyQGGNw1Tny2jgRn68\"",
		"mtime": "2026-12-28T09:34:53.391Z",
		"size": 8797,
		"path": "../public/assets/useQuery-CgClvdwo.js"
	},
	"/assets/useRouter-BwiS45aQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21cd-CFibkUjFSCxDeAWPiLq6qG0UAtg\"",
		"mtime": "2026-12-28T09:34:53.392Z",
		"size": 8653,
		"path": "../public/assets/useRouter-BwiS45aQ.js"
	},
	"/assets/useServerFn-DXiNfRPI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"171-cxdrOO/5V8evtCJ1xshgJ+CwuPA\"",
		"mtime": "2026-12-28T09:34:53.392Z",
		"size": 369,
		"path": "../public/assets/useServerFn-DXiNfRPI.js"
	},
	"/assets/usuarios-Bz38hhIS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cfb-FvXdu4Dwz4Nhsk3h2OSxRJpTQaY\"",
		"mtime": "2026-12-28T09:34:53.392Z",
		"size": 3323,
		"path": "../public/assets/usuarios-Bz38hhIS.js"
	},
	"/assets/wine-barbell-logo.png.asset-7lMEkzX1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"511-frtM091zlm0atQgKWrPjqwUeBdk\"",
		"mtime": "2026-12-28T09:34:53.392Z",
		"size": 1297,
		"path": "../public/assets/wine-barbell-logo.png.asset-7lMEkzX1.js"
	},
	"/assets/wod-DuQo3Dhz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b19-kjmP4424lQYKeXUvVzrtrTKwb3M\"",
		"mtime": "2026-12-28T09:34:53.392Z",
		"size": 2841,
		"path": "../public/assets/wod-DuQo3Dhz.js"
	},
	"/icons/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"570d-4Hn0Qd2BCrsMRe1a3Y3/KMUSqWE\"",
		"mtime": "2026-12-28T09:34:55.506Z",
		"size": 22285,
		"path": "../public/icons/apple-touch-icon.png"
	},
	"/assets/whatsapp-xIOMghOy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7192-EJVycR5k11rPu/NeEYMVO0k6LR8\"",
		"mtime": "2026-12-28T09:34:53.392Z",
		"size": 29074,
		"path": "../public/assets/whatsapp-xIOMghOy.js"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"606c-bCa3d2WO6XcaKvexbZu0U7i5V8w\"",
		"mtime": "2026-12-28T09:34:55.506Z",
		"size": 24684,
		"path": "../public/icons/icon-192.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"1fd2a-YlT5vr+IpepPtCsJCZNKp8SVj2I\"",
		"mtime": "2026-12-28T09:34:55.506Z",
		"size": 130346,
		"path": "../public/icons/icon-512.png"
	},
	"/icons/icon-maskable-512.png": {
		"type": "image/png",
		"etag": "\"15195-ONoWz0Sy3wOXD68FPwR8uBfb3Jo\"",
		"mtime": "2026-12-28T09:34:55.506Z",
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
