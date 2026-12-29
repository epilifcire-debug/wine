import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { emailVisivel } from "@/lib/auth-usuario.functions";

export const ADMIN_MASTER_EMAIL = "epilif.cire@gmail.com";

export type UsuarioAdmin = {
  id: string;
  email: string;
  nome: string;
  telefone: string | null;
  codigo_wbc: string | null;
  username: string | null;
  perfil: "admin_master" | "admin" | "professor" | "aluno";
  status: string;
  criado_em: string;
};

/** True quando a conta-alvo é o Administrador Master (ninguém pode alterá-lo). */
async function alvoEhMaster(userId: string) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data } = await supabaseAdmin.auth.admin.getUserById(userId);
  return (data?.user?.email ?? "").toLowerCase() === ADMIN_MASTER_EMAIL;
}

export const listarUsuarios = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<UsuarioAdmin[]> => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: users, error } = await supabaseAdmin.auth.admin.listUsers({
      page: 1,
      perPage: 1000,
    });
    if (error) throw error;

    const [{ data: roles }, { data: profiles }, { data: alunos }] = await Promise.all([
      supabaseAdmin.from("user_roles").select("user_id, role"),
      supabaseAdmin.from("profiles").select("id, nome, telefone, codigo_wbc, username"),
      supabaseAdmin.from("alunos").select("user_id, nome, telefone, ativo"),
    ]);

    const roleMap = new Map<string, string[]>();
    for (const r of roles ?? []) {
      roleMap.set(r.user_id, [...(roleMap.get(r.user_id) ?? []), String(r.role)]);
    }
    const profMap = new Map((profiles ?? []).map((p) => [p.id, p]));
    const alunoMap = new Map((alunos ?? []).filter((a) => a.user_id).map((a) => [a.user_id!, a]));

    return users.users.map((u) => {
      const email = (u.email ?? "").toLowerCase();
      const rs = roleMap.get(u.id) ?? [];
      const perfil: UsuarioAdmin["perfil"] =
        email === ADMIN_MASTER_EMAIL
          ? "admin_master"
          : rs.includes("admin")
            ? "admin"
            : rs.includes("professor")
              ? "professor"
              : "aluno";
      const p = profMap.get(u.id);
      const a = alunoMap.get(u.id);
      return {
        id: u.id,
        email: emailVisivel(u.email) ?? "Sem e-mail",
        nome: p?.nome || a?.nome || (u.email ?? "").split("@")[0],
        telefone: p?.telefone ?? a?.telefone ?? null,
        codigo_wbc: p?.codigo_wbc ?? null,
        username: (p as any)?.username ?? null,
        perfil,
        status: a?.ativo === false ? "Inativo" : "Ativo",
        criado_em: u.created_at,
      };
    });
  });

export const definirPerfil = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data) =>
    z
      .object({
        userId: z.string().uuid(),
        perfil: z.enum(["aluno", "professor", "admin"]),
      })
      .parse(data),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    if (await alvoEhMaster(data.userId)) {
      throw new Error("O Administrador Master não pode ter o perfil alterado.");
    }
    if (data.userId === context.userId) {
      throw new Error("Você não pode alterar o seu próprio perfil.");
    }

    const { error: delErr } = await supabaseAdmin
      .from("user_roles")
      .delete()
      .eq("user_id", data.userId);
    if (delErr) throw delErr;

    // A ficha nunca é apagada: histórico, reservas e o ID WBC pertencem à pessoa.
    // Ao promover, apenas desativamos a ficha (antes de gravar o novo papel,
    // pois contas administrativas não podem ter ficha ativa).
    await supabaseAdmin
      .from("alunos")
      .update({ ativo: data.perfil === "aluno" })
      .eq("user_id", data.userId);

    const { error: insErr } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: data.userId, role: data.perfil as never });
    if (insErr) throw insErr;

    return { ok: true };
  });

/** Administração (admin ou master) — usada nas listagens administrativas. */
/**
 * Admin com Google Authenticator cadastrado só age com a sessão que passou pelo código (aal2).
 * Vale mesmo antes do SQL v1.28.0: estas rotas usam a chave de serviço, que não passa pelo RLS.
 */
