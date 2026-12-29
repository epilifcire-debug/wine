import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type Sessao = { access_token: string; refresh_token: string };

const loginSchema = z.string().trim().min(1, "Informe seu usuário ou e-mail.").max(255);
const codigoSchema = z.string().regex(/^\d{6}$/, "O código tem 6 números.");
const senhaSchema = z.string().min(6, "A senha deve ter pelo menos 6 caracteres.").max(200);

function ipDoPedido() {
  const h = getRequest()?.headers;
  return (h?.get("x-forwarded-for")?.split(",")[0] || h?.get("x-real-ip") || "?").trim();
}

/** Sessão nova com a senha recém-gravada; as sessões de outros aparelhos caem. */
async function entrarEDerrubarOutras(email: string, senha: string): Promise<Sessao> {
  const { createClient } = await import("@supabase/supabase-js");
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { ipReal } = await import("@/lib/ip.server");
  const url = process.env.SUPABASE_URL!;
  const chave = process.env.SUPABASE_PUBLISHABLE_KEY!;
  const fetchChave: typeof fetch = (input, init) => {
    const headers = new Headers(init?.headers);
    if (chave.startsWith("sb_") && headers.get("Authorization") === `Bearer ${chave}`)
      headers.delete("Authorization");
    headers.set("apikey", chave);
    headers.set("x-forwarded-for", ipReal());
    return fetch(input, { ...init, headers });
  };
  const cliente = createClient(url, chave, {
    global: { fetch: fetchChave },
    auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
  });
  const { data, error } = await cliente.auth.signInWithPassword({ email, password: senha });
  if (error || !data.session) throw new Error("Senha salva. Entre com seu usuário e a senha nova.");
  await supabaseAdmin.auth.admin
    .signOut(data.session.access_token, "others")
    .catch(() => undefined);
  return { access_token: data.session.access_token, refresh_token: data.session.refresh_token };
}

/** Pede o código. A resposta é sempre a mesma, exista ou não a conta. */
export const pedirCodigoSenha = createServerFn({ method: "POST" })
  .validator((data) => z.object({ login: loginSchema }).parse(data))
  .handler(async ({ data }) => {
    const srv = await import("@/lib/codigo-senha.server");
    const login = data.login.toLowerCase();
    if (srv.passouDoLimite(`login:${login}`, 3) || srv.passouDoLimite(`ip:${ipDoPedido()}`, 10)) {
      throw new Error("Muitos pedidos de código. Espere uma hora e tente de novo.");
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const conta = await srv.contaPorLogin(supabaseAdmin, login);
    if (conta?.ativa) {
      try {
        const canal = await srv.enviarCodigoSenha(supabaseAdmin, conta.id, conta.user.email);
        console.log(`[codigo-senha] código pedido, canal ${canal}`);
      } catch (e) {
        console.error("[codigo-senha] não enviado:", e instanceof Error ? e.message : e);
      }
    }
    return { ok: true, aviso: srv.AVISO_CODIGO };
  });

/** Confere o código sem gastar (para a animação de acerto/erro). */
export const verificarCodigoSenha = createServerFn({ method: "POST" })
  .validator((data) => z.object({ login: loginSchema, codigo: codigoSchema }).parse(data))
  .handler(async ({ data }) => {
    const srv = await import("@/lib/codigo-senha.server");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await srv.conferirCodigo(supabaseAdmin, data.login, data.codigo);
    return { ok: true };
  });

/** Confere de novo, grava a senha nova, gasta o código e já entra. */
export const confirmarCodigoSenha = createServerFn({ method: "POST" })
  .validator((data) =>
    z.object({ login: loginSchema, codigo: codigoSchema, senha: senhaSchema }).parse(data),
  )
  .handler(async ({ data }): Promise<Sessao> => {
    const srv = await import("@/lib/codigo-senha.server");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { conta, linha } = await srv.conferirCodigo(supabaseAdmin, data.login, data.codigo);
    await supabaseAdmin
      .from("codigos_senha" as never)
      .update({ usado: true } as never)
      .eq("id", linha.id);
    const { error } = await supabaseAdmin.auth.admin.updateUserById(conta.id, {
      password: data.senha,
      app_metadata: { ...conta.user.app_metadata, trocar_senha: false, provisoria_expira_em: null },
    });
    if (error) throw new Error("Não foi possível salvar a senha. Tente de novo.");
    return entrarEDerrubarOutras(conta.user.email!, data.senha);
  });

/** Primeiro acesso com senha provisória: grava a senha escolhida e libera o app. */
export const trocarSenhaProvisoria = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data) => z.object({ senha: senhaSchema }).parse(data))
  .handler(async ({ context, data }): Promise<Sessao> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: conta } = await supabaseAdmin.auth.admin.getUserById(context.userId);
    if (!conta?.user?.email) throw new Error("Conta não encontrada.");
    const meta = conta.user.app_metadata ?? {};
    if (meta.provisoria_expira_em && new Date(meta.provisoria_expira_em) < new Date()) {
      throw new Error(
        "A senha provisória venceu. Use Criar ou recuperar senha ou peça uma nova à administração.",
      );
    }
    const { error } = await supabaseAdmin.auth.admin.updateUserById(context.userId, {
      password: data.senha,
      app_metadata: { ...meta, trocar_senha: false, provisoria_expira_em: null },
    });
    if (error) throw new Error("Não foi possível salvar a senha. Tente de novo.");
    return entrarEDerrubarOutras(conta.user.email, data.senha);
  });
