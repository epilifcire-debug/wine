// Recuperar senha por código de 6 números (padrão EFCsys, skill recuperar-senha). Só roda no servidor.
// No banco fica só o HMAC do código. O código em si só existe na resposta ao bot (fila em memória) ou no e-mail.
import crypto from "node:crypto";

export const VALIDADE_CODIGO_MS = 10 * 60e3;
export const MAX_TENTATIVAS = 5;
export const VALIDADE_PROVISORIA_MS = 48 * 3600e3;
export const AVISO_CODIGO =
  "Se a conta tiver WhatsApp ou e-mail cadastrado, o código chega em instantes.";

function segredo() {
  // SEGREDO_CODIGO no .env; sem ele, usa a chave de serviço (também só do servidor) para não quebrar.
  const s = process.env.SEGREDO_CODIGO || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!s) throw new Error("SEGREDO_CODIGO não configurado.");
  return s;
}

export const gerarCodigo = () => String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
export const gerarProvisoria = gerarCodigo; // senha provisória também é de 6 números (padrão EFCsys)
export const hashCodigo = (id: string, codigo: string) =>
  crypto.createHmac("sha256", segredo()).update(`${id}:${codigo}`).digest("hex");
export const iguais = (a: string, b: string) =>
  a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

// ---------------------------------------------------------------- limites por hora (memória do processo)
// shortcut: contagem em memória vale para uma instância só (a Shard roda uma); com várias, mover para o banco.
const g = globalThis as unknown as {
  __wbcLimites?: Map<string, number[]>;
  __wbcFilaCodigos?: Map<string, PendenteWhatsapp>;
  __wbcBotVistoEm?: number;
};
const limites = (g.__wbcLimites ??= new Map<string, number[]>());

/** Conta um pedido e diz se passou do limite na janela. */
export function passouDoLimite(chave: string, max: number, janelaMs = 3600e3) {
  const agora = Date.now();
  const lista = (limites.get(chave) ?? []).filter((t) => agora - t < janelaMs);
  if (lista.length >= max) {
    limites.set(chave, lista);
    return true;
  }
  lista.push(agora);
  limites.set(chave, lista);
  return false;
}

// ---------------------------------------------------------------- fila do bot (memória, nunca no banco)
// O bot do Wine busca as mensagens no app (não recebe chamadas), então o código espera aqui até ele buscar.
// shortcut: fila em memória some se o app reiniciar (a pessoa pede outro código); vale para uma instância só.
export type PendenteWhatsapp = { telefone: string; texto: string; codigo: string; expira: number };
const fila = (g.__wbcFilaCodigos ??= new Map<string, PendenteWhatsapp>());

function limparFila() {
  const agora = Date.now();
  for (const [id, p] of fila) if (p.expira <= agora) fila.delete(id);
}

export function textoWhatsapp(codigo: string) {
  return [
    "*Wine Barbell Club*",
    `Seu código é *${codigo}*`,
    "Vale 10 minutos. Não passe para ninguém.",
    "Digite no app, em *Criar ou recuperar senha*.",
    "Se não foi você que pediu, ignore esta mensagem.",
  ].join("\n");
}

export function enfileirarWhatsapp(telefone: string, codigo: string) {
  limparFila();
  for (const [id, p] of fila) if (p.telefone === telefone) fila.delete(id); // só o último código vale
  fila.set(crypto.randomUUID(), {
    telefone,
    codigo,
    texto: textoWhatsapp(codigo),
    expira: Date.now() + VALIDADE_CODIGO_MS,
  });
}

/** O bot buscou a fila há pouco? Sem isso o código ficaria parado (bot antigo ou fora do ar). */
export const botBuscandoCodigos = () => Date.now() - (g.__wbcBotVistoEm ?? 0) < 2 * 60e3;

