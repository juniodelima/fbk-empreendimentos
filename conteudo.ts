import { site } from "./site.config";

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
  "cozinha-dia": { src: "cozinha-dia", alt: "Cozinha planejada em grafite e madeira com bancada clara e iluminação embutida", w: 2400, h: 1598 },
  "jantar": { src: "jantar", alt: "Área de jantar com armários planejados e bancada iluminada", w: 1600, h: 1574 },
  "sala": { src: "sala", alt: "Sala de estar e jantar com painel ripado de madeira", w: 1600, h: 1067 },
  "casa-aparador": { src: "casa-aparador", alt: "Aparador suspenso de madeira vazada em sala com piso espinha de peixe", w: 1500, h: 1035 },
  "casa-bar": { src: "casa-bar", alt: "Bar curvo com adega e prateleiras suspensas", w: 1125, h: 1500 },
  "casa-closet": { src: "casa-closet", alt: "Closet planejado com portas de correr espelhadas", w: 1125, h: 1500 },
  "casa-painel": { src: "casa-painel", alt: "Painel ripado com fita de LED embutida", w: 900, h: 1500 },
  "oficina": { src: "oficina", alt: "Galpão de produção com bancadas e máquinas de corte", w: 1600, h: 1193 },
  "escritorio": { src: "escritorio", alt: "Sala de reunião com mesa e cadeiras de madeira", w: 1200, h: 1600 },
  "empresa-armarios": { src: "empresa-armarios", alt: "Armários individuais com fechadura e luz de LED na base", w: 807, h: 1177 },
  // Imagens de referência: ideias de ambiente, não são obras entregues pela FBK
  "quarto-ripado": { src: "quarto-ripado", alt: "Quarto com painel de madeira, luz embutida e prateleiras iluminadas", w: 736, h: 920 },
  "quarto-claro": { src: "quarto-claro", alt: "Quarto com painel de madeira clara, ripado e criado-mudo curvo", w: 735, h: 900 },
  "quarto-cabeceira": { src: "quarto-cabeceira", alt: "Quarto com cabeceira estofada e painel de madeira iluminado", w: 595, h: 900 },
  "cozinha-torre": { src: "cozinha-torre", alt: "Cozinha em grafite com torre de fornos e bancada clara", w: 736, h: 1104 },
  "cozinha-cinza": { src: "cozinha-cinza", alt: "Cozinha em tons de cinza com nichos e bancada preta", w: 494, h: 747 },
  "cozinha-madeira": { src: "cozinha-madeira", alt: "Cozinha com armários superiores em madeira e inferiores em tom de argila", w: 736, h: 981 },
  "sala-noite": { src: "sala-noite", alt: "Painel de TV em madeira escura com luz lateral", w: 736, h: 1104 },
  "sala-sofa": { src: "sala-sofa", alt: "Sala com parede revestida em madeira e sofá de couro", w: 736, h: 736 },
  "sala-alta": { src: "sala-alta", alt: "Sala de pé-direito alto com painel de TV em madeira e laterais ripadas", w: 736, h: 1312 },
  "sala-clara": { src: "sala-clara", alt: "Painel de TV em madeira clara com rack suspenso", w: 564, h: 1002 },
  "lavanderia-pedra": { src: "lavanderia-pedra", alt: "Lavanderia com bancada de pedra clara, nichos iluminados e armários até o teto", w: 736, h: 1307 },
  "lavanderia-porta": { src: "lavanderia-porta", alt: "Lavanderia compacta com armários de madeira e máquinas embutidas", w: 736, h: 981 },
  "lavanderia-torre": { src: "lavanderia-torre", alt: "Lavanderia com armário alto e bancada em madeira", w: 736, h: 981 },
  "gourmet-churrasqueira": { src: "gourmet-churrasqueira", alt: "Área gourmet com churrasqueira, bancada e mesa de madeira", w: 736, h: 869 },
  "gourmet-grafite": { src: "gourmet-grafite", alt: "Área gourmet em grafite com churrasqueira embutida", w: 736, h: 1308 },
  "gourmet-tijolo": { src: "gourmet-tijolo", alt: "Área gourmet com parede de tijolo, armários em grafite e mesa de madeira", w: 736, h: 1232 },
  "corredor-led": { src: "corredor-led", alt: "Painel de madeira com linhas de luz embutidas", w: 736, h: 1104 },
} satisfies Record<string, Foto>;

