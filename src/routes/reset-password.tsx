import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { painelPronto } from "@/lib/bulldog";
import { trocarSenhaProvisoria } from "@/lib/codigo-senha.functions";
import logo from "@/assets/wine-barbell-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Primeiro acesso com senha provisória (dada pela administração): a pessoa escolhe a própria senha.
export const Route = createFileRoute("/reset-password")({
  ssr: false,
  component: CriarSenha,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
  },
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow" },
      { title: "Crie sua senha — Wine Barbell Club" },
    ],
  }),
});

function CriarSenha() {
  useEffect(() => { painelPronto({ anima: false }); }, []);
  const trocar = useServerFn(trocarSenhaProvisoria);
  const [nova, setNova] = useState("");
  const [repetir, setRepetir] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (nova !== repetir) return toast.error("As duas senhas não são iguais.");
    setBusy(true);
    try {
      const sessao = await trocar({ data: { senha: nova } });
      const { error } = await supabase.auth.setSession(sessao);
      if (error) throw error;
      toast.success("Senha criada. Bora treinar!");
      navigate({ to: "/app", replace: true });
    } catch (err) {
      let msg = err instanceof Error ? err.message : "Não foi possível salvar a senha.";
      try {
        const zod = JSON.parse(msg);
        if (Array.isArray(zod) && zod[0]?.message) msg = zod[0].message;
      } catch {
        /* mensagem comum */
      }
      toast.error(msg);
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6" style={{ backgroundColor: "#000000" }}>
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <img src={logo.url} alt="Wine Barbell Club" className="mx-auto h-24 w-auto" width={512} height={768} />
        <h1 className="text-center font-display text-4xl text-gold-gradient">Crie sua senha</h1>
        <p className="text-center text-sm text-muted-foreground">
          Você entrou com uma senha provisória. Escolha a sua para continuar.
        </p>
        <div className="space-y-1.5">
          <Label htmlFor="senha">Nova senha</Label>
          <Input
            id="senha"
            type="password"
            autoComplete="new-password"
            minLength={6}
            required
            autoFocus
            value={nova}
            onChange={(e) => setNova(e.target.value)}
            placeholder="Mínimo 6 caracteres"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="repetir">Confirmar a senha</Label>
          <Input
            id="repetir"
            type="password"
            autoComplete="new-password"
            minLength={6}
            required
            value={repetir}
            onChange={(e) => setRepetir(e.target.value)}
            placeholder="Digite de novo"
          />
        </div>
        <Button type="submit" className="w-full" size="lg" disabled={busy}>
          {busy && <Loader2 className="mr-2 size-4 animate-spin" />}
          Salvar e entrar
        </Button>
      </form>
    </main>
  );
}
