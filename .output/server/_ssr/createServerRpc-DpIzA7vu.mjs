import { i as TSS_SERVER_FUNCTION } from "./server-D9RRme95.mjs";
// node_modules/.nitro/vite/services/ssr/assets/createServerRpc-DpIzA7vu.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
export { createServerRpc as t };
