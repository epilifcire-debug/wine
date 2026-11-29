import { MessageCircle } from "lucide-react";
import { useAuth } from "@/lib/auth";

/** 5579999998877 a partir de "(79)99999-8877" (DDD + número; acrescenta o 55 do Brasil). */
export function linkWhatsapp(telefone?: string | null, mensagem?: string) {
  let d = String(telefone ?? "").replace(/\D/g, "");
  if (d.length === 10 || d.length === 11) d = `55${d}`;
  if (d.length < 12 || d.length > 13) return null;
  const texto = mensagem ? `?text=${encodeURIComponent(mensagem)}` : "";
  return `https://wa.me/${d}${texto}`;
}

/**
 * Botão que abre a conversa do WhatsApp com o número informado
 * (app no celular, WhatsApp Web no computador). Sem número válido, não aparece.
 */
export function WhatsAppButton({
  telefone,
  nome,
  className = "",
}: {
  telefone?: string | null;
  nome?: string | null;
  className?: string;
}) {
  const { perfil } = useAuth();
  const primeiro = (nome ?? "").trim().split(/\s+/)[0];
  // Quem clicou se apresenta: "Olá, Daniela! Aqui é Eric, do Wine Barbell Club."
  const quem = (perfil?.nome ?? "").trim().split(/\s+/)[0];
  const saudacao = primeiro ? `Olá, ${primeiro}!` : "Olá!";
  const apresentacao = quem ? `Aqui é ${quem}, do Wine Barbell Club.` : "Aqui é do Wine Barbell Club.";
  const href = linkWhatsapp(telefone, `${saudacao} ${apresentacao}`);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Abrir conversa no WhatsApp${nome ? ` com ${nome}` : ""}`}
      title="Abrir no WhatsApp"
      onClick={(e) => e.stopPropagation()}
      className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-[#25D366]/50 text-[#25D366] transition-colors hover:bg-[#25D366]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] ${className}`}
    >
      <MessageCircle className="size-3.5" />
    </a>
  );
}
