import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import logo from "@/assets/wine-barbell-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { erroTelefone, maskTelefone, telefoneValido } from "@/lib/format";
import { cadastrarConta, entrarComUsuario } from "@/lib/auth-usuario.functions";
import { ondaTela, ondaTroca } from "@/lib/login-onda";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, follow" },
      { title: "Entrar — Wine Barbell Club" },
      {
        name: "description",
        content: "Acesse sua conta do Wine Barbell Club para agendar suas aulas.",
      },
      { property: "og:title", content: "Entrar — Wine Barbell Club" },
      { property: "og:description", content: "Acesse sua conta do Wine Barbell Club." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

type Mode = "login" | "signup" | "reset";

const PAINEL: Record<Mode, [string, string, string]> = {
  login: ["Bem-vindo de volta", "Bora treinar", "Entre para ver suas aulas, reservar horários e acompanhar seu plano."],
  signup: ["Primeira vez aqui?", "Entre pro crew", "Crie sua conta, escolha um plano e reserve sua primeira aula na Atalaia."],
  reset: ["Esqueceu a senha?", "Sem estresse", "Mandamos um link para o seu e-mail criar uma senha nova."],
};

function AuthPage() {
  const { session, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [usuario, setUsuario] = useState("");
  const [telefone, setTelefone] = useState("");
  const loginUsuario = useServerFn(entrarComUsuario);
  const cadastrar = useServerFn(cadastrarConta);
  const [busy, setBusy] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const entrando = useRef(false);

  // Depois de entrar: a onda cobre a tela, o painel carrega por baixo e a onda recua já nele.
  function irParaPainel() {
    return ondaTela(() => navigate({ to: "/app", replace: true }));
  }

  // Troca de tela com a onda; o conteúdo muda quando o card está todo coberto.
  function trocar(proximo: Mode) {
    if (!card.current) return setMode(proximo);
    ondaTroca(card.current, {
      onMeio: () => {
        setEnviado(false);
        setMode(proximo);
      },
    }).then((rodou) => rodou && card.current?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true }));
  }

  useEffect(() => {
    if (authLoading || !session || entrando.current) return;
    navigate({ to: "/app", replace: true });
  }, [authLoading, session, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    entrando.current = mode !== "reset"; // segura o redirecionamento automático até a onda cobrir a tela
    try {
      if (mode === "login") {
        const login = email.trim();
        if (login.includes("@")) {
          const { error } = await supabase.auth.signInWithPassword({ email: login, password: senha });
          if (error) throw error;
        } else {
          const sessao = await loginUsuario({ data: { usuario: login, senha } });
          const { error } = await supabase.auth.setSession(sessao);
          if (error) throw error;
        }
        await irParaPainel();
      } else if (mode === "signup") {
        if (!telefoneValido(telefone)) {
          throw new Error(erroTelefone(telefone) ?? "Informe seu WhatsApp com DDD.");
        }
        const sessao = await cadastrar({
          data: { nome, usuario, email: email.trim(), telefone, senha },
        });
        const { error } = await supabase.auth.setSession(sessao);
        if (error) throw error;
        toast.success("Conta criada! Bem-vindo ao Wine Barbell Club.");
        await irParaPainel();
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setEnviado(true);
        toast.success("Enviamos um link de recuperação para seu e-mail.");
      }
    } catch (err) {
      entrando.current = false;
      let msg = err instanceof Error ? err.message : "Erro inesperado";
      try {
        const zod = JSON.parse(msg);
        if (Array.isArray(zod) && zod[0]?.message) msg = zod[0].message;
      } catch {
        /* mensagem comum */
      }
      toast.error(
        msg.includes("Invalid login")
          ? "Usuário, e-mail ou senha incorretos."
          : msg.includes("already registered")
            ? "Este e-mail já está cadastrado."
            : msg,
      );
    } finally {
      setBusy(false);
    }
  }

  // Google pelo botão do próprio Google (GIS): a tela de contas mostra o domínio
  // do Wine, não o do Supabase. Só aparece com VITE_GOOGLE_LOGIN=1 no .env.
  const googleAtivo = import.meta.env.VITE_GOOGLE_LOGIN === "1";

  async function handleGoogle(token: string, nonce: string) {
    setBusy(true);
    entrando.current = true;
    const { error } = await supabase.auth.signInWithIdToken({ provider: "google", token, nonce });
    if (error) {
      entrando.current = false;
      toast.error("Não foi possível entrar com o Google.");
      setBusy(false);
      return;
    }
    await irParaPainel();
  }

  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-4 py-8"
      style={{ backgroundColor: "#000000" }}
    >
      <div ref={card} className={`login-card${mode === "signup" ? " signup" : ""}`}>
        <div className="login-rim" aria-hidden="true" />
        <div className="login-brand">
          <div className="login-chk" aria-hidden="true" />
          <img src={logo.url} alt="Wine Barbell Club" className="login-logo" width={512} height={768} />
          <p className="login-tag">{PAINEL[mode][0]}</p>
          <h1 className="login-title">{PAINEL[mode][1]}</h1>
          <p className="login-text">{PAINEL[mode][2]}</p>
        </div>

        <div className="login-side">
        <h2 className="font-display text-[44px] leading-none tracking-wide text-foreground">
          {mode === "signup" ? "Criar conta" : mode === "reset" ? "Recuperar senha" : "Entrar"}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "signup"
            ? "Leva um minuto. Sem confirmação por e-mail."
            : mode === "reset"
              ? "Informe o e-mail da sua conta."
              : "Use seu usuário ou e-mail."}
        </p>

        {enviado ? (
          <div className="mt-8 rounded-xl border border-border bg-surface p-5 text-center">
            <p className="text-sm text-foreground">
              Verifique sua caixa de entrada em <strong>{email}</strong>.
            </p>
            <Button
              variant="ghost"
              className="mt-4 w-full"
              onClick={() => trocar("login")}
            >
              Voltar para o login
            </Button>
          </div>
        ) : (
          <>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === "signup" && (
                <div className="space-y-1.5">
                  <Label htmlFor="nome">Nome completo</Label>
                  <Input
                    id="nome"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                    maxLength={120}
                    placeholder="Seu nome"
                  />
                </div>
              )}
              {mode === "signup" && (
                <div className="space-y-1.5">
                  <Label htmlFor="usuario">Nome de usuário</Label>
                  <Input
                    id="usuario"
                    autoComplete="username"
                    autoCapitalize="none"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value.toLowerCase().replace(/[^a-z0-9._]/g, ""))}
                    required
                    minLength={3}
                    maxLength={20}
                    placeholder="ex.: joao.silva"
                  />
                  <p className="text-[11px] text-muted-foreground">Use para entrar. Letras, números, ponto ou _.</p>
                </div>
              )}
              {mode === "signup" && (
                <div className="space-y-1.5">
                  <Label htmlFor="telefone">WhatsApp</Label>
                  <Input
                    id="telefone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    value={telefone}
                    onChange={(e) => setTelefone(maskTelefone(e.target.value))}
                    required
                    aria-invalid={Boolean(telefone && erroTelefone(telefone))}
                    placeholder="(79)99999-9999"
                  />
                  <p className={`text-[11px] ${telefone && erroTelefone(telefone) ? "text-destructive" : "text-muted-foreground"}`}>
                    {(telefone && erroTelefone(telefone)) || "Obrigatório. É por ele que o estúdio fala com você."}
                  </p>
                </div>
              )}
              <div className="space-y-1.5">
                <Label htmlFor="email">
                  {mode === "login" ? "Usuário ou e-mail" : mode === "signup" ? "E-mail (opcional)" : "E-mail"}
                </Label>
                <Input
                  id="email"
                  type={mode === "login" ? "text" : "email"}
                  autoComplete={mode === "login" ? "username" : "email"}
                  autoCapitalize="none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required={mode !== "signup"}
                  maxLength={255}
                  placeholder={mode === "login" ? "usuário ou voce@email.com" : "voce@email.com"}
                />
                {mode === "signup" && (
                  <p className="text-[11px] text-muted-foreground">Sem e-mail, a recuperação de senha é feita pela administração.</p>
                )}
              </div>
              {mode !== "reset" && (
                <div className="space-y-1.5">
                  <Label htmlFor="senha">Senha</Label>
                  <Input
                    id="senha"
                    type="password"
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                    minLength={6}
                    placeholder="••••••••"
                  />
                </div>
              )}
              <Button type="submit" className="w-full" size="lg" disabled={busy}>
                {busy && <Loader2 className="mr-2 size-4 animate-spin" />}
                {mode === "login" ? "Entrar" : mode === "signup" ? "Criar conta" : "Enviar link"}
              </Button>
            </form>

            {mode !== "reset" && googleAtivo && (
              <>
                <div className="my-5 flex items-center gap-3">
                  <span className="h-px flex-1 bg-border" />
                  <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                    ou
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <BotaoGoogle onCredencial={handleGoogle} disabled={busy} />
              </>
            )}

            <div className="mt-6 space-y-2 text-center text-sm">
              {mode === "login" && (
                <>
                  <button
                    type="button"
                    className="text-muted-foreground underline-offset-4 hover:underline"
                    onClick={() => trocar("reset")}
                  >
                    Esqueci minha senha
                  </button>
                  <p className="text-muted-foreground">
                    Não tem conta?{" "}
                    <button
                      type="button"
                      className="font-semibold text-primary"
                      onClick={() => trocar("signup")}
                    >
                      Criar agora
                    </button>
                  </p>
                </>
              )}
              {mode !== "login" && (
                <button
                  type="button"
                  className="text-muted-foreground underline-offset-4 hover:underline"
                  onClick={() => trocar("login")}
                >
                  Voltar para o login
                </button>
              )}
            </div>
          </>
        )}
        </div>
      </div>
      <p className="mt-6 text-center text-[11px] text-muted-foreground">
        v{__APP_VERSION__}
      </p>
      <a href="/privacidade" className="mt-1 text-center text-[11px] text-muted-foreground underline-offset-4 hover:underline">
        Política de privacidade
      </a>
    </main>
  );
}