export function pendentesWhatsapp() {
  g.__wbcBotVistoEm = Date.now();
  limparFila();
  return [...fila].map(([id, p]) => ({
    id,
    telefone: p.telefone,
    codigo: p.codigo,
    texto: p.texto,
  }));
}

export const marcarWhatsappEnviado = (id: string) => fila.delete(id);

// ---------------------------------------------------------------- e-mail (só se configurado)
export function emailConfigurado() {
  return Boolean(process.env.EMAIL_API_KEY && process.env.EMAIL_REMETENTE);
}

/** Envia pela API da Resend (EMAIL_PROVEDOR=resend). Sem variáveis, lança erro e quem chamou só registra no log. */
export async function enviarEmailCodigo(para: string, codigo: string) {
  if (!emailConfigurado()) throw new Error("e-mail não configurado");
  const texto = `Seu código do Wine Barbell Club é ${codigo}.\nVale 10 minutos. Não passe para ninguém.\nDigite no app, em "Criar ou recuperar senha".\nSe não foi você que pediu, ignore este e-mail.`;
  const html = `<div style="background:#0A0A0A;padding:32px 16px;font-family:Inter,Arial,sans-serif;color:#fff;text-align:center">
<img src="https://winebarbellclub.efcsys.com/logo.png" alt="Wine Barbell Club" width="96" style="display:block;margin:0 auto 16px">
<p style="margin:0 0 8px;color:#CDBC98;letter-spacing:.2em;font-size:12px;text-transform:uppercase">Seu código</p>
<p style="margin:0 0 16px;font-size:40px;font-weight:700;letter-spacing:.3em;color:#B49B63">${codigo}</p>
<p style="margin:0 0 6px;font-size:14px">Vale 10 minutos. Não passe para ninguém.</p>
<p style="margin:0 0 6px;font-size:14px">Digite no app, em <b>Criar ou recuperar senha</b>.</p>
<p style="margin:16px 0 0;font-size:12px;color:#A3A3A3">Se não foi você que pediu, ignore este e-mail.</p></div>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.EMAIL_API_KEY}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.EMAIL_REMETENTE,
      to: [para],
      subject: `Seu código do Wine Barbell Club: ${codigo}`,
      text: texto,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!r.ok) throw new Error(`e-mail respondeu ${r.status}`);
}

// ---------------------------------------------------------------- conta
type Admin = typeof import("@/integrations/supabase/client.server").supabaseAdmin;

/** Acha a conta pelo nome de usuário ou e-mail. Devolve null se não existir (quem chama responde igual). */
export async function contaPorLogin(supabaseAdmin: Admin, login: string) {
  const l = login.trim().toLowerCase();
  let id: string | null = null;
  if (l.includes("@")) {
    // shortcut: busca na lista de contas (até 1000); passar disso, trocar por consulta direta no banco.
    const { data } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 });
    id = data?.users.find((u) => (u.email ?? "").toLowerCase() === l)?.id ?? null;
  } else {
    const { data } = await supabaseAdmin
      .from("profiles")
      .select("id")
      .ilike(
        "username",
        l.replace(/[\\%_]/g, (c) => `\\${c}`),
      )
      .maybeSingle();
    id = data?.id ?? null;
  }
  if (!id) return null;
  const { data: conta } = await supabaseAdmin.auth.admin.getUserById(id);
  if (!conta?.user) return null;
  const banida = conta.user.banned_until && new Date(conta.user.banned_until) > new Date();
  return { id, user: conta.user, ativa: !banida };
}

async function telefoneDaConta(supabaseAdmin: Admin, id: string) {
  const [{ data: p }, { data: a }] = await Promise.all([
    supabaseAdmin.from("profiles").select("telefone").eq("id", id).maybeSingle(),
    supabaseAdmin.from("alunos").select("telefone").eq("user_id", id).maybeSingle(),
  ]);
  const t = (p?.telefone || a?.telefone || "").trim();
  return t.replace(/\D/g, "").length >= 10 ? t : null;
}

async function botConectado(supabaseAdmin: Admin) {
  const { data } = await supabaseAdmin
    .from("whatsapp_bot_status" as never)
    .select("estado")
    .eq("id", 1)
    .maybeSingle();
  return (data as { estado?: string } | null)?.estado === "conectado";
}

export type Canal = "whatsapp" | "email";

/**
 * Gera o código (só o último vale), grava o HMAC e manda: WhatsApp se a conta tem número e o bot está
 * conectado; senão o e-mail cadastrado. Lança erro com o motivo em palavras simples se não houver canal.
 */
export async function enviarCodigoSenha(
  supabaseAdmin: Admin,
  id: string,
  email?: string | null,
): Promise<Canal> {
  const [telefone, conectado] = await Promise.all([
    telefoneDaConta(supabaseAdmin, id),
    botConectado(supabaseAdmin),
  ]);
  // contas sem e-mail usam o domínio interno DOMINIO_SEM_EMAIL (auth-usuario.functions), que nunca recebe nada
  const emailReal = email && !email.toLowerCase().endsWith("@sem-email.wbc.invalid") ? email : null;
  const zapOk = conectado && botBuscandoCodigos();
  const canal: Canal | null =
    telefone && zapOk ? "whatsapp" : emailReal && emailConfigurado() ? "email" : null;
  if (!canal) {
    throw new Error(
      telefone && !conectado
        ? "o WhatsApp do bot está desconectado"
        : telefone && !zapOk
          ? "o bot ainda não busca os códigos no app"
          : emailReal
            ? "o envio por e-mail não está configurado"
            : "a conta não tem WhatsApp nem e-mail",
    );
  }

  const codigo = gerarCodigo();
  await supabaseAdmin
    .from("codigos_senha" as never)
    .update({ usado: true } as never)
    .eq("profile_id", id)
    .eq("usado", false);
  const { error } = await supabaseAdmin.from("codigos_senha" as never).insert({
    profile_id: id,
    codigo_hash: hashCodigo(id, codigo),
    expira_em: new Date(Date.now() + VALIDADE_CODIGO_MS).toISOString(),
  } as never);
  if (error) throw new Error("não foi possível gravar o código");

  if (canal === "whatsapp") enfileirarWhatsapp(telefone!, codigo);
  else await enviarEmailCodigo(emailReal!, codigo);
  return canal;
}

type LinhaCodigo = { id: number; codigo_hash: string; expira_em: string; tentativas: number };

/** Confere sem gastar o código. Erro conta tentativa; 5 erros e o código morre. */
export async function conferirCodigo(supabaseAdmin: Admin, login: string, codigo: string) {
  if (!/^\d{6}$/.test(codigo)) throw new Error("O código tem 6 números.");
  const conta = await contaPorLogin(supabaseAdmin, login);
  const { data } = conta?.ativa
    ? await supabaseAdmin
        .from("codigos_senha" as never)
        .select("id, codigo_hash, expira_em, tentativas")
        .eq("profile_id", conta.id)
        .eq("usado", false)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle()
    : { data: null };
  const c = data as LinhaCodigo | null;
  if (!conta || !c || new Date(c.expira_em) < new Date() || c.tentativas >= MAX_TENTATIVAS) {
    throw new Error("Código vencido ou inválido. Peça um novo.");
  }
  if (!iguais(c.codigo_hash, hashCodigo(conta.id, codigo))) {
    const tentativas = c.tentativas + 1;
    await supabaseAdmin
      .from("codigos_senha" as never)
      .update({ tentativas, usado: tentativas >= MAX_TENTATIVAS } as never)
      .eq("id", c.id);
    throw new Error(
      tentativas >= MAX_TENTATIVAS
        ? "Código errado 5 vezes. Peça um novo."
        : "Código errado. Confira e tente de novo.",
    );
  }
  return { conta, linha: c };
}
