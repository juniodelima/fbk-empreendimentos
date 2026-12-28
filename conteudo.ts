export type Foto = { src: string; alt: string; w: number; h: number };

export const fotos = {
  "ferri-fachada": { src: "ferri-fachada", alt: "Fachada da loja Ferri à noite, com a vitrine de madeira acesa", w: 1200, h: 1408 },
  "ferri-estante": { src: "ferri-estante", alt: "Estante de madeira com nichos iluminados na loja Ferri", w: 1200, h: 928 },
  "ferri-vitrine": { src: "ferri-vitrine", alt: "Expositor de madeira integrado à vitrine da Ferri", w: 1200, h: 1312 },
  "ferri-balcao": { src: "ferri-balcao", alt: "Balcão de atendimento em madeira com o nome Ferri vazado", w: 1197, h: 1500 },
  "ferri-prateleiras": { src: "ferri-prateleiras", alt: "Estante com estrutura metálica preta e prateleiras de madeira iluminadas na Ferri", w: 1120, h: 960 },
  "divino-loja": { src: "divino-loja", alt: "Loja Divino Fogão com balcão ripado e parede verde", w: 1600, h: 1020 },
  "divino-buffet": { src: "divino-buffet", alt: "Buffet em madeira ripada do restaurante Divino Fogão", w: 1197, h: 1500 },
  "divino-teto": { src: "divino-teto", alt: "Teto com treliça de madeira e iluminação no Divino Fogão", w: 1008, h: 992 },
  "divino-fachada": { src: "divino-fachada", alt: "Fachada lateral do Divino Fogão com painel ripado", w: 829, h: 1500 },
  "total-quarto": { src: "total-quarto", alt: "Quarto do Hospital Total Health com painel e armários de madeira", w: 1600, h: 937 },
  "total-painel": { src: "total-painel", alt: "Painel de madeira com luz embutida na recepção do Total Health", w: 900, h: 1110 },
  "total-recepcao": { src: "total-recepcao", alt: "Divisória vazada de madeira na recepção do Total Health", w: 780, h: 1560 },
  "cozinha-dia": { src: "cozinha-dia", alt: "Cozinha planejada em grafite e madeira com bancada clara e iluminação embutida", w: 2400, h: 1598 },
  "jantar": { src: "jantar", alt: "Área de jantar com armários planejados e bancada iluminada", w: 1600, h: 1574 },
  "sala": { src: "sala", alt: "Sala de estar e jantar com painel ripado de madeira", w: 1600, h: 1067 },
  "casa-aparador": { src: "casa-aparador", alt: "Aparador suspenso de madeira vazada em sala com piso espinha de peixe", w: 1500, h: 1035 },
  "casa-bar": { src: "casa-bar", alt: "Bar curvo com adega e prateleiras suspensas", w: 1125, h: 1500 },
  "casa-closet": { src: "casa-closet", alt: "Closet planejado com portas de correr espelhadas", w: 1125, h: 1500 },
  "casa-penteadeira": { src: "casa-penteadeira", alt: "Penteadeira de linhas curvas com armários superiores", w: 967, h: 1500 },
  "casa-painel": { src: "casa-painel", alt: "Painel ripado com fita de LED embutida", w: 900, h: 1500 },
  "escritorio": { src: "escritorio", alt: "Sala de reunião com mesa e cadeiras de madeira", w: 1200, h: 1600 },
  "empresa-armarios": { src: "empresa-armarios", alt: "Armários individuais com fechadura e luz de LED na base", w: 807, h: 1177 },
} satisfies Record<string, Foto>;

export type NomeFoto = keyof typeof fotos;

