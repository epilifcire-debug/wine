import { createFileRoute } from "@tanstack/react-router";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";
import { definirPerfil, listarUsuarios, zerarDuasEtapas, type UsuarioAdmin } from "@/lib/admin-users.functions";
import { RedefinirSenhaButton } from "@/components/RedefinirSenhaButton";
import { maskTelefone } from "@/lib/format";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EmptyState, PageTitle } from "@/components/AppShell";

export const Route = createFileRoute("/_authenticated/admin/usuarios")({
  component: UsuariosAdmin,
  head: () => ({
    meta: [
      { title: "Gestão de usuários — Wine Barbell Club" },
      {
        name: "description",
        content: "Administração: defina os perfis de acesso dos usuários do estúdio.",
      },
      { property: "og:title", content: "Gestão de usuários — Wine Barbell Club" },
      { property: "og:description", content: "Controle de perfis e acessos do Wine Barbell Club." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const PERFIS = ["aluno", "professor", "admin"] as const;

const GRUPOS: { titulo: string; vazio: string; perfis: UsuarioAdmin["perfil"][] }[] = [
  { titulo: "Administradores", vazio: "Nenhum administrador.", perfis: ["admin_master", "admin"] },
  { titulo: "Professores", vazio: "Nenhum professor.", perfis: ["professor"] },
  { titulo: "Alunos", vazio: "Nenhum aluno.", perfis: ["aluno"] },
];

function UsuariosAdmin() {
  const { isAdmin, isAdminMaster, user, loading } = useAuth();
  const qc = useQueryClient();
  const listar = useServerFn(listarUsuarios);
  const definir = useServerFn(definirPerfil);

  const { data: usuarios = [], isLoading } = useQuery<UsuarioAdmin[]>({
    queryKey: ["admin-usuarios"],
    queryFn: () => listar(),
    enabled: isAdmin,
  });

  const alterar = useMutation({
    mutationFn: (v: { userId: string; perfil: (typeof PERFIS)[number] }) => definir({ data: v }),
    onSuccess: () => {
      toast.success("Perfil atualizado.");
      qc.invalidateQueries({ queryKey: ["admin-usuarios"] });
      qc.invalidateQueries({ queryKey: ["admin-alunos"] });
      qc.invalidateQueries({ queryKey: ["admin-contas-sem-ficha"] });
      qc.invalidateQueries({ queryKey: ["admin-relatorio-alunos"] });
    },
    onError: (e: any) => toast.error(e?.message ?? "Não foi possível alterar o perfil."),
  });

  if (loading) return <EmptyState>Verificando permissões…</EmptyState>;
  if (!isAdmin)
    return <EmptyState>Esta área é exclusiva da administração.</EmptyState>;

  return (
    <>
      <PageTitle eyebrow="Administração" title="Usuários" />
      {isLoading ? (
        <EmptyState>Carregando usuários…</EmptyState>
      ) : (
        <div className="space-y-6">
          {GRUPOS.map((g) => {
            const lista = usuarios.filter((u) => g.perfis.includes(u.perfil));
            return (
              <section key={g.titulo}>
                <h2 className="mb-2 font-display text-xl text-foreground">
                  {g.titulo} <span className="text-sm text-muted-foreground">({lista.length})</span>
                </h2>
                {lista.length === 0 ? (
                  <EmptyState>{g.vazio}</EmptyState>
                ) : (
                  <div className="space-y-3">
                    {lista.map((u) => (
            <div key={u.id} className="surface-panel px-4 py-4">
              <p className="font-display text-lg text-foreground">{u.nome}</p>
              <p className="font-mono text-[11px] tracking-wide text-primary">
                {u.codigo_wbc ?? "sem ID"}
              </p>
              {u.username && <p className="text-xs text-foreground">@{u.username}</p>}
              <p className="text-xs text-muted-foreground">{u.email}</p>
              {u.telefone && (
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  {maskTelefone(u.telefone)}
                  <WhatsAppButton telefone={u.telefone} nome={u.nome} />
                </p>
              )}
              <div className="mt-3">
                {u.perfil === "admin_master" ? (
                  <p className="text-sm font-semibold text-primary">Administrador Master</p>
                ) : u.id === user?.id ? (
                  <p className="text-sm font-semibold text-primary">Você · Administrador</p>
                ) : (
                  <Select
                    value={u.perfil}
                    onValueChange={(v) =>
                      alterar.mutate({ userId: u.id, perfil: v as (typeof PERFIS)[number] })
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PERFIS.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p === "aluno" ? "Aluno" : p === "professor" ? "Professor" : "Administrador"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
                {u.perfil !== "admin_master" && u.id !== user?.id && (
                  <div className="mt-2">
                    <RedefinirSenhaButton userId={u.id} nome={u.nome} variante="texto" />
                  </div>
                )}
                {isAdminMaster && u.perfil === "admin" && u.id !== user?.id && (
                  <ZerarDuasEtapasButton userId={u.id} nome={u.nome} />
                )}
              </div>
            </div>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </>
  );
}

/** Celular perdido ou trocado: apaga o Google Authenticator do admin; ele cadastra de novo na próxima entrada. */
function ZerarDuasEtapasButton({ userId, nome }: { userId: string; nome: string }) {
  const zerar = useServerFn(zerarDuasEtapas);
  const m = useMutation({
    mutationFn: () => zerar({ data: { userId } }),
    onSuccess: () => toast.success(`Duas etapas de ${nome} zeradas. Na próxima entrada, cadastra o celular de novo.`),
    onError: (e) => toast.error(e instanceof Error ? e.message : "Não foi possível zerar."),
  });
  return (
    <button
      type="button"
      className="mt-2 text-sm text-muted-foreground underline-offset-4 hover:underline disabled:opacity-50"
      disabled={m.isPending}
      onClick={() => {
        if (window.confirm(`Zerar o Google Authenticator de ${nome}? Use quando a pessoa perdeu ou trocou de celular.`)) m.mutate();
      }}
    >
      {m.isPending ? "Zerando…" : "Zerar duas etapas"}
    </button>
  );
}
