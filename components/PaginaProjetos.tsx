import { Convite } from "./Convite";
import { Galeria } from "./Galeria";
import { Rodape } from "./Rodape";
import { Rolagem } from "./Rolagem";
import { Topo } from "./Topo";
import { Voltar } from "./Voltar";
import { Zap } from "./Zap";
import { fotos, type NomeFoto } from "@/conteudo";

export const dadosProjetos = {
  title: "Projetos de Móveis Planejados em Brasília | FBK",
  description: "Veja cozinhas, salas, closets e os projetos da FBK para Divino Fogão, Ferri e Hospital Total Health. Móveis de alto padrão em Brasília.",
};

const grupos: { id: string; nome: string; texto: string; f: NomeFoto[]; video?: { arquivo: string; alt: string } }[] = [
  { id: "casa-completa", nome: "Casa completa", texto: "Da cozinha ao closet, a casa inteira pensada com o mesmo cuidado.", f: ["cozinha-dia", "sala", "jantar", "casa-aparador", "casa-bar", "casa-closet", "casa-painel"] },
  { id: "cozinhas", nome: "Cozinhas", texto: "Tudo à mão, nada sobrando.", f: ["cozinha-madeira", "cozinha-torre", "cozinha-cinza"] },
  { id: "salas", nome: "Salas", texto: "Painel, rack e luz resolvidos em um desenho só.", f: ["sala-sofa", "sala-alta", "sala-noite", "sala-clara"] },
  { id: "quartos", nome: "Quartos", texto: "Cabeceira, painel e armário na medida exata da parede.", f: ["quarto-ripado", "quarto-claro", "quarto-cabeceira"] },
  { id: "area-gourmet", nome: "Área gourmet", texto: "Bancada, armários e churrasqueira no mesmo desenho.", f: ["gourmet-churrasqueira", "gourmet-tijolo", "gourmet-grafite"] },
  { id: "lavanderias", nome: "Lavanderias", texto: "Cada cesto, produto e máquina com o seu espaço.", f: ["lavanderia-pedra", "lavanderia-torre", "lavanderia-porta"] },
  { id: "ferri", nome: "Ferri", texto: "Uma loja em que a madeira apresenta o produto: estante com nichos iluminados, expositor integrado à vitrine e o nome da marca vazado no balcão.", f: ["ferri-estante", "ferri-balcao", "ferri-vitrine", "ferri-fachada", "ferri-prateleiras"] },
  { id: "divino-fogao", nome: "Divino Fogão", texto: "Balcões ripados, buffet e madeira até o teto, para levar o clima de fazenda para dentro do shopping.", f: ["divino-loja", "divino-buffet", "divino-teto", "divino-fachada"] },
  { id: "total-health", nome: "Hospital Total Health", texto: "Painéis, divisória vazada e o mobiliário do quarto, em madeira, para receber bem quem precisa de cuidado.", f: ["total-quarto"], video: { arquivo: "total-health", alt: "Vídeo da recepção do Hospital Total Health com painéis, balcão e divisória de madeira" } },
  { id: "empresas", nome: "Escritórios e áreas de apoio", texto: "Ambientes de trabalho que funcionam no dia a dia e representam a empresa.", f: ["escritorio", "empresa-armarios"] },
];

export function PaginaProjetos() {
  return (
    <>
      <a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <Topo />
      <main id="conteudo" className="pagina escuro">
        <div className="pagina-topo">
          <Voltar />
          <h1>Projetos e ambientes</h1>
          <p>Da cozinha de casa à recepção de hospital. Toque em qualquer foto para ampliar.</p>
        </div>
        <nav className="filtros" aria-label="Projetos">{grupos.map((g) => <a key={g.id} href={"#" + g.id}>{g.nome}</a>)}</nav>
        {grupos.map((g) => (
          <section key={g.id} id={g.id} className="grupo">
            <div className="grupo-texto"><h2>{g.nome}</h2><p>{g.texto}</p></div>
            <div className={g.video && "com-video"}>
              {g.video && <video data-auto controls muted loop playsInline preload="none" width={608} height={1080} src={`/video/${g.video.arquivo}.mp4`} data-poster={`/video/${g.video.arquivo}.jpg`} aria-label={g.video.alt} />}
              <Galeria fotos={g.f.map((n) => fotos[n])} />
            </div>
          </section>
        ))}
        <div className="pagina-fim"><h2>O próximo pode ser o seu.</h2><Zap className="grande-botao pulsa" msg="Olá! Vi os projetos no site da FBK e quero conversar sobre o meu.">Solicitar orçamento</Zap><Voltar /></div>
      </main>
      <Rodape />
      <Convite interna />
      <Rolagem />
    </>
  );
}
