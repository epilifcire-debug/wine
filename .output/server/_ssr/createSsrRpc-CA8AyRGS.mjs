import { a as getServerFnById, i as TSS_SERVER_FUNCTION } from "./server-C6T9PmcU.mjs";
// node_modules/.nitro/vite/services/ssr/assets/createSsrRpc-CA8AyRGS.js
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