async function exigirSegundaEtapa(context: any) {
  if ((context?.claims as any)?.aal === "aal2") return;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.auth.admin.mfa.listFactors({ userId: context.userId });
  if (error) throw new Error("Não foi possível conferir o acesso. Tente de novo.");
  if (data.factors.some((f) => f.status === "verified")) {
    throw new Error("Confirme o código do Google Authenticator para continuar.");
  }
}

async function assertAdmin(context: any) {
  await exigirSegundaEtapa(context);
  const email = String((context?.claims as any)?.email ?? "").toLowerCase();
  if (email === ADMIN_MASTER_EMAIL) return;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data } = await supabaseAdmin
    .from("user_roles")
    .select("role")
    .eq("user_id", context.userId)
    .eq("role", "admin" as never)
    .maybeSingle();
  if (!data) throw new Error("Acesso restrito à administração.");
}

export type AlunoAdmin = {
  id: string | null;
  user_id: string | null;
  nome: string;
  email: string | null;
  telefone: string | null;
  codigo_wbc: string | null;
  genero: string | null;
  plano_id: string | null;
  ativo: boolean;
  nascimento_mascarado: string | null;
  endereco: string | null;
  contato_emergencia: string | null;
  observacoes: string | null;
  foto_url: string | null;
  created_at: string | null;
};

/**
 * Fonte de verdade da página Alunos: toda conta com papel "aluno" aparece,
 * tenha ou não ficha, plano, reserva ou pagamento (LEFT JOIN com alunos).
 * Fichas ainda sem conta vinculada também continuam listadas.
 */
export const listarAlunos = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<AlunoAdmin[]> => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const [{ data: users, error: uErr }, { data: roles }, { data: profiles }, { data: fichas }] =
      await Promise.all([
        supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 }),
        supabaseAdmin.from("user_roles").select("user_id, role"),
        supabaseAdmin.from("profiles").select("id, nome, telefone, codigo_wbc, username"),
        supabaseAdmin.from("alunos").select("*"),
      ]);
    if (uErr) throw uErr;

    const roleMap = new Map<string, string[]>();
    for (const r of roles ?? []) {
      roleMap.set(r.user_id, [...(roleMap.get(r.user_id) ?? []), String(r.role)]);
    }
    const profMap = new Map((profiles ?? []).map((p) => [p.id, p]));
    const fichaPorUser = new Map(
      (fichas ?? []).filter((a: any) => a.user_id).map((a: any) => [a.user_id as string, a]),
    );

    const lista: AlunoAdmin[] = [];

    for (const u of users.users) {
      const email = (u.email ?? "").toLowerCase();
      const rs = roleMap.get(u.id) ?? [];
      const ehAluno =
        email !== ADMIN_MASTER_EMAIL &&
        !rs.includes("admin") &&
        !rs.includes("admin_master") &&
        !rs.includes("professor");
      if (!ehAluno) continue;
      const p = profMap.get(u.id);
      const a: any = fichaPorUser.get(u.id);
      lista.push({
        id: a?.id ?? null,
        user_id: u.id,
        nome: a?.nome || p?.nome || (u.email ?? "").split("@")[0],
        email: emailVisivel(a?.email) ?? emailVisivel(u.email) ?? null,
        telefone: a?.telefone ?? p?.telefone ?? null,
        codigo_wbc: p?.codigo_wbc ?? a?.codigo_wbc ?? null,
        genero: a?.genero ?? null,
        plano_id: a?.plano_id ?? null,
        ativo: a?.ativo !== false,
        nascimento_mascarado: a?.nascimento_mascarado ?? null,
        endereco: a?.endereco ?? null,
        contato_emergencia: a?.contato_emergencia ?? null,
        observacoes: a?.observacoes ?? null,
        foto_url: a?.foto_url ?? null,
        created_at: a?.created_at ?? u.created_at,
      });
    }

    for (const a of (fichas ?? []) as any[]) {
      if (a.user_id) continue;
      lista.push({
        id: a.id,
        user_id: null,
        nome: a.nome,
        email: emailVisivel(a.email) ?? null,
        telefone: a.telefone ?? null,
        codigo_wbc: a.codigo_wbc ?? null,
        genero: a.genero ?? null,
        plano_id: a.plano_id ?? null,
        ativo: a.ativo !== false,
        nascimento_mascarado: a.nascimento_mascarado ?? null,
        endereco: a.endereco ?? null,
        contato_emergencia: a.contato_emergencia ?? null,
        observacoes: a.observacoes ?? null,
        foto_url: a.foto_url ?? null,
        created_at: a.created_at ?? null,
      });
    }

    return lista.sort((x, y) => x.nome.localeCompare(y.nome, "pt-BR"));
  });

