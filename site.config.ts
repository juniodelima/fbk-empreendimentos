/** Dados da FBK. Campo com `null` não aparece no site: preencha só com dado real. */
export const site = {
  nome: "FBK Empreendimentos",
  responsavel: "Ennio Tavares",
  whatsapp: "5561998779514",
  telefone: "(61) 99877-9514",
  instagram: "https://instagram.com/fbkempreendimentos",
  edificio: "Edifício Pinheiro",
  endereco: "SIA Trecho 2, Lotes 1545 a 1595, Sala 103",
  cidade: "Brasília",
  uf: "DF",
  geo: { lat: -15.8033361, lng: -47.9660301 },

  /** Fábrica parceira. Trocar aqui muda o nome no site todo. */
  fabrica: "Futura Ambientes" as string | null,

  /** Selo "Reclame Aqui: nada consta" no rodapé. Se surgir alguma reclamação, troque para false. */
  reclameAquiNadaConsta: true,

  dominio: null as string | null, // ex.: "https://seudominio.com.br"
  email: null as string | null,
  cep: null as string | null,
  horario: null as string | null,
  prazoMedio: null as string | null,
  garantia: null as string | null,
};

export const linkWhatsApp = (mensagem = "Olá! Vi o site da FBK e quero conversar sobre um projeto.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
/** Abre a rota até o escritório, saindo de onde a pessoa está. */
export const linkRota = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;
export const linkWaze = `https://waze.com/ul?ll=${site.geo.lat},${site.geo.lng}&navigate=yes`;
export const linkMapa = `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`;

/** Enquanto a FBK escolhe o visual, o site mostra o seletor 1 2 3. Escolhida a versão, troque para false. */
export const comparandoVersoes = true;
export type Versao = 1 | 2 | 3;
export const inicio = (v: Versao) => (v === 1 ? "/" : `/versao-${v}/`);
