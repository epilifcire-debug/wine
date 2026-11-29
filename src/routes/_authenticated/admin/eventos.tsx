import { createFileRoute } from "@tanstack/react-router";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Eye, EyeOff, Pencil, Plus, Trash2, Users, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { fetchEventos, fetchEventosOcupacao, qk, type Evento } from "@/lib/queries";
import { formatDateBR, formatHora, maskTelefone, todayISO } from "@/lib/format";
import { AdminGuard } from "@/components/AdminGuard";
import { EmptyState, PageTitle } from "@/components/AppShell";
import { EventoImagem } from "@/routes/_authenticated/eventos";
import { RecordDialog, type FieldSpec } from "@/components/RecordDialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/_authenticated/admin/eventos")({
  component: () => (
    <AdminGuard>
      <AdminEventos />
    </AdminGuard>
  ),
  head: () => ({
    meta: [
      { title: "Gestão de eventos — Wine Barbell Club" },
      {
        name: "description",
        content: "Crie, publique e edite os eventos do estúdio Wine Barbell Club.",
      },
      { property: "og:title", content: "Gestão de eventos — Wine Barbell Club" },
      { property: "og:description", content: "Administração dos eventos do estúdio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const campos: FieldSpec[] = [
  { name: "titulo", label: "Título", required: true, maxLength: 120 },
  { name: "imagem_url", label: "Imagem do evento", type: "image" },
  { name: "data", label: "Data", type: "date", required: true },
  { name: "horario", label: "Horário", type: "time" },
  { name: "local", label: "Local", maxLength: 160 },
  {
    name: "limite_vagas",
    label: "Limite de vagas",
    type: "number",
    required: true,
    hint: "Quantos alunos podem se inscrever neste evento.",
  },
  {
    name: "inscricoes_abertas",
    label: "Inscrições",
    type: "select",
    options: [
      { value: "sim", label: "Abertas" },
      { value: "nao", label: "Encerradas" },
    ],
  },
  { name: "descricao", label: "Descrição", type: "textarea" },
  { name: "informacoes", label: "Informações adicionais", type: "textarea" },
];

function AdminEventos() {
  const qc = useQueryClient();
  const { data = [], isLoading } = useQuery({ queryKey: qk.eventos, queryFn: fetchEventos });
  const { data: ocupacao } = useQuery({ queryKey: qk.eventosOcupacao, queryFn: fetchEventosOcupacao });
  const hoje = todayISO();

  const salvar = useMutation({
    mutationFn: async ({ id, values }: { id?: string; values: Record<string, any> }) => {
      const payload = {
        titulo: values.titulo,
        imagem_url: values.imagem_url || null,
        data: values.data,
        horario: values.horario || null,
        local: values.local || null,
        descricao: values.descricao || null,
        informacoes: values.informacoes || null,
        limite_vagas: Math.max(1, Number(values.limite_vagas) || 1),
        inscricoes_abertas: values.inscricoes_abertas !== "nao",
      };
      const { error } = id
        ? await supabase.from("eventos").update(payload as never).eq("id", id)
        : await supabase.from("eventos").insert(payload as never);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Evento salvo.");
      qc.invalidateQueries({ queryKey: qk.eventos });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const publicar = useMutation({
    mutationFn: async ({ id, publicado }: { id: string; publicado: boolean }) => {
      const { error } = await supabase
        .from("eventos")
        .update({ publicado } as never)
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: (_d, v) => {
      toast.success(v.publicado ? "Evento publicado." : "Evento despublicado.");
      qc.invalidateQueries({ queryKey: qk.eventos });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const excluir = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("eventos").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Evento removido.");
      qc.invalidateQueries({ queryKey: qk.eventos });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  function initialDe(e: Evento) {
    return {
      titulo: e.titulo,
      imagem_url: e.imagem_url ?? "",
      data: e.data?.slice(0, 10) ?? "",
      horario: e.horario?.slice(0, 5) ?? "",
      local: e.local ?? "",
      descricao: e.descricao ?? "",
      informacoes: e.informacoes ?? "",
      limite_vagas: e.limite_vagas ?? "",
      inscricoes_abertas: e.inscricoes_abertas === false ? "nao" : "sim",
    };
  }

  return (
    <div>
      <PageTitle
        eyebrow="Administração"
        title="Eventos"
        action={
          <RecordDialog
            title="Novo evento"
            fields={campos}
            initial={{ limite_vagas: 20, inscricoes_abertas: "sim" }}
            trigger={
              <Button size="sm">
                <Plus className="size-4" /> Novo
              </Button>
            }
            onSubmit={(values) => salvar.mutateAsync({ values })}
          />
        }
      />

      {isLoading ? (
        <EmptyState>Carregando…</EmptyState>
      ) : data.length === 0 ? (
        <EmptyState>Nenhum evento cadastrado.</EmptyState>
      ) : (
        <div className="space-y-3">
          {data.map((e) => (
            <article key={e.id} className="surface-panel overflow-hidden">
              <EventoImagem path={e.imagem_url} alt={`Imagem do evento ${e.titulo}`} />
              <div className="flex items-start gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="font-display text-xl leading-none text-gold-gradient">{e.titulo}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatDateBR(e.data)}
                    {e.horario ? ` · ${formatHora(e.horario)}` : ""}
                    {e.local ? ` · ${e.local}` : ""}
                  </p>
                  <div className="mt-1.5 flex gap-2 text-[10px] font-medium tracking-wide uppercase">
                    <span className={e.publicado ? "text-primary" : "text-muted-foreground"}>
                      {e.publicado ? "Publicado" : "Rascunho"}
                    </span>
                    <span className="text-muted-foreground">
                      {e.data >= hoje ? "Próximo" : "Anterior"}
                    </span>
                    {e.inscricoes_abertas === false && (
                      <span className="text-muted-foreground">Inscrições encerradas</span>
                    )}
                  </div>
                  <InscritosDialog
                    evento={e}
                    inscritos={ocupacao?.get(e.id) ?? 0}
                  />
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={e.publicado ? "Despublicar" : "Publicar"}
                    onClick={() => publicar.mutate({ id: e.id, publicado: !e.publicado })}
                  >
                    {e.publicado ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </Button>
                  <RecordDialog
                    title="Editar evento"
                    fields={campos}
                    initial={initialDe(e)}
                    trigger={
                      <Button size="icon" variant="ghost" aria-label="Editar">
                        <Pencil className="size-4" />
                      </Button>
                    }
                    onSubmit={(values) => salvar.mutateAsync({ id: e.id, values })}
                  />
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button size="icon" variant="ghost" aria-label="Excluir">
                        <Trash2 className="size-4 text-destructive" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Excluir {e.titulo}?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Esta ação não pode ser desfeita.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction onClick={() => excluir.mutate(e.id)}>
                          Excluir
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

type Inscrito = {
  id: string;
  created_at: string;
  alunos: { nome: string; telefone: string | null; codigo_wbc: string | null } | null;
};

/** Contador de vagas + lista de inscritos (o admin pode remover uma inscrição). */
function InscritosDialog({ evento, inscritos }: { evento: Evento; inscritos: number }) {
  const qc = useQueryClient();
  const { data = [], isLoading } = useQuery({
    queryKey: ["evento-inscritos", evento.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("evento_inscricoes" as never)
        .select("id, created_at, alunos(nome, telefone, codigo_wbc)")
        .eq("evento_id", evento.id)
        .eq("status", "confirmada")
        .order("created_at", { ascending: true });
      if (error) throw error;
      return (data ?? []) as unknown as Inscrito[];
    },
  });
  const remover = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("evento_inscricoes" as never)
        .update({ status: "cancelada" } as never)
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Inscrição removida.");
      qc.invalidateQueries({ queryKey: ["evento-inscritos", evento.id] });
      qc.invalidateQueries({ queryKey: qk.eventosOcupacao });
    },
    onError: () => toast.error("Não foi possível remover a inscrição."),
  });

  const limite = evento.limite_vagas ?? null;
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="mt-2 flex items-center gap-1.5 text-xs text-primary underline-offset-2 hover:underline"
        >
          <Users className="size-3.5" />
          {limite != null ? `${inscritos}/${limite} inscritos` : `${inscritos} inscritos · sem limite`}
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Inscritos · {evento.titulo}</DialogTitle>
          <DialogDescription>
            {limite != null
              ? `${inscritos} de ${limite} vagas preenchidas.`
              : `${inscritos} inscritos. Defina um limite de vagas em Editar.`}
          </DialogDescription>
        </DialogHeader>
        {isLoading ? (
          <p className="text-sm text-muted-foreground">Carregando…</p>
        ) : data.length === 0 ? (
          <p className="text-sm text-muted-foreground">Ninguém inscrito ainda.</p>
        ) : (
          <ol className="space-y-2">
            {data.map((i, n) => (
              <li key={i.id} className="flex items-center gap-3 rounded-md border border-border px-3 py-2">
                <span className="w-6 text-right font-mono text-xs text-muted-foreground">{n + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-foreground">{i.alunos?.nome ?? "Aluno"}</p>
                  <p className="text-xs text-muted-foreground">
                    {i.alunos?.codigo_wbc ?? "sem ID"}
                    {i.alunos?.telefone ? ` · ${maskTelefone(i.alunos.telefone)}` : ""}
                  </p>
                </div>
                <WhatsAppButton telefone={i.alunos?.telefone} nome={i.alunos?.nome} />
                <Button
                  size="icon"
                  variant="ghost"
                  aria-label={`Remover inscrição de ${i.alunos?.nome ?? "aluno"}`}
                  disabled={remover.isPending}
                  onClick={() => remover.mutate(i.id)}
                >
                  <X className="size-4" />
                </Button>
              </li>
            ))}
          </ol>
        )}
      </DialogContent>
    </Dialog>
  );
}