export type ContaSemFicha = { id: string; email: string; nome: string };

export type RelatorioAlunos = {
  total: number;
  semPlano: number;
  semUserId: number;
  contasSemFicha: number;
  duplicidades: number;
};

/** Contas de aluno (não administrativas) que ainda não possuem ficha. */
export const listarContasSemFicha = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<ContaSemFicha[]> => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const [{ data: users, error }, { data: alunos }, { data: roles }] = await Promise.all([
      supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 }),
      supabaseAdmin.from("alunos").select("user_id"),
      supabaseAdmin.from("user_roles").select("user_id, role"),
    ]);
    if (error) throw error;

    const comFicha = new Set((alunos ?? []).map((a) => a.user_id).filter(Boolean) as string[]);
    const admins = new Set(
      (roles ?? [])
        .filter((r) => ["admin", "admin_master", "professor"].includes(String(r.role)))
        .map((r) => r.user_id),
    );

    return users.users
      .filter((u) => !comFicha.has(u.id) && !admins.has(u.id))
      .filter((u) => (u.email ?? "").toLowerCase() !== ADMIN_MASTER_EMAIL)
      .map((u) => ({
        id: u.id,
        email: emailVisivel(u.email) ?? "Sem e-mail",
        nome:
          (u.user_metadata?.nome as string) ||
          (u.user_metadata?.full_name as string) ||
          (u.email ?? "").split("@")[0],
      }));
  });

/** Vincula manualmente uma ficha de aluno a uma conta de acesso. */
export const vincularAlunoConta = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data) =>
    z.object({ alunoId: z.string().uuid(), userId: z.string().uuid() }).parse(data),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: existente } = await supabaseAdmin
      .from("alunos")
      .select("id")
      .eq("user_id", data.userId)
      .maybeSingle();
    if (existente) throw new Error("Esta conta já está vinculada a outra ficha.");

    const { error } = await supabaseAdmin
      .from("alunos")
      .update({ user_id: data.userId })
      .eq("id", data.alunoId)
      .is("user_id", null);
    if (error) throw error;
    return { ok: true };
  });

/** Relatório numérico da base de alunos. */
export const relatorioAlunos = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<RelatorioAlunos> => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const [{ data: users }, { data: alunos }, { data: roles }] = await Promise.all([
      supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 }),
      supabaseAdmin.from("alunos").select("id, user_id, email, telefone, plano_id, ativo"),
      supabaseAdmin.from("user_roles").select("user_id, role"),
    ]);

    const todas = alunos ?? [];
    const comFicha = new Set(todas.map((a) => a.user_id).filter(Boolean) as string[]);
    const admins = new Set(
      (roles ?? [])
        .filter((r) => ["admin", "admin_master", "professor"].includes(String(r.role)))
        .map((r) => r.user_id),
    );
    const emailMaster = (users?.users ?? []).find(
      (u) => (u.email ?? "").toLowerCase() === ADMIN_MASTER_EMAIL,
    )?.id;
    // Fichas de admin e professor não contam como aluno; inativas também ficam de fora.
    const lista = todas.filter(
      (a) =>
        a.ativo !== false &&
        (!a.user_id || (!admins.has(a.user_id) && a.user_id !== emailMaster)),
    );

    const chaves = new Map<string, number>();
    for (const a of lista) {
      const email = (a.email ?? "").trim().toLowerCase();
      const tel = (a.telefone ?? "").replace(/\D/g, "");
      for (const k of [email && `e:${email}`, tel && `t:${tel}`].filter(Boolean) as string[]) {
        chaves.set(k, (chaves.get(k) ?? 0) + 1);
      }
    }

    return {
      total: lista.length,
      semPlano: lista.filter((a) => !a.plano_id).length,
      semUserId: lista.filter((a) => !a.user_id).length,
      contasSemFicha: (users?.users ?? []).filter(
        (u) =>
          !comFicha.has(u.id) &&
          !admins.has(u.id) &&
          (u.email ?? "").toLowerCase() !== ADMIN_MASTER_EMAIL,
      ).length,
      duplicidades: [...chaves.values()].filter((n) => n > 1).length,
    };
  });

