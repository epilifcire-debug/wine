import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { CodigoOtp, type EstadoOtp } from "@/components/CodigoOtp";

// Duas etapas com o Google Authenticator para Administrador e Admin Master (MFA TOTP do próprio Supabase).
// O banco só libera o que é de admin com a sessão que passou pelo código ("aal2"): supabase/pendente/v1.28.0_duas_etapas.sql.
// Ver docs/duas-etapas.md.

export type Etapa = "ok" | "codigo" | "cadastrar";

/** "ok" (sessão já passou pelo código), "codigo" (tem autenticador, falta o código) ou "cadastrar" (ainda não tem). */
export async function etapaPendente(): Promise<Etapa> {
  const { data, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (error) throw error;
  if (data.currentLevel === "aal2") return "ok";
  return data.nextLevel === "aal2" ? "codigo" : "cadastrar";
}

// Cadastro que ficou pela metade (QR gerado, código nunca confirmado) impede outro com o mesmo nome.
async function limparPendentes() {
  const { data } = await supabase.auth.mfa.listFactors();
  for (const f of data?.all ?? []) {
    if (f.factor_type === "totp" && f.status !== "verified") await supabase.auth.mfa.unenroll({ factorId: f.id });
  }
}

function mensagem(e: unknown) {
  const t = String((e as { message?: string })?.message ?? e ?? "");
  if (t === "sem-fator") return "Não encontrei o autenticador desta conta. Saia e entre de novo.";
  if (/rate|too many|429/i.test(t)) return "Muitas tentativas. Espere alguns minutos e tente de novo.";
  if (/invalid|code|totp|challenge/i.test(t)) return "Código incorreto. Confira se o horário do celular está automático.";
  return "Não deu para conferir agora. Verifique a internet e tente de novo.";
}

type Fator = { id: string; qr?: string; uri?: string; segredo?: string };

/** Passo depois da senha: código de 6 números ou, na primeira vez, o cadastro com QR. */
export function SegundaEtapa({
  modo,
  onPronto,
  onSair,
}: {
  modo: Exclude<Etapa, "ok">;
  onPronto: () => void;
  onSair: () => void;
}) {
  const [fator, setFator] = useState<Fator | null>(null);
  const [codigo, setCodigo] = useState("");
  const [estado, setEstado] = useState<EstadoOtp>("digitando");
  const [erro, setErro] = useState("");
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    let vivo = true;
    (async () => {
      try {
        if (modo === "codigo") {
          const { data, error } = await supabase.auth.mfa.listFactors();
          if (error) throw error;
          const f = data.totp.find((x) => x.status === "verified");
          if (!f) throw new Error("sem-fator");
          if (vivo) setFator({ id: f.id });
          return;
        }
        await limparPendentes();
        const { data, error } = await supabase.auth.mfa.enroll({
          factorType: "totp",
          friendlyName: `Google Authenticator ${Date.now()}`,
          issuer: "Wine Barbell Club",
        });
        if (error) throw error;
        if (vivo) setFator({ id: data.id, qr: data.totp.qr_code, uri: data.totp.uri, segredo: data.totp.secret });
      } catch (e) {
        if (vivo) setErro(mensagem(e));
      }
    })();
    return () => {
      vivo = false;
    };
  }, [modo]);

  async function digitar(v: string) {
    setCodigo(v);
    if (estado === "erro") setEstado("digitando");
    if (v.length < 6 || !fator) return;
    setEstado("conferindo");
    setErro("");
    const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: fator.id, code: v });
    if (error) {
      setEstado("erro");
      setErro(mensagem(error));
      setTimeout(() => setCodigo(""), 400);
      return;
    }
    setEstado("ok");
  }

  const cadastro = modo === "cadastrar";
  return (
    <div className="mt-6 space-y-5">
      <p className="text-sm text-muted-foreground">
        {cadastro
          ? "Conta de administração agora entra com a senha e um código do Google Authenticator. Leia o QR com o app e digite o código de 6 números."
          : 'Abra o Google Authenticator e digite o código de "Wine Barbell Club".'}
      </p>

      {cadastro && fator?.qr && (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card/60 p-4">
          <img src={fator.qr} alt="QR para o Google Authenticator" width={184} height={184} className="rounded-lg bg-white p-2" />
          <Button asChild variant="outline" size="sm">
            <a href={fator.uri}>Abrir no autenticador</a>
          </Button>
          <button
            type="button"
            className="text-xs text-muted-foreground underline-offset-4 hover:underline"
            onClick={() =>
              navigator.clipboard.writeText(fator.segredo ?? "").then(
                () => setCopiado(true),
                () => setCopiado(false),
              )
            }
          >
            {copiado ? "Chave copiada" : "Copiar chave"}
          </button>
          <p className="break-all text-center text-[11px] text-muted-foreground">{fator.segredo}</p>
        </div>
      )}

      {fator ? (
        <CodigoOtp valor={codigo} onChange={digitar} estado={estado} onFimOk={onPronto} />
      ) : (
        !erro && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground" aria-live="polite">
            <Loader2 className="size-4 animate-spin" /> {cadastro ? "Gerando o QR…" : "Carregando…"}
          </p>
        )
      )}
      {erro && (
        <p role="alert" className="text-sm font-semibold text-destructive">
          {erro}
        </p>
      )}

      <button
        type="button"
        className="block w-full text-center text-sm text-muted-foreground underline-offset-4 hover:underline"
        onClick={onSair}
      >
        Sair
      </button>
    </div>
  );
}
