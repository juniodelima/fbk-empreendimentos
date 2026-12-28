/** Dados da FBK. Campo com `null` não aparece no site: preencha só com dado real. */
export const site = {
  nome: "FBK Empreendimentos",
  whatsapp: "5561998779514",
  telefone: "(61) 99877-9514",
  instagram: "https://instagram.com/fbkempreendimentos",
  endereco: "SIA Trecho 2, Lotes 1545 a 1595, Sala 103",
  cidade: "Brasília",
  uf: "DF",
  geo: { lat: -15.8033361, lng: -47.9660301 },

  dominio: null as string | null, // ex.: "https://seudominio.com.br"
  email: null as string | null,
  cnpj: null as string | null,
  cep: null as string | null,
  horario: null as string | null,
  anosDeMercado: null as number | null,
  projetosEntregues: null as number | null,
  prazoMedio: null as string | null,
  garantia: null as string | null,
  fabricaPropria: null as boolean | null,
  materiais: null as string | null,
  regioes: null as string[] | null,
  depoimentos: null as { nome: string; texto: string }[] | null,
  notaGoogle: null as { nota: number; avaliacoes: number } | null,
};

export const linkWhatsApp = (mensagem = "Olá! Vi o site da FBK e quero conversar sobre um projeto.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