/**
 * Admin redefine a senha de uma conta (padrão EFCsys, skill recuperar-senha).
 * Gera uma senha provisória de 6 números, que vale 48 h e obriga a trocar no primeiro acesso.
 * Se a conta tem WhatsApp (bot conectado) ou e-mail, o código vai sozinho e a provisória fica secreta;
 * senão, a provisória volta uma única vez para ser repassada à pessoa, com o motivo.
 * Qualquer admin pode redefinir, exceto a senha do Administrador Master.
 */
export const redefinirSenhaUsuario = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data) => z.object({ userId: z.string().uuid() }).parse(data))
  .handler(async ({ context, data }): Promise<{ senha?: string; motivo?: string; codigoEnviado?: "whatsapp" | "email" }> => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: alvo, error: alvoErr } = await supabaseAdmin.auth.admin.getUserById(data.userId);
    if (alvoErr || !alvo.user) throw new Error("Conta não encontrada.");

    if ((alvo.user.email ?? "").toLowerCase() === ADMIN_MASTER_EMAIL) {
      throw new Error("A senha do Administrador Master só pode ser trocada por ele, no Perfil.");
    }

    const srv = await import("@/lib/codigo-senha.server");
    const senha = srv.gerarProvisoria();
    const { error } = await supabaseAdmin.auth.admin.updateUserById(data.userId, {
      password: senha,
      app_metadata: {
        ...alvo.user.app_metadata,
        trocar_senha: true,
        provisoria_expira_em: new Date(Date.now() + srv.VALIDADE_PROVISORIA_MS).toISOString(),
      },
    });
    if (error) throw new Error("Não foi possível redefinir a senha.");
    try {
      return { codigoEnviado: await srv.enviarCodigoSenha(supabaseAdmin, data.userId, alvo.user.email) };
    } catch (e) {
      return { senha, motivo: e instanceof Error ? e.message : "o código não pôde ser enviado" };
    }
  });

/**
 * Admin Master apaga o Google Authenticator de outro administrador (celular perdido ou trocado).
 * Na próxima entrada, a pessoa cadastra de novo. Ninguém zera o próprio por aqui.
 */
export const zerarDuasEtapas = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data) => z.object({ userId: z.string().uuid() }).parse(data))
  .handler(async ({ context, data }): Promise<{ ok: true }> => {
    await assertAdmin(context);
    if (String((context?.claims as any)?.email ?? "").toLowerCase() !== ADMIN_MASTER_EMAIL) {
      throw new Error("Só o Administrador Master pode zerar as duas etapas.");
    }
    if (data.userId === context.userId) throw new Error("Para trocar o seu celular, fale com o suporte.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: lista, error } = await supabaseAdmin.auth.admin.mfa.listFactors({ userId: data.userId });
    if (error) throw new Error("Não foi possível zerar agora.");
    for (const f of lista.factors) {
      const { error: e } = await supabaseAdmin.auth.admin.mfa.deleteFactor({ id: f.id, userId: data.userId });
      if (e) throw new Error("Não foi possível zerar agora.");
    }
    return { ok: true };
  });
