import { r as __exportAll } from "../_runtime.mjs";
import { t as esm_default } from "../_libs/pg.mjs";
import { createHmac, timingSafeEqual } from "node:crypto";
// node_modules/.nitro/vite/services/ssr/index.js
var ssr_exports = /* @__PURE__ */ __exportAll({
	default: () => server_default,
	t: () => renderErrorPage
});
var lastCapturedError;
var TTL_MS = 5e3;
function record(error) {
	lastCapturedError = {
		error,
		at: Date.now()
	};
}
var CAUSE_DEPTH_LIMIT = 5;
var DESCRIPTION_LENGTH_LIMIT = 8e3;
function describeError(error) {
	const parts = [];
	let current = error;
	for (let depth = 0; depth < CAUSE_DEPTH_LIMIT && current != null; depth++) {
		if (!(current instanceof Error)) {
			parts.push(typeof current === "string" ? current : safeStringify(current));
			break;
		}
		const label = depth === 0 ? "" : "caused by: ";
		const status = describeStatus(current);
		parts.push(`${label}${current.stack ?? `${current.name}: ${current.message}`}${status}`);
		current = current.cause;
	}
	return parts.join("\n").slice(0, DESCRIPTION_LENGTH_LIMIT);
}
function describeStatus(error) {
	const { status, statusCode } = error;
	const value = status ?? statusCode;
	return typeof value === "number" ? ` (status ${value})` : "";
}
function safeStringify(value) {
	try {
		return JSON.stringify(value) ?? String(value);
	} catch {
		return String(value);
	}
}
function isErrorLike(value) {
	return value instanceof Error;
}
var originalConsoleError = console.error.bind(console);
console.error = (...args) => {
	originalConsoleError(...args.map((arg) => {
		if (!isErrorLike(arg)) return arg;
		record(arg);
		return describeError(arg);
	}));
};
if (typeof globalThis.addEventListener === "function") {
	globalThis.addEventListener("error", (event) => record(event.error ?? event));
	globalThis.addEventListener("unhandledrejection", (event) => record(event.reason));
}
function consumeLastCapturedError() {
	if (!lastCapturedError) return void 0;
	if (Date.now() - lastCapturedError.at > TTL_MS) {
		lastCapturedError = void 0;
		return;
	}
	const { error } = lastCapturedError;
	lastCapturedError = void 0;
	return error;
}
function renderErrorPage() {
	return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#0A0A0A" />
    <title>Algo deu errado — Wine Barbell Club</title>
    <style>
      html,body{margin:0;height:100%;background:#0A0A0A;color:#fff;font-family:Inter,system-ui,sans-serif}
      main{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center}
      img{width:120px;height:auto}
      h1{font-size:20px;margin:24px 0 8px}
      p{color:#A3A3A3;font-size:14px;max-width:320px;line-height:1.5;margin:0}
      .acoes{display:flex;gap:8px;margin-top:24px;flex-wrap:wrap;justify-content:center}
      button,a{border-radius:8px;padding:12px 20px;font-size:14px;font-weight:600;text-decoration:none;cursor:pointer;font-family:inherit}
      button{background:#B49B63;color:#0A0A0A;border:0}
      a{background:transparent;color:#B49B63;border:1px solid #B49B63}
      small{margin-top:32px;color:#737373;font-size:12px}
      small a{border:0;padding:0;font-weight:400;color:#B49B63}
    </style>
  </head>
  <body>
    <main>
      <img src="/icons/icon-192.png" alt="Wine Barbell Club" />
      <h1>Esta página não carregou</h1>
      <p>Tivemos um problema do nosso lado. Tente de novo em instantes ou volte para o início.</p>
      <div class="acoes">
        <button type="button" onclick="location.reload()">Tentar novamente</button>
        <a href="/">Início</a>
      </div>
      <small>v2.0.1 · by: <a href="https://www.efcsys.com" target="_blank" rel="noopener">efcsys</a></small>
    </main>
  </body>
</html>`;
}
var REST = () => process.env.WINE_REST ?? "";
var AUTH = () => process.env.WINE_AUTH ?? "";
var SEGREDO = () => process.env.WINE_JWT_SECRET ?? "";
/** IP de quem pediu: o último que o proxy da Shard pôs no X-Forwarded-For (o primeiro o navegador pode inventar). */
function ipReal(req) {
	return (req.headers.get("x-forwarded-for") ?? "").split(",").map((s) => s.trim()).filter(Boolean).at(-1) ?? req.headers.get("x-real-ip") ?? "";
}
async function repassar(req, base, caminho) {
	const url = new URL(req.url);
	const h = new Headers(req.headers);
	for (const k of [
		"host",
		"accept-profile",
		"content-profile",
		"connection",
		"content-length",
		"x-forwarded-host"
	]) h.delete(k);
	h.set("x-forwarded-for", ipReal(req));
	const temCorpo = !["GET", "HEAD"].includes(req.method);
	const r = await fetch(base + caminho + url.search, {
		method: req.method,
		headers: h,
		body: temCorpo ? req.body : void 0,
		duplex: temCorpo ? "half" : void 0,
		redirect: "manual"
	});
	const out = new Headers(r.headers);
	out.delete("content-encoding");
	out.delete("content-length");
	out.delete("transfer-encoding");
	return new Response(r.body, {
		status: r.status,
		headers: out
	});
}
var naoAchado = () => new Response(JSON.stringify({
	code: 404,
	msg: "Not found"
}), {
	status: 404,
	headers: { "content-type": "application/json" }
});
function authPermitida(metodo, caminho, grant) {
	if (caminho === "/token") return metodo === "POST" && [
		"password",
		"refresh_token",
		"id_token"
	].includes(grant ?? "");
	if (caminho === "/user") return metodo === "GET" || metodo === "PUT";
	if (caminho === "/logout") return metodo === "POST";
	if (caminho === "/health" || caminho === "/settings") return metodo === "GET";
	if (caminho === "/factors") return metodo === "POST";
	if (/^\/factors\/[0-9a-f-]{36}$/.test(caminho)) return metodo === "DELETE";
	if (/^\/factors\/[0-9a-f-]{36}\/(challenge|verify)$/.test(caminho)) return metodo === "POST";
	return false;
}
var pool;
function banco() {
	if (!pool) {
		const end = new URL(process.env.DATABASE_URL ?? "");
		end.searchParams.delete("ssl");
		end.searchParams.delete("sslmode");
		pool = new esm_default.Pool({
			connectionString: end.toString(),
			ssl: process.env.DATABASE_SSL === "false" ? false : { rejectUnauthorized: false },
			max: 2,
			idleTimeoutMillis: 3e4,
			statement_timeout: 3e4,
			application_name: "wine-storage"
		});
		pool.on("error", (e) => console.error("[storage] conexão perdida", e.message));
	}
	return pool;
}
function conferirJwt(token) {
	const [h, p, s] = token.split(".");
	if (!h || !p || !s) return null;
	const esperado = createHmac("sha256", SEGREDO()).update(`${h}.${p}`).digest();
	const veio = Buffer.from(s, "base64url");
	if (veio.length !== esperado.length || !timingSafeEqual(veio, esperado)) return null;
	try {
		if (JSON.parse(Buffer.from(h, "base64url").toString()).alg !== "HS256") return null;
		const c = JSON.parse(Buffer.from(p, "base64url").toString());
		if (typeof c.exp === "number" && c.exp * 1e3 < Date.now()) return null;
		return c;
	} catch {
		return null;
	}
}
function claimsDe(req) {
	const a = req.headers.get("authorization") ?? "";
	if (!a.startsWith("Bearer ")) return { role: "wine_anon" };
	return conferirJwt(a.slice(7));
}
var PAPEIS = /* @__PURE__ */ new Set([
	"wine_anon",
	"wine_autenticado",
	"wine_servico"
]);
/** Roda como o papel do token, com as claims na transação: as policies de wine_storage.objects decidem. */
async function comoUsuario(claims, fn) {
	const papel = String(claims.role ?? "");
	if (!PAPEIS.has(papel)) throw Object.assign(/* @__PURE__ */ new Error("papel inválido"), { status: 403 });
	const c = await banco().connect();
	try {
		await c.query("BEGIN");
		await c.query("SELECT set_config('request.jwt.claims', $1, true), set_config('request.jwt.claim.sub', $2, true)", [JSON.stringify(claims), String(claims.sub ?? "")]);
		await c.query(`SET LOCAL ROLE ${papel}`);
		const r = await fn(c);
		await c.query("COMMIT");
		return r;
	} catch (e) {
		await c.query("ROLLBACK").catch(() => {});
		throw e;
	} finally {
		c.release();
	}
}
var json = (status, corpo) => new Response(JSON.stringify(corpo), {
	status,
	headers: {
		"content-type": "application/json",
		"cache-control": "no-store"
	}
});
var erroStorage = (status, message) => json(status, {
	statusCode: String(status),
	error: message,
	message
});
var assinatura = (caminho, exp) => createHmac("sha256", SEGREDO()).update(`arquivo:${caminho}:${exp}`).digest("base64url");
function caminhoValido(bucket, nome) {
	return bucket === "avatars" && nome.length > 0 && nome.length <= 300 && !nome.includes("..") && !nome.startsWith("/");
}
async function storage(req, caminho) {
	const url = new URL(req.url);
	let m = caminho.match(/^\/object\/sign\/([a-z0-9_-]+)\/(.+)$/);
	if (m && req.method === "GET") {
		const [, bucket, nome] = [
			m[0],
			m[1],
			decodeURIComponent(m[2])
		];
		const [expTxt, sig] = (url.searchParams.get("token") ?? "").split(".");
		const exp = Number(expTxt);
		const esperado = assinatura(`${bucket}/${nome}`, exp);
		if (!sig || !Number.isFinite(exp) || exp * 1e3 < Date.now() || sig.length !== esperado.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(esperado))) return erroStorage(400, "Link vencido ou inválido");
		const r = await banco().query("SELECT mime_type, dados FROM wine_storage.objects WHERE bucket_id = $1 AND name = $2", [bucket, nome]);
		if (!r.rowCount) return erroStorage(404, "Arquivo não encontrado");
		return new Response(r.rows[0].dados, { headers: {
			"content-type": r.rows[0].mime_type ?? "application/octet-stream",
			"cache-control": "private, max-age=3600",
			"x-content-type-options": "nosniff"
		} });
	}
	if (m && req.method === "POST") {
		const [bucket, nome] = [m[1], decodeURIComponent(m[2])];
		const claims = claimsDe(req);
		if (!claims) return erroStorage(401, "Sessão inválida");
		if (!caminhoValido(bucket, nome)) return erroStorage(400, "Caminho inválido");
		const { expiresIn } = await req.json().catch(() => ({}));
		const validade = Math.min(Math.max(Number(expiresIn) || 3600, 60), 604800);
		if (!(await comoUsuario(claims, (c) => c.query("SELECT 1 FROM wine_storage.objects WHERE bucket_id = $1 AND name = $2", [bucket, nome]))).rowCount) return erroStorage(404, "Arquivo não encontrado");
		const exp = Math.floor(Date.now() / 1e3) + validade;
		const token = `${exp}.${assinatura(`${bucket}/${nome}`, exp)}`;
		return json(200, { signedURL: `/object/sign/${bucket}/${nome.split("/").map(encodeURIComponent).join("/")}?token=${token}` });
	}
	m = caminho.match(/^\/object\/([a-z0-9_-]+)\/(.+)$/);
	if (m && (req.method === "POST" || req.method === "PUT")) {
		const [bucket, nome] = [m[1], decodeURIComponent(m[2])];
		const claims = claimsDe(req);
		if (!claims || claims.role === "wine_anon") return erroStorage(401, "Entre para enviar arquivos");
		if (!caminhoValido(bucket, nome)) return erroStorage(400, "Caminho inválido");
		const tamanhoDeclarado = Number(req.headers.get("content-length") ?? 0);
		const b = await banco().query("SELECT file_size_limit, allowed_mime_types FROM wine_storage.buckets WHERE id = $1", [bucket]);
		if (!b.rowCount) return erroStorage(404, "Bucket não encontrado");
		const limite = Number(b.rows[0].file_size_limit ?? 5242880);
		if (tamanhoDeclarado > limite + 65536) return erroStorage(413, "Arquivo grande demais");
		let arquivo = null;
		if ((req.headers.get("content-type") ?? "").startsWith("multipart/form-data")) {
			const fd = await req.formData();
			for (const [, v] of fd) if (typeof v !== "string") {
				arquivo = v;
				break;
			}
		} else arquivo = new Blob([await req.arrayBuffer()], { type: req.headers.get("content-type") ?? "" });
		if (!arquivo) return erroStorage(400, "Arquivo ausente");
		if (arquivo.size > limite) return erroStorage(413, "Arquivo grande demais");
		const tipos = b.rows[0].allowed_mime_types;
		const tipo = arquivo.type || "application/octet-stream";
		if (tipos?.length && !tipos.includes(tipo)) return erroStorage(415, "Tipo de arquivo não permitido");
		const dados = Buffer.from(await arquivo.arrayBuffer());
		const upsert = req.method === "PUT" || req.headers.get("x-upsert") === "true";
		try {
			const r = await comoUsuario(claims, (c) => c.query(`INSERT INTO wine_storage.objects (bucket_id, name, owner, owner_id, mime_type, tamanho, dados)
           VALUES ($1, $2, $3, $7, $4, $5, $6)
           ON CONFLICT (bucket_id, name) DO ${upsert ? "UPDATE SET mime_type = excluded.mime_type, tamanho = excluded.tamanho, dados = excluded.dados, updated_at = now()" : "NOTHING"}
           RETURNING id`, [
				bucket,
				nome,
				claims.sub ?? null,
				tipo,
				dados.length,
				dados,
				claims.sub ?? null
			]));
			if (!r.rowCount) return erroStorage(409, "O arquivo já existe");
			return json(200, {
				Key: `${bucket}/${nome}`,
				Id: r.rows[0].id
			});
		} catch (e) {
			if (e.code === "42501") return erroStorage(403, "Sem permissão para enviar este arquivo");
			throw e;
		}
	}
	return erroStorage(404, "Not found");
}
/** Devolve a resposta se o caminho é de /rest/v1, /auth/v1 ou /storage/v1; senão null. */
async function gateway(req) {
	const { pathname, searchParams } = new URL(req.url);
	if (pathname.startsWith("/rest/v1")) {
		if (!REST()) return naoAchado();
		return repassar(req, REST(), pathname.slice(8) || "/");
	}
	if (pathname.startsWith("/auth/v1")) {
		const caminho = pathname.slice(8) || "/";
		if (!AUTH() || !authPermitida(req.method, caminho, searchParams.get("grant_type"))) return naoAchado();
		return repassar(req, AUTH(), caminho);
	}
	if (pathname.startsWith("/storage/v1")) try {
		return await storage(req, pathname.slice(11));
	} catch (e) {
		console.error("[storage]", e.message);
		const s = e.status;
		return erroStorage(s ?? 500, s ? "Sem permissão" : "Erro ao acessar o arquivo");
	}
	return null;
}
var serverEntryPromise;
async function getServerEntry() {
	if (!serverEntryPromise) serverEntryPromise = import("./server-Dn8wGWVa.mjs").then((n) => n.t).then((m) => m.default ?? m);
	return serverEntryPromise;
}
async function normalizeCatastrophicSsrResponse(response) {
	if (response.status < 500) return response;
	if (!(response.headers.get("content-type") ?? "").includes("application/json")) return response;
	const body = await response.clone().text();
	if (!isH3SwallowedErrorBody(body)) return response;
	console.error(consumeLastCapturedError() ?? /* @__PURE__ */ new Error(`h3 swallowed SSR error: ${body}`));
	return new Response(renderErrorPage(), {
		status: 500,
		headers: { "content-type": "text/html; charset=utf-8" }
	});
}
function isH3SwallowedErrorBody(body) {
	try {
		const payload = JSON.parse(body);
		return payload.unhandled === true && payload.message === "HTTPError";
	} catch {
		return false;
	}
}
var SECURITY_HEADERS = {
	"Strict-Transport-Security": "max-age=31536000; includeSubDomains",
	"X-Frame-Options": "DENY",
	"X-Content-Type-Options": "nosniff",
	"Referrer-Policy": "strict-origin-when-cross-origin",
	"Permissions-Policy": "camera=(self), microphone=(), geolocation=()",
	"Content-Security-Policy": "frame-ancestors 'none'; object-src 'none'; base-uri 'self'"
};
function withSecurityHeaders(response) {
	const headers = new Headers(response.headers);
	for (const [name, value] of Object.entries(SECURITY_HEADERS)) if (!headers.has(name)) headers.set(name, value);
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
}
var server_default = { async fetch(request, env, ctx) {
	try {
		const portao = await gateway(request);
		if (portao) return withSecurityHeaders(portao);
		return withSecurityHeaders(await normalizeCatastrophicSsrResponse(await (await getServerEntry()).fetch(request, env, ctx)));
	} catch (error) {
		console.error(error);
		return withSecurityHeaders(new Response(renderErrorPage(), {
			status: 500,
			headers: { "content-type": "text/html; charset=utf-8" }
		}));
	}
} };
export { server_default as default, ssr_exports as n, renderErrorPage as t };