export type NomeFoto = keyof typeof fotos;

export type Ambiente = { nome: string; foto: NomeFoto; foto2?: NomeFoto; frase: [string, string]; curto: string; texto: string; itens: string; botao: string; msg: string };
const quero = (o: string) => `Olá! Vi o site da FBK e quero conversar sobre ${o}.`;
export const ambientes: Ambiente[] = [
  { nome: "Cozinhas", foto: "cozinha-madeira", foto2: "cozinha-torre", frase: ["Tudo à mão,", "nada sobrando."], curto: "Desenhada a partir de onde você prepara, guarda e passa.", texto: "Tudo ao alcance, nada sobrando. Desenhamos a cozinha a partir da sua rotina: onde você prepara, onde guarda e por onde a família passa.", itens: "Armários, gavetões, nichos iluminados, ilhas e bancadas", botao: "Quero minha cozinha", msg: quero("uma cozinha planejada") },
  { nome: "Salas", foto: "sala-sofa", foto2: "sala-alta", frase: ["A sala que convida", "a ficar."], curto: "Painel, rack e luz resolvidos em um desenho só.", texto: "O painel esconde os fios, o rack guarda o que não precisa aparecer e a luz faz o resto. A parede principal da casa, resolvida em um desenho só.", itens: "Painéis de TV, racks, estantes, ripados e aparadores", botao: "Quero minha sala", msg: quero("uma sala planejada") },
  { nome: "Quartos", foto: "quarto-ripado", foto2: "quarto-claro", frase: ["O dia termina", "bem aqui."], curto: "Cabeceira, painel e armário na medida exata da parede.", texto: "Painel, cabeceira, armário e penteadeira pensados como um conjunto só, na medida exata da parede.", itens: "Painéis com LED, cabeceiras, armários e penteadeiras", botao: "Quero meu quarto", msg: quero("um quarto planejado") },
  { nome: "Closets", foto: "casa-closet", foto2: "casa-painel", frase: ["Um lugar certo", "para cada peça."], curto: "Dividido conforme o que você realmente guarda.", texto: "Um lugar certo para cada peça. O closet é dividido conforme o que você realmente guarda, e a manhã começa mais leve.", itens: "Portas de correr, espelhos, gaveteiros e araras", botao: "Quero meu closet", msg: quero("um closet planejado") },
  { nome: "Área gourmet", foto: "gourmet-churrasqueira", foto2: "gourmet-tijolo", frase: ["O domingo já tem", "endereço."], curto: "Bancada, armários e churrasqueira no mesmo projeto.", texto: "Bancada, armários e churrasqueira no mesmo projeto, para quem cozinha participar da conversa em vez de ficar de costas para ela.", itens: "Bancadas, armários, painéis, mesas e nichos", botao: "Quero minha área gourmet", msg: quero("uma área gourmet") },
  { nome: "Lavanderias", foto: "lavanderia-pedra", foto2: "lavanderia-torre", frase: ["Até a rotina", "fica bonita."], curto: "Cada cesto, produto e máquina com o seu espaço.", texto: "O menor cômodo costuma ser o que mais precisa de projeto. Cada cesto, produto e máquina ganha o seu espaço, e a bancada fica livre.", itens: "Armários altos, bancadas, nichos e torres para máquinas", botao: "Quero minha lavanderia", msg: quero("uma lavanderia planejada") },
  { nome: "Bares e adegas", foto: "casa-bar", frase: ["Receber bem", "começa no bar."], curto: "Curvas, vidro e luz no lugar certo.", texto: "O canto da casa que faz a visita perguntar quem fez. Curvas, vidro e luz no lugar certo para receber bem.", itens: "Bares, adegas embutidas, cristaleiras e prateleiras suspensas", botao: "Quero meu bar", msg: quero("um bar ou adega") },
  { nome: "Empresas", foto: "ferri-balcao", foto2: "divino-buffet", frase: ["Sua marca fala", "antes de você."], curto: "Balcões, expositores e recepções que recebem bem.", texto: "Balcões, expositores e recepções que apresentam a sua marca antes da primeira conversa.", itens: "Lojas, restaurantes, clínicas, hospitais e escritórios", botao: "Quero para minha empresa", msg: quero("móveis para a minha empresa") },
];

