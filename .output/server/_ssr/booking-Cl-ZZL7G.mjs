import { _ as aulasNoMes, g as aulasNaSemana } from "./router-D7dXjI5J.mjs";
import { i as diasPlano, n as diaIsoSemana, o as ehDiaAcessoLivre } from "./plano-format-DFjygXP3.mjs";
import { a as formatDateBR } from "./format-iArLZJhg.mjs";
// node_modules/.nitro/vite/services/ssr/assets/booking-Cl-ZZL7G.js
var MSG_CLASS_ALREADY_STARTED = "Esta aula já começou ou já passou. Escolha outro horário.";
var MSG_CANCEL_NOT_ALLOWED = "Esta aula não pode mais ser cancelada: ela já começou ou já tem presença registrada.";
function msgPlanoVenceAntes(vencimento) {
	return vencimento ? `Seu plano vence em ${formatDateBR(vencimento)}, antes da data desta aula. Renove seu plano para reservar.` : "Seu plano vence antes da data desta aula. Renove seu plano para reservar.";
}
var MSG_NO_PLAN = "Você ainda não possui um plano ativo. Escolha um plano para poder reservar suas aulas.";
var MSG_PLAN_EXPIRED = "Seu plano está vencido. Renove seu plano para voltar a reservar aulas.";
var MSG_BEM_VINDO = "Bem-vindo ao Wine Barbell Club! Escolha seu plano para começar a reservar seus treinos.";
var MSG_DUPLICATE_BOOKING = "Você já tem uma reserva confirmada neste mesmo dia e horário.";
var MSG_CLASS_FULL = "Esta turma já está lotada. Escolha outro horário.";
var MSG_CLASS_CANCELLED = "Esta aula foi cancelada pelo estúdio.";
function msgLimiteSemanal(limite) {
	if (!limite) return "Seu plano não permite mais aulas nesta semana. Para realizar mais aulas, faça upgrade do seu plano ou use um Day Use.";
	return `Seu plano permite até ${limite} aula${limite === 1 ? "" : "s"} por semana. Para realizar mais aulas, faça upgrade do seu plano ou use um Day Use.`;
}
function msgLimiteMensal(limite) {
	if (!limite) return "Seu plano não permite mais aulas neste mês. Para realizar mais aulas, faça upgrade do seu plano ou use um Day Use.";
	return `Seu plano permite até ${limite} aula${limite === 1 ? "" : "s"} por mês. Para realizar mais aulas, faça upgrade do seu plano ou use um Day Use.`;
}
function msgDiaNaoPermitido(plano) {
	const dias = plano ? diasPlano(plano) : "";
	return `Seu plano não libera aulas neste dia${dias ? ` (dias liberados: ${dias})` : ""}. Escolha outra data, faça upgrade do seu plano ou use um Day Use.`;
}
var MSG_ACESSO_LIVRE = "Neste dia seu plano tem acesso livre ao studio para treino de força, sem reserva de aula. É só chegar e treinar.";
var MSG_TURMA_NAO_PERMITIDA = "Seu plano não libera esta turma. Escolha uma turma incluída no seu plano, faça upgrade ou use um Day Use.";
/** Regra central: o aluno pode reservar uma aula? */
function canBookClass(input) {
	const { aluno, plano, contratoVigente = false, vencimento = null, reservas = [], base = /* @__PURE__ */ new Date(), dayUsesDisponiveis = 0, horario, ocupadas } = input;
	if (!aluno?.id) return {
		allowed: false,
		reason: "NOT_AUTHENTICATED"
	};
	const confirmadas = reservas.filter((r) => r.status === "confirmada");
	if (horario) {
		if (horario.cancelada) return {
			allowed: false,
			reason: "CLASS_CANCELLED"
		};
		if (horario.data && horario.horario) {
			const inicio = /* @__PURE__ */ new Date(`${horario.data.slice(0, 10)}T${horario.horario.slice(0, 5)}:00-03:00`);
			if (!Number.isNaN(inicio.getTime()) && inicio.getTime() <= base.getTime()) return {
				allowed: false,
				reason: "CLASS_ALREADY_STARTED"
			};
		}
		if (confirmadas.some((r) => r.horario_id === horario.id || r.horarios && r.horarios.data === horario.data && r.horarios.horario === horario.horario && !r.horarios.cancelada)) return {
			allowed: false,
			reason: "DUPLICATE_BOOKING"
		};
		if (typeof horario.limite_vagas === "number" && typeof ocupadas === "number" && ocupadas >= horario.limite_vagas) return {
			allowed: false,
			reason: "CLASS_FULL"
		};
	}
	if (!Boolean(aluno.plano_id && plano && plano.ativo === true && contratoVigente)) {
		if (dayUsesDisponiveis > 0) return {
			allowed: true,
			usaDayUse: true
		};
		return {
			allowed: false,
			reason: "NO_PLAN"
		};
	}
	const bloqueio = (reason, extra = {}) => dayUsesDisponiveis > 0 ? {
		allowed: true,
		usaDayUse: true,
		...extra
	} : {
		allowed: false,
		reason,
		...extra
	};
	const dataAula = horario?.data;
	if (dataAula && vencimento && dataAula.slice(0, 10) > vencimento) return bloqueio("PLAN_EXPIRED");
	if (dataAula && ehDiaAcessoLivre(plano, dataAula)) return bloqueio("FREE_ACCESS_DAY");
	const dias = plano?.dias_permitidos ?? [];
	if (dataAula && dias.length > 0 && !dias.map(Number).includes(diaIsoSemana(dataAula))) return bloqueio("DAY_NOT_ALLOWED");
	const turmas = plano?.modalidades_permitidas ?? [];
	if (horario?.modalidade_id && turmas.length > 0 && !turmas.includes(horario.modalidade_id)) return bloqueio("CLASS_NOT_ALLOWED");
	if (plano?.ilimitado) return {
		allowed: true,
		limite: null
	};
	const baseAula = dataAula ? /* @__PURE__ */ new Date(`${dataAula.slice(0, 10)}T12:00:00`) : base;
	const limite = plano?.limite_semanal ?? null;
	if (limite != null) {
		const usadas = aulasNaSemana(confirmadas, baseAula);
		if (usadas >= limite) return bloqueio("WEEKLY_LIMIT_REACHED", {
			limite,
			usadas
		});
	}
	const limiteMes = plano?.limite_mensal ?? null;
	if (limiteMes != null) {
		const usadasMes = aulasNoMes(confirmadas, baseAula);
		if (usadasMes >= limiteMes) return bloqueio("MONTHLY_LIMIT_REACHED", {
			limite: limiteMes,
			usadas: usadasMes
		});
	}
	return {
		allowed: true,
		limite
	};
}
/** Converte erros do banco (triggers) em motivos conhecidos. */
function reasonFromError(message) {
	const msg = message ?? "";
	if (/PLAN_EXPIRED|PLAN_NOT_STARTED|vencido/i.test(msg)) return "PLAN_EXPIRED";
	if (/CLASS_ALREADY_STARTED/i.test(msg)) return "CLASS_ALREADY_STARTED";
	if (/CANCEL_NOT_ALLOWED/i.test(msg)) return "CANCEL_NOT_ALLOWED";
	if (/DUPLICATE_TIME_SLOT/i.test(msg)) return "DUPLICATE_BOOKING";
	if (/NO_ACTIVE_PLAN/i.test(msg)) return "NO_PLAN";
	if (/WEEKLY_PLAN_LIMIT_REACHED|limite semanal/i.test(msg)) return "WEEKLY_LIMIT_REACHED";
	if (/MONTHLY_PLAN_LIMIT_REACHED/i.test(msg)) return "MONTHLY_LIMIT_REACHED";
	if (/PLAN_FREE_ACCESS_DAY/i.test(msg)) return "FREE_ACCESS_DAY";
	if (/PLAN_DAY_NOT_ALLOWED/i.test(msg)) return "DAY_NOT_ALLOWED";
	if (/PLAN_CLASS_NOT_ALLOWED/i.test(msg)) return "CLASS_NOT_ALLOWED";
	return null;
}
export { MSG_CLASS_CANCELLED as a, MSG_NO_PLAN as c, canBookClass as d, msgDiaNaoPermitido as f, reasonFromError as g, msgPlanoVenceAntes as h, MSG_CLASS_ALREADY_STARTED as i, MSG_PLAN_EXPIRED as l, msgLimiteSemanal as m, MSG_BEM_VINDO as n, MSG_CLASS_FULL as o, msgLimiteMensal as p, MSG_CANCEL_NOT_ALLOWED as r, MSG_DUPLICATE_BOOKING as s, MSG_ACESSO_LIVRE as t, MSG_TURMA_NAO_PERMITIDA as u };