export const ambientes: { nome: string; foto: NomeFoto; texto: string; itens: string; botao: string; msg: string }[] = [
  { nome: "Cozinhas", foto: "cozinha-dia", texto: "Tudo ao alcance, nada sobrando. Desenhamos a cozinha a partir da sua rotina: onde você prepara, onde guarda e por onde a família passa.", itens: "Armários, gavetões, nichos iluminados, ilhas e bancadas", botao: "Quero minha cozinha", msg: "Olá! Vi o site da FBK e quero conversar sobre uma cozinha planejada." },
  { nome: "Bares e adegas", foto: "casa-bar", texto: "O canto da casa que faz a visita perguntar quem fez. Curvas, vidro e luz no lugar certo para receber bem.", itens: "Bares, adegas embutidas, cristaleiras e prateleiras suspensas", botao: "Quero meu bar", msg: "Olá! Vi o site da FBK e quero conversar sobre um bar ou adega." },
  { nome: "Closets", foto: "casa-closet", texto: "Um lugar certo para cada peça. O closet é dividido conforme o que você realmente guarda, e a manhã começa mais leve.", itens: "Portas de correr, espelhos, gaveteiros e araras", botao: "Quero meu closet", msg: "Olá! Vi o site da FBK e quero conversar sobre um closet planejado." },
  { nome: "Quartos", foto: "casa-penteadeira", texto: "Penteadeira, cama, armário e cabeceira pensados como um conjunto só, na medida exata da parede.", itens: "Penteadeiras, cabeceiras, armários e painéis com LED", botao: "Quero meu quarto", msg: "Olá! Vi o site da FBK e quero conversar sobre um quarto planejado." },
  { nome: "Empresas", foto: "ferri-balcao", texto: "Balcões, expositores e recepções que apresentam a sua marca antes da primeira conversa.", itens: "Lojas, restaurantes, clínicas, hospitais e escritórios", botao: "Quero para minha empresa", msg: "Olá! Vi o site da FBK e quero conversar sobre móveis para a minha empresa." },
];

export const etapas = [
  ["Análise do projeto", "Você conta o que precisa e mostra o que já tem: planta, projeto de arquiteto, fotos ou só uma ideia."],
  ["Levantamento das medidas", "Medimos o ambiente real, porque parede de verdade quase nunca é igual à planta."],
  ["Orçamento", "Você recebe a proposta do que foi conversado e sabe o que está contratando."],
  ["Fechamento do pedido", "Escopo e datas ficam combinados antes de qualquer corte."],
  ["Caderno de medidas", "Você confere e aprova cada móvel desenhado. Nada é fabricado antes do seu aval."],
  ["Fabricação", "O desenho aprovado segue para a fábrica e vira peça."],
  ["Montagem", "Cada peça vai para o lugar, e o check-list final é feito no ato da entrega."],
  ["Pós-venda", "A conversa continua depois da entrega. Se precisar de algo, você sabe com quem falar."],
];

export const duvidas = [
  ["A FBK faz móveis para casa ou só para empresas?", "Para os dois. A FBK faz móveis planejados para cozinhas, salas, bares, closets e quartos, e também para lojas, restaurantes, clínicas e escritórios."],
  ["Já tenho projeto de arquiteto. Posso enviar?", "Pode. A primeira etapa é justamente a análise do projeto. Envie pelo WhatsApp e a FBK avalia com você como executar."],
  ["Não tenho projeto nenhum. Por onde começo?", "Comece contando sua ideia. Uma foto do ambiente e as medidas aproximadas já ajudam na primeira conversa. O levantamento exato vem depois."],
  ["Como funciona o orçamento?", "O orçamento é feito depois da análise do projeto e do levantamento das medidas, para refletir o seu ambiente. O pedido só é fechado depois que você aprova a proposta."],
  ["Posso conferir as medidas antes da fabricação?", "Sim. Você recebe o caderno de medidas e a fabricação só começa depois da sua aprovação."],
  ["Como fico sabendo do prazo?", "Todo o processo da FBK é feito com datas desde a primeira etapa. O prazo do seu projeto é combinado no fechamento do pedido."],
  ["O que acontece no dia da entrega?", "Depois da montagem, a FBK faz com você um check-list final do mobiliário contratado."],
  ["Onde fica a FBK?", "No SIA Trecho 2, Lotes 1545 a 1595, Sala 103, em Brasília. Combine a visita pelo WhatsApp."],
];