export const empresariais: { id: string; nome: string; tipo: string; itens: string; mini: string; foto: NomeFoto }[] = [
  { id: "ferri", nome: "Ferri", tipo: "Loja", itens: "Estante, balcão e vitrine", mini: "ferri-estante", foto: "ferri-estante" },
  { id: "divino-fogao", nome: "Divino Fogão", tipo: "Restaurante", itens: "Balcões, buffet e teto", mini: "divino-buffet", foto: "divino-loja" },
  { id: "total-health", nome: "Total Health", tipo: "Hospital", itens: "Recepção e quartos", mini: "total-quarto", foto: "total-quarto" },
  { id: "empresas", nome: "Escritórios", tipo: "Corporativo", itens: "Reunião e armários", mini: "escritorio", foto: "escritorio" },
];

export const topicos: [string, string][] = [
  ["Feito só para você", "Nada de módulo de catálogo. O móvel nasce do seu espaço, da sua rotina e do seu gosto."],
  ["Escolhido por quem exige muito", "Divino Fogão, Ferri e Hospital Total Health têm móveis da FBK, em lugares de uso intenso."],
  ["Do desenho ao pós-venda", "Projeto, medição, fabricação, montagem e pós-venda. Você resolve tudo com a FBK."],
  ["Uma pessoa cuida do seu projeto", `${site.responsavel} acompanha você do primeiro desenho ao check-list de entrega.`],
];

export const fabrica: [string, string][] = [
  ["Corte feito por máquina", "As chapas são movimentadas e cortadas por equipamento industrial, seguindo as medidas que você aprovou no caderno."],
  ["Ferragem que trabalha todo dia", "Corrediças, aramados e dobradiças são a parte que você não vê e mais usa. Eles entram na conversa desde o projeto."],
  ["Peça protegida até a sua casa", "Depois de prontas, as peças são separadas e embaladas antes de seguir para a montagem."],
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
  ["A FBK faz móveis para casa ou só para empresas?", "Para os dois. A FBK faz móveis planejados para cozinhas, salas, quartos, closets, lavanderias, áreas gourmet e bares, e também para lojas, restaurantes, clínicas e escritórios."],
  ["Já tenho projeto de arquiteto. Posso enviar?", "Pode. A primeira etapa é justamente a análise do projeto. Envie pelo WhatsApp e a FBK avalia com você como executar."],
  ["Não tenho projeto nenhum. Por onde começo?", "Comece contando sua ideia. Uma foto do ambiente e as medidas aproximadas já ajudam na primeira conversa. O levantamento exato vem depois."],
  ["Como funciona o orçamento?", "O orçamento é feito depois da análise do projeto e do levantamento das medidas, para refletir o seu ambiente. O pedido só é fechado depois que você aprova a proposta."],
  ["Posso conferir as medidas antes da fabricação?", "Sim. Você recebe o caderno de medidas e a fabricação só começa depois da sua aprovação."],
  ["Como fico sabendo do prazo?", "Todo o processo da FBK é feito com datas desde a primeira etapa. O prazo do seu projeto é combinado no fechamento do pedido."],
  ["O que acontece no dia da entrega?", "Depois da montagem, a FBK faz com você um check-list final do mobiliário contratado."],
  ["Onde fica a FBK?", "No Edifício Pinheiro, SIA Trecho 2, Lotes 1545 a 1595, Sala 103, em Brasília. Combine a visita pelo WhatsApp."],
];
