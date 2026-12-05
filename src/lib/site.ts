// Dados públicos da academia, usados na página inicial (landing), nos dados
// estruturados para o Google e no sitemap. Altere aqui e tudo acompanha.

export const SITE = {
  url: "https://winebarbellclub.efcsys.com",
  nome: "Wine Barbell Club",
  sigla: "WBC",
  razaoSocial: "Wine Barbell Club Ltda.",
  cnpj: "60.107.101/0001-98",
  cidade: "Aracaju",
  uf: "SE",
  /** Endereço da academia (confirmado pelo Eric). Só aparece com `enderecoConfirmado: true`. */
  endereco: {
    rua: "Rua Dr. Bráulio Costa, 454",
    bairro: "Atalaia",
    cep: "49037-090",
  },
  enderecoConfirmado: true,
  /** @ do Instagram sem o "@" (deixe vazio enquanto não tiver). */
  instagram: "winebarbellclub",
  /** WhatsApp da academia com DDD, ex.: "(79) 99999-8877" (vazio = sem botão). */
  whatsapp: "(79) 99967-9864",
  titulo: "Wine Barbell Club — LPO e Treino Híbrido em Aracaju",
  descricao:
    "Levantamento de Peso Olímpico (LPO), treino híbrido e calistenia em Aracaju-SE. Reserve suas aulas pelo app, acompanhe o WOD do dia e treine com o Wine Barbell Club.",
  imagem: "/og.png",
} as const;

/** Link do Google Maps para a academia (pelo nome + cidade, ou pelo endereço confirmado). */
export function linkMapa() {
  const alvo = SITE.enderecoConfirmado
    ? `${SITE.nome}, ${SITE.endereco.rua} - ${SITE.endereco.bairro}, ${SITE.cidade} - ${SITE.uf}`
    : `${SITE.nome} ${SITE.cidade} ${SITE.uf}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alvo)}`;
}

/** Dados estruturados (schema.org) de academia para o Google. */
export function dadosEstruturados() {
  const endereco: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: SITE.cidade,
    addressRegion: SITE.uf,
    addressCountry: "BR",
  };
  if (SITE.enderecoConfirmado) {
    endereco.streetAddress = SITE.endereco.rua;
    endereco.postalCode = SITE.endereco.cep;
  }
  const sameAs = SITE.instagram ? [`https://www.instagram.com/${SITE.instagram}/`] : [];
  return {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    name: SITE.nome,
    alternateName: SITE.sigla,
    legalName: SITE.razaoSocial,
    taxID: SITE.cnpj,
    description: SITE.descricao,
    url: `${SITE.url}/`,
    image: `${SITE.url}${SITE.imagem}`,
    logo: `${SITE.url}/logo.png`,
    address: endereco,
    areaServed: `${SITE.cidade} - ${SITE.uf}`,
    ...(sameAs.length ? { sameAs } : {}),
    ...(SITE.whatsapp ? { telephone: "+55 79 99967-9864" } : {}),
  };
}
