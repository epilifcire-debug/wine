import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { CalendarDays, Clock, MapPin, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import {
  erroInscricaoEvento,
  fetchEventos,
  fetchEventosOcupacao,
  fetchMinhasInscricoesEventos,
  qk,
  signedAvatar,
  type Evento,
} from "@/lib/queries";
import { Button } from "@/components/ui/button";
import { formatDateBR, formatHora, todayISO } from "@/lib/format";
import { EmptyState, PageTitle } from "@/components/AppShell";

export const Route = createFileRoute("/_authenticated/eventos")({
  component: Eventos,
  head: () => ({
    meta: [
      { title: "Eventos — Wine Barbell Club" },
      {
        name: "description",
        content: "Confira os próximos eventos, competições e encontros do Wine Barbell Club.",
      },
      { property: "og:title", content: "Eventos — Wine Barbell Club" },
      { property: "og:description", content: "Agenda de eventos do estúdio Wine Barbell Club." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

export function EventoImagem({ path, alt }: { path?: string | null; alt: string }) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let ativo = true;
    signedAvatar(path).then((u) => ativo && setUrl(u));
    return () => {
      ativo = false;
    };
  }, [path]);

  if (!url) return null;
  return <img src={url} alt={alt} loading="lazy" className="h-40 w-full object-cover" />;
}

type Inscricao = {
  inscritos: number;
  inscrito: boolean;
  podeInscrever: boolean;
  ocupado: boolean;
  onInscrever: () => void;
  onCancelar: () => void;
};

function EventoCard({
  evento,
  passado,
  inscricao,
}: {
  evento: Evento;
  passado?: boolean;
  inscricao?: Inscricao;
}) {
  const limite = evento.limite_vagas ?? null;
  const restantes = limite != null && inscricao ? Math.max(limite - inscricao.inscritos, 0) : null;
  const esgotado = restantes === 0 && !inscricao?.inscrito;
  const encerradas = evento.inscricoes_abertas === false;
  return (
    <article
      className={`surface-panel overflow-hidden ${passado ? "opacity-70" : ""}`}
    >
      <EventoImagem path={evento.imagem_url} alt={`Imagem do evento ${evento.titulo}`} />
      <div className="space-y-2 px-4 py-4">
        <h3 className="font-display text-2xl leading-none text-gold-gradient">{evento.titulo}</h3>
        {evento.descricao && (
          <p className="text-sm text-muted-foreground">{evento.descricao}</p>
        )}
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <CalendarDays className="size-3.5 text-primary" /> {formatDateBR(evento.data)}
          </span>
          {evento.horario && (
            <span className="flex items-center gap-1">
              <Clock className="size-3.5 text-primary" /> {formatHora(evento.horario)}
            </span>
          )}
          {evento.local && (
            <span className="flex items-center gap-1">
              <MapPin className="size-3.5 text-primary" /> {evento.local}
            </span>
          )}
        </div>
        {evento.informacoes && (
          <p className="border-t border-border pt-2 text-xs whitespace-pre-line text-muted-foreground">
            {evento.informacoes}
          </p>
        )}

        {!passado && inscricao && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Users className="size-3.5 text-primary" />
              {limite == null ? (
                <>{inscricao.inscritos} inscrito{inscricao.inscritos === 1 ? "" : "s"} · vagas livres</>
              ) : (
                <span className={restantes !== null && restantes <= 3 ? "text-primary" : undefined}>
                  {inscricao.inscritos}/{limite} · {restantes} vaga{restantes === 1 ? "" : "s"}
                </span>
              )}
            </span>
            {inscricao.inscrito ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-primary">Você está inscrito</span>
                <Button size="sm" variant="outline" disabled={inscricao.ocupado} onClick={inscricao.onCancelar}>
                  Cancelar inscrição
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                disabled={!inscricao.podeInscrever || esgotado || encerradas || inscricao.ocupado}
                onClick={inscricao.onInscrever}
              >
                {encerradas ? "Inscrições encerradas" : esgotado ? "Esgotado" : "Inscrever-se"}
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function Eventos() {
  const qc = useQueryClient();
  const { aluno, isAdmin, isProfessor } = useAuth();
  const { data = [], isLoading } = useQuery({ queryKey: qk.eventos, queryFn: fetchEventos });
  const { data: ocupacao } = useQuery({
    queryKey: qk.eventosOcupacao,
    queryFn: fetchEventosOcupacao,
    refetchInterval: 20000,
  });
  const { data: minhas } = useQuery({
    queryKey: ["minhas-inscricoes-eventos", aluno?.id],
    queryFn: () => fetchMinhasInscricoesEventos(aluno?.id),
    enabled: Boolean(aluno?.id),
  });
  const podeInscrever = Boolean(aluno?.id) && !isAdmin && !isProfessor;

  const atualizar = () => {
    qc.invalidateQueries({ queryKey: qk.eventosOcupacao });
    qc.invalidateQueries({ queryKey: ["minhas-inscricoes-eventos"] });
  };
  const inscrever = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.rpc("inscrever_evento" as never, { p_evento_id: id } as never);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Inscrição confirmada!");
      atualizar();
    },
    onError: (e) => {
      toast.error(erroInscricaoEvento(e));
      atualizar();
    },
  });
  const cancelar = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.rpc("cancelar_inscricao_evento" as never, { p_evento_id: id } as never);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Inscrição cancelada.");
      atualizar();
    },
    onError: (e) => toast.error(erroInscricaoEvento(e)),
  });
  const ocupado = inscrever.isPending || cancelar.isPending;
  const hoje = todayISO();
  const publicados = data.filter((e) => e.publicado);
  const proximos = publicados
    .filter((e) => e.data >= hoje)
    .sort((a, b) => a.data.localeCompare(b.data));
  const anteriores = publicados.filter((e) => e.data < hoje);

  return (
    <div>
      <PageTitle eyebrow="Comunidade" title="Eventos" />

      {isLoading ? (
        <EmptyState>Carregando…</EmptyState>
      ) : publicados.length === 0 ? (
        <EmptyState>Nenhum evento publicado no momento.</EmptyState>
      ) : (
        <div className="space-y-6">
          <section className="space-y-3">
            <p className="eyebrow">Próximos</p>
            {proximos.length === 0 ? (
              <EmptyState>Nenhum evento programado.</EmptyState>
            ) : (
              proximos.map((e) => (
                <EventoCard
                  key={e.id}
                  evento={e}
                  inscricao={{
                    inscritos: ocupacao?.get(e.id) ?? 0,
                    inscrito: minhas?.has(e.id) ?? false,
                    podeInscrever,
                    ocupado,
                    onInscrever: () => inscrever.mutate(e.id),
                    onCancelar: () => cancelar.mutate(e.id),
                  }}
                />
              ))
            )}
          </section>

          {anteriores.length > 0 && (
            <section className="space-y-3">
              <p className="eyebrow">Anteriores</p>
              {anteriores.map((e) => (
                <EventoCard key={e.id} evento={e} passado />
              ))}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
