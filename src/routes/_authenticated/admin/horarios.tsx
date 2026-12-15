import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Pencil, Plus, Repeat, Trash2, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { fetchHorarios, fetchModalidades, fetchOcupacao, qk, type Horario } from "@/lib/queries";
import { formatDateLong, formatHora, todayISO } from "@/lib/format";
import { AdminGuard } from "@/components/AdminGuard";
import { EmptyState, PageTitle } from "@/components/AppShell";
import { RecordDialog, somenteCampos, type FieldSpec } from "@/components/RecordDialog";
import { useServerFn } from "@tanstack/react-start";
import { listarUsuarios, type UsuarioAdmin } from "@/lib/admin-users.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogFooter,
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

export const Route = createFileRoute("/_authenticated/admin/horarios")({
  component: () => (
    <AdminGuard>
      <AdminHorarios />
    </AdminGuard>
  ),
  head: () => ({
    meta: [
      { title: "Gestão de horários — Wine Barbell Club" },
      { name: "description", content: "Crie aulas com modalidade, professor, data, hora e vagas." },
      { property: "og:title", content: "Gestão de horários — Wine Barbell Club" },
      { property: "og:description", content: "CRUD das turmas e horários do estúdio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function AdminHorarios() {
  const qc = useQueryClient();
  const { data: modalidades = [] } = useQuery({
    queryKey: qk.modalidades,
    queryFn: fetchModalidades,
  });
  const { data: horarios = [], isLoading } = useQuery({
    queryKey: [...qk.horarios, "admin"],
    queryFn: () => fetchHorarios(true),
  });
  const { data: ocupacao } = useQuery({ queryKey: ["ocupacao"], queryFn: fetchOcupacao });
  // Contas que podem dar aula: a aula ligada a uma delas aparece em "Minhas aulas"
  // dessa pessoa, que pode marcar presença.
  const listar = useServerFn(listarUsuarios);
  const { data: usuarios = [] } = useQuery<UsuarioAdmin[]>({
    queryKey: ["admin-usuarios"],
    queryFn: () => listar(),
  });
  const professores = usuarios
    .filter((u) => u.perfil === "professor" || u.perfil === "admin")
    .map((u) => ({
      value: u.id,
      label: `${u.nome}${u.perfil === "admin" ? " (administrador)" : ""}`,
    }));

  const campos: FieldSpec[] = [
    {
      name: "modalidade_id",
      label: "Modalidade",
      type: "select",
      required: true,
      options: modalidades.map((m) => ({ value: m.id, label: m.nome })),
    },
    { name: "instrutor", label: "Professor (texto livre)", required: true, maxLength: 80 },
    {
      name: "professor_user_id",
      label: "Conta do professor",
      type: "select",
      options: professores,
      hint: "A aula aparece em Minhas aulas dessa conta, que pode marcar presença. O admin também marca na Agenda.",
    },
    { name: "data", label: "Data", type: "date", required: true },
    { name: "horario", label: "Horário", type: "time", required: true },
    { name: "limite_vagas", label: "Limite de vagas", type: "number", required: true },
    { name: "observacoes", label: "Observações", type: "textarea" },
  ];

  const salvar = useMutation({
    mutationFn: async ({ id, values }: { id?: string; values: Record<string, any> }) => {
      // Envia só as colunas do formulário: a linha da lista traz junto o join
      // "modalidades", que não existe em horarios e fazia o update falhar.
      const payload: Record<string, any> = somenteCampos(values, campos);
      payload.limite_vagas = Number(values.limite_vagas) || 1;
      payload.professor_user_id = values.professor_user_id || null;
      const { error } = id
        ? await supabase.from("horarios").update(payload as any).eq("id", id)
        : await supabase.from("horarios").insert(payload as any);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Horário salvo.");
      qc.invalidateQueries({ queryKey: qk.horarios });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const excluir = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("horarios").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Horário removido.");
      qc.invalidateQueries({ queryKey: qk.horarios });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const alternarCancelamento = useMutation({
    mutationFn: async ({ id, cancelada }: { id: string; cancelada: boolean }) => {
      const { error } = await supabase.from("horarios").update({ cancelada }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.horarios }),
  });

  const criarVarias = useMutation({
    mutationFn: async (payload: Record<string, any>[]) => {
      const { error } = await supabase.from("horarios").insert(payload as any);
      if (error) throw error;
    },
    onSuccess: (_d, vars) => {
      toast.success(
        vars.length === 1 ? "Aula criada." : `${vars.length} aulas criadas.`,
      );
      qc.invalidateQueries({ queryKey: qk.horarios });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const conflitosDe = (
    data: string,
    horario: string,
    ignorarId?: string,
  ) =>
    horarios.filter(
      (h) =>
        h.id !== ignorarId &&
        !h.cancelada &&
        h.data === data &&
        formatHora(h.horario) === formatHora(horario),
    );

  const [conflitos, setConflitos] = useState<typeof horarios>([]);

  return (
    <div>
      <PageTitle
        eyebrow="Administração"
        title="Horários"
        action={
          <div className="flex gap-2">
          <RecorrenciaDialog
            modalidades={modalidades.map((m) => ({ value: m.id, label: m.nome }))}
            professores={professores}
            onSubmit={(payload) => criarVarias.mutateAsync(payload)}
          />
          <NovaAulaDialog
            modalidades={modalidades.map((m) => ({ value: m.id, label: m.nome }))}
            professores={professores}
            checarConflitos={(data, horario) => conflitosDe(data, horario)}
            onConflito={setConflitos}
            onSubmit={(payload) => criarVarias.mutateAsync(payload)}
          />
          </div>
        }
      />

      <Dialog open={conflitos.length > 0} onOpenChange={(o) => !o && setConflitos([])}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">Choque de horário</DialogTitle>
          </DialogHeader>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Já existe aula cadastrada neste dia e horário:</p>
            <ul className="space-y-1">
              {conflitos.map((c) => (
                <li key={c.id} className="rounded-md border border-border px-3 py-2 text-foreground">
                  <strong>{c.modalidades?.nome ?? "Aula"}</strong> · {formatDateLong(c.data)} às{" "}
                  {formatHora(c.horario)} · {c.instrutor}
                </li>
              ))}
            </ul>
            <p>Escolha outro horário ou outra data.</p>
          </div>
          <DialogFooter>
            <Button className="w-full" onClick={() => setConflitos([])}>
              Entendi
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>


      {isLoading ? (
        <EmptyState>Carregando…</EmptyState>
      ) : horarios.length === 0 ? (
        <EmptyState>Nenhuma aula cadastrada.</EmptyState>
      ) : (
        <div className="space-y-2">
          {horarios.map((h) => (
            <article key={h.id} className="surface-panel flex items-center gap-3 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-lg text-foreground">
                  {h.modalidades?.nome}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatDateLong(h.data)} · {formatHora(h.horario)} · {h.instrutor} ·{" "}
                  {ocupacao?.get(h.id) ?? 0}/{h.limite_vagas} vagas
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <Button
                  size="sm"
                  variant={h.cancelada ? "outline" : "ghost"}
                  onClick={() =>
                    alternarCancelamento.mutate({ id: h.id, cancelada: !h.cancelada })
                  }
                >
                  {h.cancelada ? "Reativar" : "Cancelar"}
                </Button>
                <RecordDialog
                  title="Editar aula"
                  fields={campos}
                  initial={h}
                  trigger={
                    <Button size="icon" variant="ghost" aria-label="Editar">
                      <Pencil className="size-4" />
                    </Button>
                  }
                  onSubmit={async (values) => {
                    const c = conflitosDe(values.data, values.horario, h.id);
                    if (c.length > 0) {
                      setConflitos(c);
                      throw new Error("Já existe uma aula neste dia e horário.");
                    }
                    await salvar.mutateAsync({ id: h.id, values });
                  }}

                />
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button size="icon" variant="ghost" aria-label="Excluir">
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Excluir esta aula?</AlertDialogTitle>
                      <AlertDialogDescription>
                        As reservas dos alunos para este horário serão removidas.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction onClick={() => excluir.mutate(h.id)}>
                        Excluir
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function toISO(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
}

function NovaAulaDialog({
  modalidades,
  professores,
  checarConflitos,
  onConflito,
  onSubmit,
}: {
  modalidades: { value: string; label: string }[];
  professores: { value: string; label: string }[];
  checarConflitos: (data: string, horario: string) => Horario[];
  onConflito: (conflitos: Horario[]) => void;
  onSubmit: (payload: Record<string, any>[]) => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [datas, setDatas] = useState<Date[]>([]);
  const [form, setForm] = useState({
    modalidade_id: "",
    instrutor: "",
    professor_user_id: "",
    horario: "",
    limite_vagas: 10,
    observacoes: "",
  });

  function set(campo: string, valor: any) {
    setForm((f) => ({ ...f, [campo]: valor }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (datas.length === 0) {
      toast.error("Selecione ao menos uma data no calendário.");
      return;
    }
    const ordenadas = [...datas].sort((a, b) => a.getTime() - b.getTime());
    const conflitos = ordenadas.flatMap((d) => checarConflitos(toISO(d), form.horario));
    if (conflitos.length > 0) {
      onConflito(conflitos);
      return;
    }
    setBusy(true);
    try {
      await onSubmit(
        ordenadas.map((d) => ({
          modalidade_id: form.modalidade_id,
          instrutor: form.instrutor,
          professor_user_id: form.professor_user_id || null,
          horario: form.horario,
          limite_vagas: Number(form.limite_vagas) || 1,
          observacoes: form.observacoes || null,
          data: toISO(d),
        })),
      );
      setOpen(false);
    } finally {
      setBusy(false);
    }
  }


  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (o) {
          setDatas([]);
          setForm({
            modalidade_id: "",
            instrutor: "",
            professor_user_id: "",
            horario: "",
            limite_vagas: 10,
            observacoes: "",
          });
        }
      }}
    >
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="size-4" /> Nova
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Nova aula</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="na-mod">Modalidade</Label>
            <select
              id="na-mod"
              required
              value={form.modalidade_id}
              onChange={(e) => set("modalidade_id", e.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground"
            >
              <option value="">Selecione…</option>
              {modalidades.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="na-inst">Professor</Label>
            <Input
              id="na-inst"
              required
              maxLength={80}
              value={form.instrutor}
              onChange={(e) => set("instrutor", e.target.value)}
            />
          </div>

          <ContaProfessor
            id="na-conta"
            professores={professores}
            value={form.professor_user_id}
            onChange={(v) => set("professor_user_id", v)}
          />

          <div className="space-y-1.5">
            <Label>Datas das aulas</Label>
            <p className="text-[11px] text-muted-foreground">
              Toque em vários dias para repetir a mesma aula na semana ou no mês.
            </p>
            <Calendar
              mode="multiple"
              selected={datas}
              onSelect={(d) => setDatas((d as Date[] | undefined) ?? [])}
              className="pointer-events-auto rounded-md border border-border p-3"
            />
            <p className="text-xs text-primary">
              {datas.length === 0
                ? "Nenhuma data selecionada"
                : `${datas.length} data${datas.length === 1 ? "" : "s"} selecionada${
                    datas.length === 1 ? "" : "s"
                  }`}
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="na-hora">Horário</Label>
            <Input
              id="na-hora"
              type="time"
              required
              value={form.horario}
              onChange={(e) => set("horario", e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="na-vagas">Limite de vagas</Label>
            <Input
              id="na-vagas"
              type="number"
              min={1}
              required
              value={form.limite_vagas}
              onChange={(e) => set("limite_vagas", Number(e.target.value))}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="na-obs">Observações</Label>
            <Textarea
              id="na-obs"
              rows={3}
              value={form.observacoes}
              onChange={(e) => set("observacoes", e.target.value)}
            />
          </div>

          <DialogFooter>
            <Button type="submit" disabled={busy} className="w-full">
              {busy ? "Salvando…" : "Criar aulas"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* ───────────────────────── Recorrência ───────────────────────── */

const REPETICOES = [
  { dias: 1, label: "Todo dia" },
  { dias: 2, label: "A cada 2 dias" },
  { dias: 3, label: "A cada 3 dias" },
] as const;

/** Limite de segurança para não gerar centenas de aulas por engano. */
const MAX_DIAS_PERIODO = 92;

function somarDias(iso: string, dias: number) {
  const [a, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(a, m - 1, d + dias));
  return dt.toISOString().slice(0, 10);
}

function diasEntre(inicio: string, fim: string) {
  return Math.round((Date.parse(`${fim}T00:00:00Z`) - Date.parse(`${inicio}T00:00:00Z`)) / 86400000);
}

/** Datas da série: começa no início e pula de N em N dias até o fim (inclusive). */
function datasDaSerie(inicio: string, fim: string, intervalo: number) {
  const datas: string[] = [];
  if (!inicio || !fim || fim < inicio) return datas;
  for (let d = inicio; d <= fim; d = somarDias(d, intervalo)) datas.push(d);
  return datas;
}

function RecorrenciaDialog({
  modalidades,
  professores,
  onSubmit,
}: {
  modalidades: { value: string; label: string }[];
  professores: { value: string; label: string }[];
  onSubmit: (payload: Record<string, any>[]) => Promise<void>;
}) {
  const hoje = todayISO();
  const inicial = () => ({
    modalidade_id: "",
    intervalo: 1,
    inicio: hoje,
    fim: somarDias(hoje, 29),
    horarios: [""],
    instrutor: "Equipe WBC",
    professor_user_id: "",
    limite_vagas: 10,
    observacoes: "",
  });
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [maisOpcoes, setMaisOpcoes] = useState(false);
  const [form, setForm] = useState(inicial);

  // LPO e Híbrido primeiro, depois as demais modalidades.
  const ordem = (nome: string) => {
    const n = nome.toLowerCase();
    return n === "lpo" ? 0 : n.startsWith("h") && n.includes("brido") ? 1 : 2;
  };
  const tipos = [...modalidades].sort((a, b) => ordem(a.label) - ordem(b.label));

  const horariosValidos = [...new Set(form.horarios.filter(Boolean))].sort();
  const datas = datasDaSerie(form.inicio, form.fim, form.intervalo);
  const total = datas.length * horariosValidos.length;
  const periodoLongo = form.inicio && form.fim && diasEntre(form.inicio, form.fim) > MAX_DIAS_PERIODO;

  function set<K extends keyof ReturnType<typeof inicial>>(k: K, v: ReturnType<typeof inicial>[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.modalidade_id) return toast.error("Escolha o tipo da aula.");
    if (horariosValidos.length === 0) return toast.error("Informe ao menos um horário.");
    if (form.fim < form.inicio) return toast.error("A data final é antes da data de início.");
    if (form.inicio < hoje) return toast.error("A série não pode começar no passado.");
    if (periodoLongo) return toast.error(`O período máximo é de ${MAX_DIAS_PERIODO} dias.`);

    setBusy(true);
    try {
      // Pula dia/horário que já tem aula (de qualquer tipo) para não criar choque.
      const { data: existentes, error } = await supabase
        .from("horarios")
        .select("data, horario")
        .gte("data", form.inicio)
        .lte("data", form.fim)
        .eq("cancelada", false);
      if (error) {
        toast.error("Não foi possível conferir as aulas já cadastradas.");
        return;
      }
      const ocupados = new Set((existentes ?? []).map((h) => `${h.data} ${formatHora(h.horario)}`));

      const payload: Record<string, any>[] = [];
      let pulados = 0;
      for (const data of datas) {
        for (const horario of horariosValidos) {
          if (ocupados.has(`${data} ${formatHora(horario)}`)) {
            pulados++;
            continue;
          }
          payload.push({
            modalidade_id: form.modalidade_id,
            instrutor: form.instrutor.trim() || "Equipe WBC",
            professor_user_id: form.professor_user_id || null,
            horario,
            limite_vagas: Number(form.limite_vagas) || 1,
            observacoes: form.observacoes.trim() || null,
            data,
          });
        }
      }
      if (payload.length === 0) {
        toast.error("Todos esses dias e horários já têm aula cadastrada.");
        return;
      }
      for (let i = 0; i < payload.length; i += 300) {
        await onSubmit(payload.slice(i, i + 300));
      }
      if (pulados > 0) {
        toast.info(`${pulados} ${pulados === 1 ? "horário já tinha" : "horários já tinham"} aula e ${pulados === 1 ? "foi pulado" : "foram pulados"}.`);
      }
      setOpen(false);
    } catch {
      // O erro já foi mostrado pela mutação (criarVarias.onError).
    } finally {
      setBusy(false);
    }
  }

  const chip = (ativo: boolean) =>
    `h-10 rounded-md border px-3 text-sm transition-colors ${
      ativo
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border bg-background text-foreground hover:border-primary/60"
    }`;

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (o) {
          setForm(inicial());
          setMaisOpcoes(false);
        }
      }}
    >
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Repeat className="size-4" /> Recorrente
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Aulas recorrentes</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <fieldset className="space-y-1.5">
            <legend className="mb-1.5 text-sm font-medium">Tipo da aula</legend>
            <div className="grid grid-cols-2 gap-2">
              {tipos.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  aria-pressed={form.modalidade_id === m.value}
                  className={chip(form.modalidade_id === m.value)}
                  onClick={() => set("modalidade_id", m.value)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-1.5">
            <legend className="mb-1.5 text-sm font-medium">Repetição</legend>
            <div className="grid grid-cols-3 gap-2">
              {REPETICOES.map((r) => (
                <button
                  key={r.dias}
                  type="button"
                  aria-pressed={form.intervalo === r.dias}
                  className={chip(form.intervalo === r.dias)}
                  onClick={() => set("intervalo", r.dias)}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5">
              <Label htmlFor="rc-ini">Começa em</Label>
              <Input
                id="rc-ini"
                type="date"
                required
                min={hoje}
                value={form.inicio}
                onChange={(e) => set("inicio", e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rc-fim">Até</Label>
              <Input
                id="rc-fim"
                type="date"
                required
                min={form.inicio || hoje}
                value={form.fim}
                onChange={(e) => set("fim", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Horários das aulas</Label>
            <div className="space-y-2">
              {form.horarios.map((h, i) => (
                <div key={i} className="flex gap-2">
                  <Input
                    type="time"
                    aria-label={`Horário ${i + 1}`}
                    value={h}
                    onChange={(e) =>
                      set(
                        "horarios",
                        form.horarios.map((x, j) => (j === i ? e.target.value : x)),
                      )
                    }
                  />
                  {form.horarios.length > 1 && (
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      aria-label={`Remover horário ${i + 1}`}
                      onClick={() =>
                        set(
                          "horarios",
                          form.horarios.filter((_, j) => j !== i),
                        )
                      }
                    >
                      <X className="size-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => set("horarios", [...form.horarios, ""])}
            >
              <Plus className="size-4" /> Adicionar horário
            </Button>
          </div>

          <button
            type="button"
            className="text-xs text-primary underline-offset-2 hover:underline"
            onClick={() => setMaisOpcoes((v) => !v)}
          >
            {maisOpcoes ? "Ocultar opções" : "Professor, vagas e observações"}
          </button>
          {maisOpcoes && (
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="rc-inst">Professor</Label>
                <Input
                  id="rc-inst"
                  maxLength={80}
                  value={form.instrutor}
                  onChange={(e) => set("instrutor", e.target.value)}
                />
              </div>
              <ContaProfessor
                id="rc-conta"
                professores={professores}
                value={form.professor_user_id}
                onChange={(v) => set("professor_user_id", v)}
              />
              <div className="space-y-1.5">
                <Label htmlFor="rc-vagas">Limite de vagas</Label>
                <Input
                  id="rc-vagas"
                  type="number"
                  min={1}
                  value={form.limite_vagas}
                  onChange={(e) => set("limite_vagas", Number(e.target.value))}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="rc-obs">Observações</Label>
                <Textarea
                  id="rc-obs"
                  rows={2}
                  value={form.observacoes}
                  onChange={(e) => set("observacoes", e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="rounded-md border border-border px-3 py-2 text-xs text-muted-foreground">
            {periodoLongo ? (
              <span className="text-destructive">
                Período maior que {MAX_DIAS_PERIODO} dias. Diminua a data final.
              </span>
            ) : total > 0 ? (
              <>
                <strong className="text-foreground">{total} aulas</strong> · {datas.length}{" "}
                {datas.length === 1 ? "dia" : "dias"} × {horariosValidos.length}{" "}
                {horariosValidos.length === 1 ? "horário" : "horários"}
                {datas.length > 0 && (
                  <> · de {formatDateLong(datas[0])} a {formatDateLong(datas[datas.length - 1])}</>
                )}
              </>
            ) : (
              "Informe o período e ao menos um horário para ver quantas aulas serão criadas."
            )}
          </div>

          <DialogFooter>
            <Button type="submit" disabled={busy || total === 0 || !!periodoLongo} className="w-full">
              {busy ? "Criando…" : total > 0 ? `Criar ${total} aulas` : "Criar aulas"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/** Liga a aula a uma conta de professor, para ela marcar presença em "Minhas aulas". */
function ContaProfessor({
  id,
  professores,
  value,
  onChange,
}: {
  id: string;
  professores: { value: string; label: string }[];
  value: string;
  onChange: (valor: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>Conta do professor</Label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground"
      >
        <option value="">Nenhuma (presença só pela Agenda do admin)</option>
        {professores.map((p) => (
          <option key={p.value} value={p.value}>
            {p.label}
          </option>
        ))}
      </select>
      <p className="text-[11px] text-muted-foreground">
        A aula aparece em Minhas aulas dessa conta, que pode marcar presença.
      </p>
    </div>
  );
}
