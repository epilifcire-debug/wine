import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { erroTelefone, maskTelefone, telefoneValido } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

/**
 * Aluno sem WhatsApp na ficha (ex.: entrou pelo Google) precisa informar o número
 * antes de usar o app. Não fecha até salvar.
 */
export function ExigirWhatsapp() {
  const { aluno, user, isAdmin, isProfessor, loading, refresh } = useAuth();
  const [telefone, setTelefone] = useState("");
  const [busy, setBusy] = useState(false);

  const precisa =
    !loading && !isAdmin && !isProfessor && Boolean(aluno?.id) && !telefoneValido(aluno?.telefone);
  if (!precisa) return null;

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    const erro = erroTelefone(telefone) ?? (telefoneValido(telefone) ? null : "Informe DDD + número.");
    if (erro) return toast.error(erro);
    setBusy(true);
    try {
      const { error } = await supabase
        .from("alunos")
        .update({ telefone, whatsapp_optin: true } as never)
        .eq("id", aluno!.id);
      if (error) throw error;
      if (user?.id) await supabase.from("profiles").update({ telefone } as never).eq("id", user.id);
      await refresh();
      toast.success("WhatsApp salvo.");
    } catch {
      toast.error("Não foi possível salvar o WhatsApp. Tente de novo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open>
      <DialogContent
        className="max-w-sm [&>button]:hidden"
        onEscapeKeyDown={(e) => e.preventDefault()}
        onPointerDownOutside={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Seu WhatsApp</DialogTitle>
          <DialogDescription>
            Para continuar, informe o número de WhatsApp. É por ele que o estúdio confirma suas aulas e o
            pagamento do plano.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={salvar} className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="ew-tel">WhatsApp</Label>
            <Input
              id="ew-tel"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              autoFocus
              required
              value={telefone}
              onChange={(e) => setTelefone(maskTelefone(e.target.value))}
              aria-invalid={Boolean(telefone && erroTelefone(telefone))}
              placeholder="(79)99999-9999"
            />
            {telefone && erroTelefone(telefone) && (
              <p className="text-[11px] text-destructive">{erroTelefone(telefone)}</p>
            )}
          </div>
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? "Salvando…" : "Salvar WhatsApp"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
