import { Logo } from "@/components/Logo";
import { Palco } from "@/components/Palco";
import { linkWhatsApp, site } from "@/site.config";

/* Títulos alternativos para teste:
   B: Quem fez a marcenaria do Divino Fogão pode fazer a da sua casa.
   C: Sua casa merece o padrão de uma grande obra. */

const obras = [
  { nome: "Ferri", img: "ferri", alt: "Estante de madeira sob medida com nichos iluminados na loja Ferri", w: 1100, h: 820, texto: "Estantes iluminadas, vitrine integrada e o nome da marca vazado no balcão." },
  { nome: "Divino Fogão", img: "divino-fogao", alt: "Buffet de madeira ripada com parede verde no restaurante Divino Fogão", w: 800, h: 960, texto: "Balcões ripados, buffet e madeira do piso ao teto. Uma cozinha de fazenda dentro do shopping." },
  { nome: "Hospital Total Health", img: "total-health", alt: "Painel de madeira com iluminação embutida na recepção do Hospital Total Health", w: 900, h: 1110, texto: "Painéis, divisórias e mobiliário para receber bem quem chega precisando de cuidado." },
];

export default function Home() {
  const zap = linkWhatsApp();
  return (
    <>
      <a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <header className="topo">
        <a href="#conteudo" aria-label="FBK, início"><Logo className="logo" /></a>
        <a className="topo-zap" href={zap} target="_blank" rel="noopener">WhatsApp</a>
      </header>
      <main id="conteudo">
        <section className="abertura">
          <Palco />
          <div className="abertura-texto">
            <h1>A marcenaria dos grandes projetos, agora na sua casa.</h1>
            <p>Divino Fogão, Ferri e Hospital Total Health já confiaram na FBK. O mesmo profissionalismo entra na sua cozinha, no seu closet e na sua sala, com móveis planejados sob medida em Brasília.</p>
            <div className="acoes">
              <a className="botao" href={zap} target="_blank" rel="noopener">Quero meu projeto</a>
              <a className="ligacao" href="#obras">Ver obras entregues</a>
            </div>
            <small>Você conversa direto com a FBK pelo WhatsApp.</small>
          </div>
        </section>
        <section className="obras" id="obras">
          <div className="obras-intro">
            <h2>Eles abriram as portas para a FBK.</h2>
            <p>Restaurante, loja e hospital têm algo em comum: o móvel é usado o dia inteiro, por muita gente. Não há espaço para improviso.</p>
          </div>
          <div className="nichos">
            {obras.map((o) => (
              <figure key={o.img} className={"obra " + o.img}>
                <div className="nicho"><img src={`/obras/${o.img}.webp`} alt={o.alt} width={o.w} height={o.h} loading="lazy" /></div>
                <figcaption><h3>{o.nome}</h3><p>{o.texto}</p></figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <Logo className="logo" />
        <address>{site.endereco}, {site.cidade}/{site.uf}</address>
        <p><a href={zap} target="_blank" rel="noopener">{site.telefone}</a><a href={site.instagram} target="_blank" rel="noopener">Instagram</a></p>
      </footer>
    </>
  );
}