// Client ID do OAuth (público por natureza; vai no navegador de qualquer jeito).
const GOOGLE_CLIENT_ID =
  import.meta.env.VITE_GOOGLE_CLIENT_ID ||
  "462534113463-t2lrtopm4ahlhqur7oae7rv6fuha7cg3.apps.googleusercontent.com";

type Gsi = {
  accounts: {
    id: {
      initialize: (o: Record<string, unknown>) => void;
      renderButton: (el: HTMLElement, o: Record<string, unknown>) => void;
    };
  };
};

let gsiPromise: Promise<Gsi> | null = null;
function carregarGsi(): Promise<Gsi> {
  const w = window as unknown as { google?: Gsi };
  if (w.google?.accounts?.id) return Promise.resolve(w.google);
  gsiPromise ??= new Promise<Gsi>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client";
    s.async = true;
    s.onload = () => (w.google ? resolve(w.google) : reject(new Error("GIS")));
    s.onerror = () => {
      gsiPromise = null;
      reject(new Error("GIS"));
    };
    document.head.appendChild(s);
  });
  return gsiPromise;
}

async function sha256Hex(texto: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

function BotaoGoogle({
  onCredencial,
  disabled,
}: {
  onCredencial: (token: string, nonce: string) => void;
  disabled: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const cb = useRef(onCredencial);
  cb.current = onCredencial;

  useEffect(() => {
    let vivo = true;
    (async () => {
      try {
        const google = await carregarGsi();
        // O Google recebe o hash; o Supabase confere com o nonce original.
        const nonce = crypto.randomUUID();
        const hash = await sha256Hex(nonce);
        if (!vivo || !ref.current) return;
        google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          nonce: hash,
          ux_mode: "popup",
          callback: (r: { credential?: string }) => r.credential && cb.current(r.credential, nonce),
        });
        google.accounts.id.renderButton(ref.current, {
          theme: "filled_black",
          size: "large",
          shape: "pill",
          text: "continue_with",
          locale: "pt-BR",
          width: Math.min(ref.current.offsetWidth || 320, 400),
        });
      } catch {
        if (vivo) toast.error("Não foi possível carregar o login com Google.");
      }
    })();
    return () => {
      vivo = false;
    };
  }, []);

  return (
    <div
      ref={ref}
      className="flex min-h-11 w-full justify-center"
      style={disabled ? { pointerEvents: "none", opacity: 0.6 } : undefined}
    />
  );
}
