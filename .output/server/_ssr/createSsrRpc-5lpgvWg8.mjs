import { a as getServerFnById, i as TSS_SERVER_FUNCTION } from "./server-B7OgH4N-.mjs";
// node_modules/.nitro/vite/services/ssr/assets/createSsrRpc-5lpgvWg8.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
export { createSsrRpc as t };
