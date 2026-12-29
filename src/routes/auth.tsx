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
import { entrarComBulldog, painelPronto, prepararBulldog } from "@/lib/bulldog";
import { ondaTroca } from "@/lib/login-onda";
import { confirmarCodigoSenha, pedirCodigoSenha, verificarCodigoSenha } from "@/lib/codigo-senha.functions";
import { CodigoOtp, type EstadoOtp } from "@/components/CodigoOtp";
import { SegundaEtapa, etapaPendente } from "@/components/SegundaEtapa";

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

type Mode = "login" | "signup" | "reset" | "mfa";

const PAINEL: Record<Mode, [string, string, string]> = {
  login: ["Bem-vindo de volta", "Bora treinar", "Entre para ver suas aulas, reservar horários e acompanhar seu plano."],
  signup: ["Primeira vez aqui?", "Entre pro crew", "Crie sua conta, escolha um plano e reserve sua primeira aula na Atalaia."],
  reset: ["Criar ou recuperar senha", "Sem estresse", "Mandamos um código de 6 números pelo WhatsApp ou pelo e-mail da sua conta."],
  mfa: ["Área da administração", "Mais uma etapa", "Conta de administração entra com a senha e o código do Google Authenticator."],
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
  const card = useRef<HTMLDivElement>(null);
  const entrando = useRef(false);

  // Depois de entrar: o bulldog cobre a tela, o painel carrega por baixo e ele abre caminho.
  function irParaPainel() {
    return entrarComBulldog(() => navigate({ to: "/app", replace: true }));
  }

  // Conta com Google Authenticator (administração): pede o código no próprio card antes do bulldog.
  // Admin que ainda não cadastrou vai para o painel e o app pede o cadastro lá (_authenticated).
  async function depoisDaSenha() {
    if ((await etapaPendente().catch(() => "ok")) === "codigo") return trocar("mfa");
    await irParaPainel();
  }

  // Troca de tela com a onda; o conteúdo muda quando o card está todo coberto.
  function trocar(proximo: Mode) {
    if (!card.current) return setMode(proximo);
    ondaTroca(card.current, {
      onMeio: () => setMode(proximo),
    }).then((rodou) => rodou && card.current?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true }));
  }

  useEffect(prepararBulldog, []);

  useEffect(() => {
    if (!authLoading && !session) painelPronto({ anima: false }); // sessão salva venceu: mostra o login
    if (authLoading || !session || entrando.current) return;
    navigate({ to: "/app", replace: true });
  }, [authLoading, session, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    entrando.current = true; // segura o redirecionamento automático até o bulldog cobrir a tela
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
        await depoisDaSenha();
      } else {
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
      }
    } catch (err) {
      entrando.current = false;
      const msg = mensagemErro(err);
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
    await depoisDaSenha();
    setBusy(false);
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
          <img src={logo.url} alt="Wine Barbell Club" className="login-logo" width={612} height={900} />
          <p className="login-tag">{PAINEL[mode][0]}</p>
          <h1 className="login-title">{PAINEL[mode][1]}</h1>
          <p className="login-text">{PAINEL[mode][2]}</p>
        </div>

        <div className="login-side">
        <h2 className="font-display text-[44px] leading-none tracking-wide text-foreground">
          {mode === "signup" ? "Criar conta" : mode === "reset" ? "Recuperar senha" : mode === "mfa" ? "Código" : "Entrar"}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "signup"
            ? "Leva um minuto. Sem confirmação por e-mail."
            : mode === "reset"
              ? "O código vale 10 minutos."
              : mode === "mfa"
                ? "Do Google Authenticator, muda a cada 30 segundos."
                : "Use seu usuário ou e-mail."}
        </p>

        {mode === "mfa" ? (
          <SegundaEtapa
            modo="codigo"
            onPronto={() => void irParaPainel()}
            onSair={async () => {
              await supabase.auth.signOut();
              entrando.current = false;
              setSenha("");
              trocar("login");
            }}
          />
        ) : mode === "reset" ? (
          <RecuperarSenha
            loginInicial={email}
            onVoltar={() => trocar("login")}
            onEntrou={async (sessao) => {
              entrando.current = true;
              const { error } = await supabase.auth.setSession(sessao);
              if (error) {
                entrando.current = false;
                throw error;
              }
              toast.success("Senha salva. Bem-vindo de volta!");
              await depoisDaSenha();
            }}
          />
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
                  {mode === "login" ? "Usuário ou e-mail" : "E-mail (opcional)"}
                </Label>
                <Input
                  id="email"
                  type={mode === "login" ? "text" : "email"}
                  autoComplete={mode === "login" ? "username" : "email"}
                  autoCapitalize="none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required={mode === "login"}
                  maxLength={255}
                  placeholder={mode === "login" ? "usuário ou voce@email.com" : "voce@email.com"}
                />
              </div>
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
              <Button type="submit" className="w-full" size="lg" disabled={busy}>
                {busy && <Loader2 className="mr-2 size-4 animate-spin" />}
                {mode === "login" ? "Entrar" : "Criar conta"}
              </Button>
            </form>

            {googleAtivo && (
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
                    Criar ou recuperar senha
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

/** Mensagem legível de um erro de servidor (o zod chega como JSON). */
function mensagemErro(err: unknown) {
  let msg = err instanceof Error ? err.message : "Erro inesperado";
  try {
    const zod = JSON.parse(msg);
    if (Array.isArray(zod) && zod[0]?.message) msg = zod[0].message;
  } catch {
    /* mensagem comum */
  }
  return msg;
}

type Sessao = { access_token: string; refresh_token: string };

/** Criar ou recuperar senha com código de 6 números (WhatsApp ou e-mail). */
function RecuperarSenha({
  loginInicial,
  onVoltar,
  onEntrou,
}: {
  loginInicial: string;
  onVoltar: () => void;
  onEntrou: (s: Sessao) => Promise<void>;
}) {
  const pedir = useServerFn(pedirCodigoSenha);
  const verificar = useServerFn(verificarCodigoSenha);
  const confirmar = useServerFn(confirmarCodigoSenha);
  const [etapa, setEtapa] = useState<"pedir" | "codigo" | "senha">("pedir");
  const [login, setLogin] = useState(loginInicial.trim());
  const [aviso, setAviso] = useState("");
  const [codigo, setCodigo] = useState("");
  const [estado, setEstado] = useState<EstadoOtp>("digitando");
  const [nova, setNova] = useState("");
  const [repetir, setRepetir] = useState("");
  const [busy, setBusy] = useState(false);

  async function enviarCodigo(e?: React.FormEvent) {
    e?.preventDefault();
    setBusy(true);
    try {
      const r = await pedir({ data: { login } });
      setAviso(r.aviso);
      setCodigo("");
      setEstado("digitando");
      setEtapa("codigo");
    } catch (err) {
      toast.error(mensagemErro(err));
    } finally {
      setBusy(false);
    }
  }

  async function digitar(v: string) {
    setCodigo(v);
    if (estado === "erro") setEstado("digitando");
    if (v.length < 6) return;
    setEstado("conferindo");
    try {
      await verificar({ data: { login, codigo: v } });
      setEstado("ok");
    } catch (err) {
      setEstado("erro");
      toast.error(mensagemErro(err));
      setTimeout(() => setCodigo(""), 400);
    }
  }

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    if (nova !== repetir) return toast.error("As duas senhas não são iguais.");
    setBusy(true);
    try {
      const sessao = await confirmar({ data: { login, codigo, senha: nova } });
      await onEntrou(sessao);
    } catch (err) {
      toast.error(mensagemErro(err));
      setBusy(false);
    }
  }

  const voltar = (
    <div className="mt-6 space-y-2 text-center text-sm">
      {etapa === "codigo" && (
        <button
          type="button"
          className="block w-full font-semibold text-primary disabled:opacity-50"
          disabled={busy}
          onClick={() => enviarCodigo()}
        >
          Reenviar código
        </button>
      )}
      <button type="button" className="text-muted-foreground underline-offset-4 hover:underline" onClick={onVoltar}>
        Voltar para entrar
      </button>
    </div>
  );

  if (etapa === "pedir") {
    return (
      <>
        <form onSubmit={enviarCodigo} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="login-codigo">Usuário ou e-mail</Label>
            <Input
              id="login-codigo"
              autoComplete="username"
              autoCapitalize="none"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              required
              maxLength={255}
              placeholder="usuário ou voce@email.com"
            />
          </div>
          <Button type="submit" className="w-full" size="lg" disabled={busy}>
            {busy && <Loader2 className="mr-2 size-4 animate-spin" />}
            Enviar código
          </Button>
        </form>
        {voltar}
      </>
    );
  }

  if (etapa === "codigo") {
    return (
      <>
        <p className="mt-6 text-sm text-muted-foreground">{aviso}</p>
        <div className="mt-6">
          <CodigoOtp valor={codigo} onChange={digitar} estado={estado} onFimOk={() => setEtapa("senha")} />
        </div>
        {voltar}
      </>
    );
  }

  return (
    <>
      <form onSubmit={salvar} className="otp-libera mt-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="nova-senha">Nova senha</Label>
          <Input
            id="nova-senha"
            type="password"
            autoComplete="new-password"
            value={nova}
            onChange={(e) => setNova(e.target.value)}
            required
            minLength={6}
            autoFocus
            placeholder="Mínimo 6 caracteres"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="repetir-senha">Confirmar a senha</Label>
          <Input
            id="repetir-senha"
            type="password"
            autoComplete="new-password"
            value={repetir}
            onChange={(e) => setRepetir(e.target.value)}
            required
            minLength={6}
            placeholder="Digite de novo"
          />
        </div>
        <Button type="submit" className="w-full" size="lg" disabled={busy}>
          {busy && <Loader2 className="mr-2 size-4 animate-spin" />}
          Salvar e entrar
        </Button>
      </form>
      {voltar}
    </>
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
