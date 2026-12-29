import { createFileRoute } from "@tanstack/react-router";
import { NumeroRola } from "@/components/NumeroRola";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { diasAtrasISO, fetchIndicadoresAulas, resumirIndicadores } from "@/lib/queries";
import { formatHora } from "@/lib/format";
import { AdminGuard } from "@/components/AdminGuard";
import { EmptyState, PageTitle } from "@/components/AppShell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/admin/assiduidade")({
  component: () => (
    <AdminGuard>
      <AdminAssiduidade />
    </AdminGuard>
  ),
  head: () => ({
    meta: [
      { title: "Assiduidade — Wine Barbell Club" },
      {
        name: "description",
        content: "Frequência média, faltas, turmas e horários mais procurados do estúdio.",
      },
      { property: "og:title", content: "Assiduidade — Wine Barbell Club" },
      { property: "og:description", content: "Indicadores de presença e ocupação das turmas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const PERIODOS = [
  { dias: 30, label: "30 dias" },
  { dias: 90, label: "3 meses" },
  { dias: 365, label: "1 ano" },
] as const;

function AdminAssiduidade() {
  const [dias, setDias] = useState<number>(30);
  const desde = diasAtrasISO(dias);

  const { data: aulas = [], isLoading } = useQuery({
    queryKey: ["indicadores-aulas", dias],
    queryFn: () => fetchIndicadoresAulas(desde),
  });

  const { presentes, faltas, canceladas, confirmadas, frequencia, ocupacaoMedia, porModalidade, porHora } =
    resumirIndicadores(aulas);

  const top = (m: Map<string, number>) =>
    [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);

  return (
    <div className="space-y-6">
      <PageTitle
        eyebrow="Administração"
        title="Assiduidade"
        action={
          <div className="flex gap-1">
            {PERIODOS.map((p) => (
              <Button
                key={p.dias}
                size="sm"
                variant={dias === p.dias ? "default" : "outline"}
                onClick={() => setDias(p.dias)}
              >
                {p.label}
              </Button>
            ))}
          </div>
        }
      />

      {isLoading ? (
        <EmptyState>Carregando…</EmptyState>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Frequência média" valor={`${frequencia}%`} />
            <Stat label="Faltas" valor={faltas} />
            <Stat label="Presenças" valor={presentes} />
            <Stat label="Ocupação média" valor={`${ocupacaoMedia}%`} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Stat label="Reservas confirmadas" valor={confirmadas} />
            <Stat label="Reservas canceladas" valor={canceladas} />
          </div>

          <Lista titulo="Turmas mais procuradas" itens={top(porModalidade)} />
          <Lista
            titulo="Horários mais procurados"
            itens={top(porHora).map(([h, n]) => [formatHora(h), n] as [string, number])}
          />
        </>
      )}
    </div>
  );
}

function Lista({ titulo, itens }: { titulo: string; itens: [string, number][] }) {
  return (
    <section>
      <p className="eyebrow mb-2">{titulo}</p>
      {itens.length === 0 ? (
        <EmptyState>Sem dados no período.</EmptyState>
      ) : (
        <ul className="surface-panel divide-y divide-border">
          {itens.map(([nome, qtd]) => (
            <li key={nome} className="flex items-center justify-between px-4 py-2.5 text-sm">
              <span className="truncate text-foreground">{nome}</span>
              <span className="shrink-0 text-xs font-semibold text-primary">{qtd} reservas</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Stat({ label, valor }: { label: string; valor: number | string }) {
  return (
    <div className="surface-panel px-3 py-4 text-center">
      <p className="font-display text-3xl text-gold-gradient"><NumeroRola valor={valor} /></p>
      <p className="mt-1 text-[10px] tracking-wide text-muted-foreground uppercase">{label}</p>
    </div>
  );
}
