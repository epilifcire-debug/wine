import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/privacidade")({
  component: Privacidade,
  head: () => ({
    meta: [
      { title: `Política de privacidade — ${SITE.nome}` },
      { name: "description", content: `Como o ${SITE.nome} coleta, usa e protege seus dados.` },
      { property: "og:title", content: `Política de privacidade — ${SITE.nome}` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/privacidade` }],
  }),
});

const ATUALIZADA = "14 de dezembro de 2026";

function Privacidade() {
  const e = SITE.endereco;
  return (
    <main className="min-h-screen px-5 py-12 text-white/80" style={{ backgroundColor: "#000000" }}>
      <article className="mx-auto max-w-2xl space-y-6 text-sm leading-relaxed">
        <header className="space-y-2">
          <Link to="/" className="text-xs text-white/50 hover:text-white">
            ← {SITE.nome}
          </Link>
          <h1 className="font-display text-3xl text-gold-gradient">Política de privacidade</h1>
          <p className="text-xs text-white/50">Atualizada em {ATUALIZADA}</p>
        </header>

        <Secao titulo="Quem somos">
          O {SITE.nome} ({SITE.razaoSocial}, CNPJ {SITE.cnpj}), localizado na {e.rua}, {e.bairro},{" "}
          {SITE.cidade}-{SITE.uf}, CEP {e.cep}, é o controlador dos dados tratados neste site e no
          app de agendamento ({SITE.url}).
        </Secao>

        <Secao titulo="Dados que coletamos">
          <ul className="list-disc space-y-1 pl-5">
            <li>Cadastro: nome, nome de usuário, e-mail (opcional) e número de WhatsApp.</li>
            <li>
              Login com Google: nome, e-mail e foto do perfil da sua Conta do Google. Não temos
              acesso à sua senha do Google nem a outros dados da conta.
            </li>
            <li>
              Uso do app: plano contratado, situação de pagamento, reservas e presença nas aulas.
            </li>
            <li>Dados técnicos necessários para manter você conectado (sessão de login).</li>
          </ul>
        </Secao>

        <Secao titulo="Para que usamos">
          <ul className="list-disc space-y-1 pl-5">
            <li>Criar e manter sua conta e permitir que você reserve aulas.</li>
            <li>Gerenciar seu plano e entrar em contato sobre pagamento.</li>
            <li>
              Enviar avisos pelo WhatsApp, como confirmações de reserva e mudanças de horário.
            </li>
          </ul>
          Não vendemos seus dados e não os usamos para publicidade.
        </Secao>

        <Secao titulo="Com quem compartilhamos">
          Os dados ficam armazenados em provedores de infraestrutura contratados para hospedar o app
          (banco de dados e servidores), que os tratam apenas em nosso nome. As mensagens de aviso
          são enviadas pelo WhatsApp. Fora isso, só compartilhamos dados quando exigido por lei.
        </Secao>

        <Secao titulo="Dados do Google">
          O uso das informações recebidas das APIs do Google segue a Política de Dados do Usuário
          dos Serviços de API do Google, incluindo os requisitos de uso limitado. Usamos esses dados
          apenas para identificar você no login.
        </Secao>

        <Secao titulo="Por quanto tempo guardamos">
          Enquanto sua conta estiver ativa. Se você pedir a exclusão, apagamos seus dados, exceto o
          que a lei nos obrigar a manter (por exemplo, registros financeiros).
        </Secao>

        <Secao titulo="Seus direitos (LGPD)">
          Você pode pedir acesso, correção, exclusão ou portabilidade dos seus dados, e revogar seu
          consentimento, a qualquer momento, pelos contatos abaixo.
        </Secao>

        <Secao titulo="Contato">
          {SITE.whatsapp && <>WhatsApp {SITE.whatsapp}</>}
          {SITE.instagram && <> · Instagram @{SITE.instagram}</>}
          <br />
          {e.rua}, {e.bairro}, {SITE.cidade}-{SITE.uf}
        </Secao>

        <footer className="border-t border-white/10 pt-6 text-center text-xs text-white/50">
          by:{" "}
          <a
            href="https://www.efcsys.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            efcsys
          </a>
          <p className="mt-1 text-[11px]">v{__APP_VERSION__}</p>
        </footer>
      </article>
    </main>
  );
}

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="font-display text-lg text-white">{titulo}</h2>
      <div className="space-y-2">{children}</div>
    </section>
  );
}
