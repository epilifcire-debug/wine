// node_modules/.nitro/vite/services/ssr/assets/plano-format-DFjygXP3.js
function itensPlano(value) {
	if (!value) return [];
	const itens = value.replace(/\\r\\n|\\n|\\r/g, "\n").split(/[;\r\n]+/).map((item) => item.replace(/^\s*[•*–—-]+\s*/, "").trim()).filter(Boolean);
	return [...new Set(itens)];
}
function recorrenciaPlano(plano) {
	return plano.tipo === "avulso" ? "Avulso" : "Recorrente";
}
function duracaoPlano(plano) {
	if (plano.tipo === "avulso" || plano.duracao_meses <= 0) return "Acesso avulso";
	return `${plano.duracao_meses} ${plano.duracao_meses === 1 ? "mês" : "meses"}`;
}
var DIAS_SEMANA = [
	{
		value: "1",
		label: "Seg"
	},
	{
		value: "2",
		label: "Ter"
	},
	{
		value: "3",
		label: "Qua"
	},
	{
		value: "4",
		label: "Qui"
	},
	{
		value: "5",
		label: "Sex"
	},
	{
		value: "6",
		label: "Sáb"
	},
	{
		value: "7",
		label: "Dom"
	}
];
function diasPlano(plano) {
	const dias = plano.dias_permitidos ?? [];
	if (dias.length === 0 || dias.length === 7) return "Todos os dias";
	const set = new Set(dias.map(Number));
	return DIAS_SEMANA.filter((d) => set.has(Number(d.value))).map((d) => d.label).join(", ");
}
function diasAcessoLivrePlano(plano) {
	const dias = plano.dias_acesso_livre ?? [];
	if (dias.length === 0) return null;
	const set = new Set(dias.map(Number));
	return DIAS_SEMANA.filter((d) => set.has(Number(d.value))).map((d) => d.label).join(", ");
}
/** Dia de acesso livre (sem reserva) para o plano nesta data? */
function ehDiaAcessoLivre(plano, dataISO) {
	if (!plano) return false;
	const dia = diaIsoSemana(dataISO);
	const livres = (plano.dias_acesso_livre ?? []).map(Number);
	const aulas = (plano.dias_permitidos ?? []).map(Number);
	return livres.includes(dia) && !aulas.includes(dia);
}
/** Dia ISO da semana de uma data AAAA-MM-DD (1 = segunda ... 7 = domingo). */
function diaIsoSemana(dataISO) {
	const d = (/* @__PURE__ */ new Date(`${dataISO.slice(0, 10)}T12:00:00`)).getDay();
	return d === 0 ? 7 : d;
}
function quantidadeAulasPlano(plano) {
	if (plano.tipo === "avulso") return "1 aula";
	if (plano.limite_mensal) return `${plano.limite_mensal} ${plano.limite_mensal === 1 ? "aula" : "aulas"} por mês`;
	if (plano.ilimitado) return "Ilimitada";
	return "Conforme o limite semanal";
}
function limiteSemanalPlano(plano) {
	if (plano.tipo === "avulso") return "Não se aplica";
	if (plano.ilimitado) return "Ilimitado";
	if (!plano.limite_semanal) return "Não definido";
	return `${plano.limite_semanal} ${plano.limite_semanal === 1 ? "aula" : "aulas"} por semana`;
}
export { duracaoPlano as a, limiteSemanalPlano as c, diasPlano as i, quantidadeAulasPlano as l, diaIsoSemana as n, ehDiaAcessoLivre as o, diasAcessoLivrePlano as r, itensPlano as s, DIAS_SEMANA as t, recorrenciaPlano as u };
