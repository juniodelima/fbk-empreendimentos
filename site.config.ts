/** Dados da FBK. Campo com `null` não aparece no site: preencha só com dado real. */
export const site = {
  nome: "FBK Empreendimentos",
  responsavel: "Ennio Tavares",
  whatsapp: "5561998779514",
  telefone: "(61) 99877-9514",
  instagram: "https://instagram.com/fbkempreendimentos",
  endereco: "SIA Trecho 2, Lotes 1545 a 1595, Sala 103",
  cidade: "Brasília",
  uf: "DF",
  geo: { lat: -15.8033361, lng: -47.9660301 },

  /** Fábrica parceira. Trocar aqui muda o nome no site todo. */
  fabrica: "Futura Ambientes" as string | null,

  dominio: null as string | null, // ex.: "https://seudominio.com.br"
  email: null as string | null,
  cep: null as string | null,
  horario: null as string | null,
  prazoMedio: null as string | null,
  garantia: null as string | null,
};

export const linkWhatsApp = (mensagem = "Olá! Vi o site da FBK e quero conversar sobre um projeto.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
export const linkMapa = `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`;
