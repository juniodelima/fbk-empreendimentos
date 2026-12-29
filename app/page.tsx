import { Convite } from "@/components/Convite";
import { Logo } from "@/components/Logo";
import { IrParaPasso, Rolagem } from "@/components/Rolagem";
import { Rodape } from "@/components/Rodape";
import { Topicos } from "@/components/Topicos";
import { Topo } from "@/components/Topo";
import { Zap } from "@/components/Zap";
import { ambientes, duvidas, etapas, fotos, type NomeFoto } from "@/conteudo";
import { linkMapa, linkRota, linkWaze, linkWhatsApp, site } from "@/site.config";

const Foto = ({ f, className }: { f: NomeFoto; className?: string }) => (
  <img className={className} src={`/fotos/${f}.webp`} alt={fotos[f].alt} width={fotos[f].w} height={fotos[f].h} loading="lazy" />
);
const Cozinha = ({ v, alt = "", cedo }: { v: "dia" | "noite"; alt?: string; cedo?: boolean }) => (
  <picture className={"camada " + v}>
    <source media="(max-aspect-ratio: 1/1)" srcSet={`/fotos/cozinha-${v}-celular.webp`} />
    <img src={`/fotos/cozinha-${v}.webp`} alt={alt} width={2400} height={1598} {...(cedo ? { fetchPriority: v === "noite" ? "high" : "low" } : { loading: "lazy" })} />
  </picture>
);

const empresariais = [
  { id: "ferri", nome: "Ferri", tipo: "Loja", itens: "Estante, balcão e vitrine", foto: "ferri-estante" },
  { id: "divino-fogao", nome: "Divino Fogão", tipo: "Restaurante", itens: "Balcões, buffet e teto", foto: "divino-buffet" },
  { id: "total-health", nome: "Total Health", tipo: "Hospital", itens: "Recepção e quartos", foto: "total-painel" },
  { id: "empresas", nome: "Escritórios", tipo: "Corporativo", itens: "Reunião e armários", foto: "escritorio" },
];
const topicos: [string, string][] = [
  ["Feito só para você", "Nada de módulo de catálogo. O móvel nasce do seu espaço, da sua rotina e do seu gosto."],
  ["Escolhido por quem exige muito", "Divino Fogão, Ferri e Hospital Total Health têm móveis da FBK, em lugares de uso intenso."],
  ["Do desenho ao pós-venda", "Projeto, medição, fabricação, montagem e pós-venda. Você resolve tudo com a FBK."],
  ["Uma pessoa cuida do seu projeto", `${site.responsavel} acompanha você do primeiro desenho ao check-list de entrega.`],
];
/** Recortes da foto que se encaixam, um por etapa: esquerda, topo, largura e altura em %. */
const pecas = [[0, 0, 34, 38], [34, 0, 32, 30], [66, 0, 34, 42], [0, 38, 34, 30], [34, 30, 32, 38], [66, 42, 34, 26], [0, 68, 50, 32], [50, 68, 50, 32]];
const mosaico: [NomeFoto, string, string][] = [["ferri-estante", "Ferri", "ferri"], ["divino-loja", "Divino Fogão", "divino-fogao"], ["total-quarto", "Hospital Total Health", "total-health"], ["casa-aparador", "Residencial", "casas"], ["ferri-balcao", "Ferri", "ferri"]];

