import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { KeyRound } from "lucide-react";
import { toast } from "sonner";
import { redefinirSenhaUsuario } from "@/lib/admin-users.functions";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

/** Admin redefine a senha: o código vai sozinho pelo WhatsApp/e-mail ou aparece a senha provisória de 6 números. */
export function RedefinirSenhaButton({
  userId,
  nome,
  variante = "icone",
}: {
  userId: string;
  nome: string;
  variante?: "icone" | "texto";
}) {
  const redefinir = useServerFn(redefinirSenhaUsuario);
  const [aberto, setAberto] = useState(false);
  const [busy, setBusy] = useState(false);
  const [senha, setSenha] = useState<string | null>(null);
  const [motivo, setMotivo] = useState<string | null>(null);
  const [enviado, setEnviado] = useState<"whatsapp" | "email" | null>(null);

  async function confirmar() {
    setBusy(true);
    try {
      const r = await redefinir({ data: { userId } });
      setSenha(r.senha ?? null);
      setMotivo(r.motivo ?? null);
      setEnviado(r.codigoEnviado ?? null);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Não foi possível redefinir a senha.");
      setAberto(false);
    } finally {
      setBusy(false);
    }
  }

  function fechar(o: boolean) {
    setAberto(o);
    if (!o) {
      setSenha(null);
      setMotivo(null);
      setEnviado(null);
    }
  }

  return (
    <>
      {variante === "icone" ? (
        <Button size="icon" variant="ghost" aria-label={`Redefinir senha de ${nome}`} title="Redefinir senha" onClick={() => setAberto(true)}>
          <KeyRound className="size-4" />
        </Button>
      ) : (
        <Button size="sm" variant="outline" onClick={() => setAberto(true)}>
          <KeyRound className="size-4" /> Redefinir senha
        </Button>
      )}

      <AlertDialog open={aberto} onOpenChange={fechar}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {enviado ? "Código enviado" : senha ? "Senha provisória criada" : `Redefinir a senha de ${nome}?`}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {enviado
                ? `${nome} vai receber em instantes um código de 6 números pelo ${enviado === "whatsapp" ? "WhatsApp" : "e-mail"}. É só digitar no app, em Criar ou recuperar senha, e escolher a senha nova.`
                : senha
                  ? `Não deu para mandar o código (${motivo ?? "sem canal"}). Repasse esta senha à pessoa: vale 48 horas, aparece só agora e o app pede para trocar no primeiro acesso.`
                  : "A senha atual deixa de funcionar. Se a conta tiver WhatsApp ou e-mail, o código vai sozinho; senão, aparece uma senha provisória de 6 números."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {senha && (
            <div className="flex items-center justify-between gap-3 rounded-md border border-border px-3 py-3">
              <code className="font-mono text-lg tracking-wider text-foreground">{senha}</code>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  navigator.clipboard?.writeText(senha).then(
                    () => toast.success("Senha copiada."),
                    () => toast.error("Não foi possível copiar."),
                  );
                }}
              >
                Copiar
              </Button>
            </div>
          )}
          <AlertDialogFooter>
            {senha || enviado ? (
              <AlertDialogAction onClick={() => fechar(false)}>Concluir</AlertDialogAction>
            ) : (
              <>
                <AlertDialogCancel disabled={busy}>Cancelar</AlertDialogCancel>
                <Button onClick={confirmar} disabled={busy}>
                  {busy ? "Redefinindo…" : "Redefinir senha"}
                </Button>
              </>
            )}
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
