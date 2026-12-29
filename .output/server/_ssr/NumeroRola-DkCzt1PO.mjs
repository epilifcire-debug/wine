import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/NumeroRola-DkCzt1PO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DIGITOS = [
	0,
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
];
/** Número que rola como hodômetro ao aparecer e ao mudar (só CSS; parado com "reduzir movimento"). */
function NumeroRola({ valor, className }) {
	const texto = String(valor);
	const [mostrado, setMostrado] = (0, import_react.useState)(() => texto.replace(/\d/g, "0"));
	(0, import_react.useEffect)(() => {
		const id = requestAnimationFrame(() => setMostrado(texto));
		return () => cancelAnimationFrame(id);
	}, [texto]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `numero-rola ${className ?? ""}`,
		"aria-label": texto,
		role: "text",
		children: [...mostrado].map((ch, i) => /\d/.test(ch) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "numero-rola-casa",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "numero-rola-fita",
				style: { transform: `translateY(-${Number(ch) * 10}%)` },
				children: DIGITOS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: d }, d))
			})
		}, `${mostrado.length}-${i}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			children: ch
		}, `${mostrado.length}-${i}`))
	});
}
export { NumeroRola as t };
