// node_modules/.nitro/vite/services/ssr/assets/format-iArLZJhg.js
function formatDateBR(value) {
	if (!value) return "—";
	let base = value;
	if (/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(value)) {
		const instante = new Date(value);
		if (!Number.isNaN(instante.getTime())) base = dataISOBrasilia(instante);
	}
	const [y, m, d] = base.slice(0, 10).split("-");
	if (!y || !m || !d) return value;
	return `${d}/${m}/${y}`;
}
function formatDateLong(value) {
	if (!value) return "—";
	return (/* @__PURE__ */ new Date(`${value.slice(0, 10)}T12:00:00`)).toLocaleDateString("pt-BR", {
		weekday: "short",
		day: "2-digit",
		month: "short"
	});
}
function formatHora(value) {
	if (!value) return "—";
	return value.slice(0, 5);
}
/** Data de hoje (AAAA-MM-DD) sempre no fuso de Brasília, no navegador ou no servidor. */
function todayISO() {
	return dataISOBrasilia(/* @__PURE__ */ new Date());
}
/** Data (AAAA-MM-DD) de um instante no fuso de Brasília. */
function dataISOBrasilia(instante) {
	return new Intl.DateTimeFormat("en-CA", {
		timeZone: "America/Sao_Paulo",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).format(instante);
}
/** AAAA-MM-DD a partir dos campos locais de uma data (sem passar por UTC). */
function isoLocal(d) {
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function youtubeEmbed(url) {
	if (!url) return null;
	const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/);
	return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}
function saudacao(date = /* @__PURE__ */ new Date()) {
	const min = date.getHours() * 60 + date.getMinutes();
	if (min >= 240 && min <= 720) return "Bom dia";
	if (min > 720 && min <= 1080) return "Boa tarde";
	if (min > 1080) return "Boa noite";
	if (min === 0) return "Boa noite";
	return "Isso é hora?";
}
function firstName(nome) {
	if (!nome) return "Atleta";
	return nome.trim().split(" ")[0];
}
var GENEROS = [
	{
		value: "masculino",
		label: "Masculino"
	},
	{
		value: "feminino",
		label: "Feminino"
	},
	{
		value: "neutro",
		label: "Neutro"
	}
];
/** Forma de tratamento visual dentro do app (apenas a palavra). */
function tratamentoAluno(genero) {
	if (genero === "feminino") return "Aluna";
	if (genero === "neutro") return "Alunxs";
	return "Aluno";
}
/** Máscara (99)99999-9999 aplicada sobre dígitos. */
function maskTelefone(value) {
	const d = (value ?? "").replace(/\D/g, "").slice(0, 11);
	if (d.length === 0) return "";
	if (d.length <= 2) return `(${d}`;
	if (d.length <= 7) return `(${d.slice(0, 2)})${d.slice(2)}`;
	return `(${d.slice(0, 2)})${d.slice(2, 7)}-${d.slice(7)}`;
}
/** DDDs válidos no Brasil. */
var DDDS_VALIDOS = /* @__PURE__ */ new Set([
	11,
	12,
	13,
	14,
	15,
	16,
	17,
	18,
	19,
	21,
	22,
	24,
	27,
	28,
	31,
	32,
	33,
	34,
	35,
	37,
	38,
	41,
	42,
	43,
	44,
	45,
	46,
	47,
	48,
	49,
	51,
	53,
	54,
	55,
	61,
	62,
	63,
	64,
	65,
	66,
	67,
	68,
	69,
	71,
	73,
	74,
	75,
	77,
	79,
	81,
	82,
	83,
	84,
	85,
	86,
	87,
	88,
	89,
	91,
	92,
	93,
	94,
	95,
	96,
	97,
	98,
	99
]);
/** Mensagem de erro do telefone, ou null quando válido/vazio. */
function erroTelefone(value) {
	const d = (value ?? "").replace(/\D/g, "");
	if (d.length === 0) return null;
	if (d.length < 11) return "Telefone incompleto: informe DDD + 9 dígitos.";
	if (!DDDS_VALIDOS.has(Number(d.slice(0, 2)))) return "DDD inválido. Verifique os 2 primeiros dígitos.";
	if (d[2] !== "9") return "Celular deve começar com 9 após o DDD.";
	return null;
}
function telefoneValido(value) {
	return (value ?? "").replace(/\D/g, "").length === 11 && erroTelefone(value) === null;
}
export { formatDateBR as a, isoLocal as c, telefoneValido as d, todayISO as f, firstName as i, maskTelefone as l, youtubeEmbed as m, dataISOBrasilia as n, formatDateLong as o, tratamentoAluno as p, erroTelefone as r, formatHora as s, GENEROS as t, saudacao as u };