export default function Home() {
  return (
    <>
      <a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <Topo />
      <main id="conteudo">
        {/* 1. A cozinha acende */}
        <section className="abertura" data-cena data-passos={2}>
          <div className="preso">
            <Cozinha v="noite" cedo alt="Cozinha planejada da FBK em grafite e madeira, com luz embutida" />
            <Cozinha v="dia" cedo />
            <div className="abertura-tela">
              <nav className="atalhos" aria-label="Projetos empresariais">
                {empresariais.map((e) => (
                  <a key={e.id} href={`/projetos/#${e.id}`}>
                    <img src={`/fotos/${e.foto}-mini.webp`} alt="" width={280} height={280} />
                    <span><strong>{e.nome}</strong>{e.tipo}<br />{e.itens}</span>
                    <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" /><path d="M12 20h15m-6-6 6 6-6 6" /></svg>
                  </a>
                ))}
              </nav>
              <div className="abertura-marca"><Logo /></div>
              <div className="abertura-texto">
                <h1>Móveis planejados de alto padrão em Brasília DF</h1>
                <div className="acoes">
                  <Zap className="grande-botao pulsa">Solicitar orçamento</Zap>
                  <a className="ligacao" href="#empresa">Conhecer a FBK</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Quem é a FBK */}
        <section className="empresa claro" id="empresa">
          <div className="empresa-fotos" data-surge>
            <div><Foto f="ferri-prateleiras" /></div>
            <div data-flutua><Foto f="casa-aparador" /></div>
          </div>
          <div className="empresa-texto" data-surge>
            <h2>Móveis de alto padrão para indústrias, empresas e para a sua casa.</h2>
            <p className="grande">Projeto exclusivo, produção industrial e atendimento de perto, em Brasília.</p>
            <Topicos itens={topicos} />
            <Zap msg="Olá! Conheci a FBK pelo site e quero conversar sobre um projeto.">Conversar com a FBK</Zap>
          </div>
        </section>

        {/* 3. Projetos */}
        <section className="projetos escuro" id="projetos">
          <div className="projetos-topo"><h2>Garantia de alto padrão em todos os projetos.</h2><p>Restaurante, loja, hospital e casa. Cada um com um uso, todos com o mesmo cuidado.</p></div>
          <div className="mosaico">
            {mosaico.map(([f, n, id], i) => <a key={f} href={`/projetos/#${id}`} style={{ "--i": i } as React.CSSProperties}><Foto f={f} /><span>{n}</span></a>)}
          </div>
          <div className="acoes"><Zap msg="Olá! Vi os projetos no site da FBK e quero conversar sobre o meu.">Quero um projeto assim</Zap><a className="ligacao" href="/projetos/">Ver todos os projetos</a></div>
        </section>

        {/* 4. Ambientes */}
        <section className="ambientes escuro" id="ambientes" data-cena data-passos={ambientes.length}>
          <div className="preso">
            <div className="amb-menu">
              <h2>O que a FBK faz</h2>
              <div className="amb-botoes">{ambientes.map((a, i) => <IrParaPasso key={a.nome} i={i} n={ambientes.length}>{a.nome}</IrParaPasso>)}</div>
            </div>
            <div className="amb-faixa" data-faixa>{ambientes.map((a, i) => (
              <article key={a.nome} className={"amb a" + i}>
                <Foto f={a.foto} />
                <div><h3>{a.nome}</h3><p>{a.texto}</p><p className="itens">{a.itens}</p><Zap msg={a.msg}>{a.botao}</Zap></div>
              </article>
            ))}</div>
          </div>
        </section>

        {/* 5. Fábrica */}
        <section className="fabrica escuro" id="fabrica">
          <div className="fabrica-cena" data-cena>
            <div className="preso">
              <video data-auto src="/video/fabrica.mp4" data-poster="/video/fabrica.jpg" muted loop playsInline preload="none" aria-label="Produção de móveis: chapas, máquina de corte, esteira e ferragens" />
              <h2>Do seu projeto para a linha de produção.</h2>
            </div>
          </div>
          <div className="fabrica-texto">
            <p className="grande">{site.fabrica ? <>A FBK trabalha em parceria com a fábrica <strong>{site.fabrica}</strong>. Você tem o atendimento próximo de quem cuida de um projeto por vez, com a estrutura de uma indústria por trás.</> : "Você tem o atendimento próximo de quem cuida de um projeto por vez, com a estrutura de uma indústria por trás."}</p>
            <div className="fabrica-itens">
              <div><h3>Corte feito por máquina</h3><p>As chapas são movimentadas e cortadas por equipamento industrial, seguindo as medidas que você aprovou no caderno.</p></div>
              <div><h3>Ferragem que trabalha todo dia</h3><p>Corrediças, aramados e dobradiças são a parte que você não vê e mais usa. Eles entram na conversa desde o projeto.</p></div>
              <div><h3>Peça protegida até a sua casa</h3><p>Depois de prontas, as peças são separadas e embaladas antes de seguir para a montagem.</p></div>
            </div>
            <Zap msg="Olá! Vi no site como a FBK produz e quero um orçamento.">Solicitar orçamento</Zap>
          </div>
        </section>

        {/* 6. Processo: cada etapa cumprida encaixa uma peça do ambiente */}
        <section className="processo claro" id="processo" data-cena data-passos={etapas.length + 1}>
          <div className="preso">
            <div className="processo-texto">
              <h2>Você sabe a data de cada etapa antes de começar.</h2>
              <ol className="etapas">
                {etapas.map(([t, d], i) => (
                  <li key={t} data-i={i} style={{ "--n": i + 1 } as React.CSSProperties}>
                    <b aria-hidden="true"><span>{i + 1}</span><svg viewBox="0 0 24 24"><path pathLength={1} d="m5 12.5 4.6 4.6L19 7.5" /></svg></b>
                    <h3><IrParaPasso i={i} n={etapas.length + 1}>{t}</IrParaPasso></h3>
                    <div className="dobra"><p>{d}</p></div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="montagem" role="img" aria-label="Ambiente planejado sendo montado, uma peça a cada etapa cumprida">
              {pecas.map(([x, y, w, h], i) => <i key={i} data-i={i} className="vaga" style={{ left: x + "%", top: y + "%", width: w + "%", height: h + "%" }} />)}
              {pecas.map(([x, y, w, h], i) => <img key={i} data-i={i} src="/fotos/jantar.webp" alt="" width={1600} height={1574} loading="lazy" style={{ "--corte": `inset(${y - 0.2}% ${99.8 - x - w}% ${99.8 - y - h}% ${x - 0.2}%)`, "--dx": x < 34 ? "-14%" : x > 60 ? "14%" : "0%", "--dy": y < 30 ? "-14%" : "14%", "--giro": i % 2 ? "4deg" : "-4deg" } as React.CSSProperties} />)}
              <div className="pronto"><strong>Etapas cumpridas. Ambiente entregue.</strong><Zap msg="Olá! Vi no site como funciona o processo da FBK e quero começar pela análise do meu projeto.">Começar a primeira etapa</Zap></div>
            </div>
          </div>
        </section>

        {/* 7. Dúvidas */}
        <section className="duvidas claro" id="duvidas">
          <div className="duvidas-topo"><h2>O que todo mundo pergunta antes de fechar</h2><Zap msg="Olá! Vi o site da FBK e tenho uma dúvida.">Tirar minha dúvida</Zap></div>
          <div>{duvidas.map(([q, r]) => <details key={q} name="duvidas"><summary>{q}</summary><p>{r}</p></details>)}</div>
        </section>

        {/* 8. Endereço */}
        <section className="endereco escuro" id="endereco">
          <div className="endereco-texto" data-surge>
            <h2>Venha conversar com a gente.</h2>
            <img src="/fotos/edificio-pinheiro.webp" alt="Fachada espelhada do Edifício Pinheiro, com faixa azul e letreiro Pinheiro" width={678} height={450} loading="lazy" />
            <p className="grande"><strong>{site.edificio}, Sala 103</strong><br />SIA Trecho 2, Lotes 1545 a 1595<br />{site.cidade}, {site.uf}</p>
            <p>Procure o prédio espelhado de faixa azul, com o letreiro da Pinheiro na frente.</p>
            <div className="acoes">
              <a className="botao rota" href={linkRota} target="_blank" rel="noopener">Traçar rota</a>
              <a className="ligacao" href={linkWaze} target="_blank" rel="noopener">Abrir no Waze</a>
              <a className="ligacao" href={linkWhatsApp("Olá! Quero combinar uma visita ao escritório da FBK.")} target="_blank" rel="noopener">Combinar visita</a>
            </div>
          </div>
          <div className="mapa">
            <a href={linkMapa} target="_blank" rel="noopener">
              <picture>
                <source media="(max-width: 860px)" srcSet="/fotos/mapa-celular.webp" width={920} height={1120} />
                <img src="/fotos/mapa.webp" alt="" width={1800} height={1650} loading="lazy" />
              </picture>
              <span className="mapa-pino" aria-hidden="true"><i /><svg viewBox="0 0 24 30"><path d="M12 0a12 12 0 0 0-12 12c0 8.500 12 18 12 18s12-9.500 12-18A12 12 0 0 0 12 0z" /><circle cx="12" cy="12" r="4.500" /></svg></span>
              <span className="mapa-cartao"><span><strong>FBK Empreendimentos</strong>{site.edificio}, Sala 103</span><span className="botao">Abrir no Google Maps</span></span>
            </a>
            <a className="mapa-credito" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>
          </div>
        </section>

        {/* 9. Convite final */}
        <section className="fecho escuro" id="contato" data-surge>
          <h2>Seu próximo ambiente começa com uma conversa.</h2>
          <p className="grande">Mande uma planta, uma foto ou só uma ideia.</p>
          <Zap className="grande-botao pulsa">Conversar no WhatsApp</Zap>
        </section>
      </main>
      <Rodape />
      <Convite />
      <Rolagem />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: duvidas.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) }) }} />
    </>
  );
}
