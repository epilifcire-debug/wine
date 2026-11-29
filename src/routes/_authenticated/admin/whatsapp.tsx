import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { supabase } from "@/integrations/supabase/client";
import { AdminGuard } from "@/components/AdminGuard";
import { EmptyState, PageTitle } from "@/components/AppShell";
import { useAuth } from "@/lib/auth";
import { erroTelefone, maskTelefone, telefoneValido } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/_authenticated/admin/whatsapp")({
  component: () => (
    <AdminGuard>
      <WhatsappBot />
    </AdminGuard>
  ),
  head: () => ({ meta: [{ title: "WhatsApp do bot — Wine Barbell Club" }] }),
});

type Status = {
  estado: "desconhecido" | "conectado" | "desconectado" | "aguardando_qr";
  qr: string | null;
  numero: string | null;
  atualizado_em: string;
};

const ROTULO: Record<Status["estado"], string> = {
  conectado: "Conectado",
  desconectado: "Desconectado",
  aguardando_qr: "Aguardando leitura do QR Code",
  desconhecido: "Sem notícias do bot",
};

function WhatsappBot() {
  const { isAdmin, loading } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ["whatsapp-bot-status"],
    enabled: isAdmin,
    refetchInterval: 4000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("whatsapp_bot_status" as never)
        .select("estado, qr, numero, atualizado_em")
        .eq("id", 1)
        .maybeSingle();
      if (error) throw error;
      return data as Status | null;
    },
  });

  const [imagem, setImagem] = useState<string | null>(null);
  useEffect(() => {
    if (data?.estado !== "aguardando_qr" || !data.qr) {
      setImagem(null);
      return;
    }
    QRCode.toDataURL(data.qr, { margin: 1, width: 280 }).then(setImagem, () => setImagem(null));
  }, [data?.estado, data?.qr]);

  if (loading) return <EmptyState>Verificando permissões…</EmptyState>;
  if (!isAdmin) return <EmptyState>Esta área é exclusiva da administração.</EmptyState>;

  // Sem atualização há mais de 3 minutos: o bot pode estar parado.
  const semSinal = data ? Date.now() - new Date(data.atualizado_em).getTime() > 3 * 60 * 1000 : true;

  return (
    <div className="space-y-4">
      <PageTitle eyebrow="Administração" title="WhatsApp do bot" />
      {isLoading ? (
        <EmptyState>Carregando…</EmptyState>
      ) : (
        <section className="surface-panel space-y-4 px-5 py-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-muted-foreground">Situação</p>
              <p className={`font-display text-2xl ${data?.estado === "conectado" ? "text-primary" : "text-foreground"}`}>
                {ROTULO[data?.estado ?? "desconhecido"]}
              </p>
              {data?.numero && <p className="text-sm text-muted-foreground">Número: {data.numero}</p>}
            </div>
            {data && (
              <p className="text-xs text-muted-foreground">
                Atualizado em {new Date(data.atualizado_em).toLocaleString("pt-BR")}
                {semSinal && data.estado !== "desconhecido" ? " · sem sinal recente do bot" : ""}
              </p>
            )}
          </div>

          {data?.estado === "aguardando_qr" && (
            <div className="flex flex-col items-center gap-3 border-t border-border pt-4 text-center">
              {imagem ? (
                <img src={imagem} alt="QR Code para conectar o WhatsApp do bot" className="size-64 rounded-md bg-white p-2" />
              ) : (
                <p className="text-sm text-muted-foreground">Aguardando o QR Code…</p>
              )}
              <p className="max-w-sm text-sm text-muted-foreground">
                No celular do número do Wine: WhatsApp → Aparelhos conectados → Conectar um aparelho, e leia o código.
                Ele se renova sozinho a cada poucos segundos.
              </p>
            </div>
          )}

          {data?.estado === "conectado" && (
            <p className="border-t border-border pt-4 text-sm text-muted-foreground">
              O bot está enviando as confirmações de reserva normalmente.
            </p>
          )}
        </section>
      )}
      <AvisosAdmin numeroBot={data?.numero ?? null} />
    </div>
  );
}

type Config = { avisos_ativos: boolean; numeros_avisos: string[] };

/** Para quais números o bot manda os avisos de novo cadastro e de plano escolhido. */
function AvisosAdmin({ numeroBot }: { numeroBot: string | null }) {
  const qc = useQueryClient();
  const { data: config } = useQuery({
    queryKey: ["whatsapp-config"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("whatsapp_config" as never)
        .select("avisos_ativos, numeros_avisos")
        .eq("id", 1)
        .maybeSingle();
      if (error) throw error;
      return (data ?? { avisos_ativos: true, numeros_avisos: [] }) as Config;
    },
  });
  const [numeros, setNumeros] = useState<string[] | null>(null);
  const lista = numeros ?? (config?.numeros_avisos ?? []).map((n) => maskTelefone(n));

  const salvar = useMutation({
    mutationFn: async (novo: Partial<Config>) => {
      const { error } = await supabase
        .from("whatsapp_config" as never)
        .update({ ...novo, atualizado_em: new Date().toISOString() } as never)
        .eq("id", 1);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Avisos atualizados.");
      setNumeros(null);
      qc.invalidateQueries({ queryKey: ["whatsapp-config"] });
    },
    onError: () => toast.error("Não foi possível salvar."),
  });

  function salvarNumeros() {
    const preenchidos = lista.filter((n) => n.trim());
    const invalido = preenchidos.find((n) => !telefoneValido(n));
    if (invalido) return toast.error(erroTelefone(invalido) ?? `Número inválido: ${invalido}`);
    salvar.mutate({ numeros_avisos: [...new Set(preenchidos)] });
  }

  return (
    <section className="surface-panel space-y-4 px-5 py-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl text-foreground">Avisos para a administração</h2>
          <p className="text-sm text-muted-foreground">
            O bot avisa quando um aluno novo se cadastra e quando alguém escolhe um plano, já com o contato do
            aluno para finalizar o pagamento.
          </p>
        </div>
        <Switch
          aria-label="Ativar avisos para a administração"
          checked={config?.avisos_ativos ?? true}
          onCheckedChange={(v) => salvar.mutate({ avisos_ativos: v })}
        />
      </div>

      <div className="space-y-2">
        <Label>Números que recebem os avisos</Label>
        {lista.length === 0 && (
          <p className="text-xs text-muted-foreground">
            Nenhum número extra: os avisos vão para o próprio WhatsApp do bot
            {numeroBot ? ` (${numeroBot})` : ""}, na conversa "Você".
          </p>
        )}
        {lista.map((n, i) => (
          <div key={i} className="flex gap-2">
            <Input
              type="tel"
              inputMode="numeric"
              aria-label={`Número ${i + 1}`}
              placeholder="(79)99999-9999"
              value={n}
              onChange={(e) => setNumeros(lista.map((x, j) => (j === i ? maskTelefone(e.target.value) : x)))}
            />
            <Button
              type="button"
              size="icon"
              variant="ghost"
              aria-label={`Remover número ${i + 1}`}
              onClick={() => setNumeros(lista.filter((_, j) => j !== i))}
            >
              <X className="size-4" />
            </Button>
          </div>
        ))}
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm" variant="ghost" onClick={() => setNumeros([...lista, ""])}>
            <Plus className="size-4" /> Adicionar número
          </Button>
          {numeros !== null && (
            <Button type="button" size="sm" onClick={salvarNumeros} disabled={salvar.isPending}>
              {salvar.isPending ? "Salvando…" : "Salvar números"}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
