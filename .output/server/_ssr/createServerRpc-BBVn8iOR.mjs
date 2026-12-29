import { i as TSS_SERVER_FUNCTION } from "./server-B7OgH4N-.mjs";
// node_modules/.nitro/vite/services/ssr/assets/createServerRpc-BBVn8iOR.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
export { createServerRpc as t };
