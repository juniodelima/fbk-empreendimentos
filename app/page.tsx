import { Formulario } from "@/components/Formulario";
import { Logo } from "@/components/Logo";
import { IrParaPasso, Rolagem } from "@/components/Rolagem";
import { Rodape } from "@/components/Rodape";
import { Topo } from "@/components/Topo";
import { ambientes, duvidas, etapas, fotos, type NomeFoto } from "@/conteudo";
import { linkMapa, linkWhatsApp, site } from "@/site.config";

const Foto = ({ f, className }: { f: NomeFoto; className?: string }) => (
  <img className={className} src={`/fotos/${f}.webp`} alt={fotos[f].alt} width={fotos[f].w} height={fotos[f].h} loading="lazy" />
);
const Cozinha = ({ v, alt = "", cedo }: { v: "dia" | "noite" | "traco"; alt?: string; cedo?: boolean }) => (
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
const mosaico: [NomeFoto, string][] = [["ferri-estante", "Ferri"], ["divino-loja", "Divino Fogão"], ["total-quarto", "Hospital Total Health"], ["casa-aparador", "Residencial"], ["ferri-fachada", "Ferri"]];

export default function Home() {
  const zap = linkWhatsApp();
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
                  <a className="botao" href={zap} target="_blank" rel="noopener">Quero meu projeto</a>
                  <a className="ligacao" href="#empresa">Conhecer a FBK</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Quem é a FBK */}
        <section className="empresa claro" id="empresa">
          <div className="empresa-fotos">
            <div><Foto f="casa-aparador" /></div>
            <div data-flutua><Foto f="casa-bar" /></div>
          </div>
          <div className="empresa-texto">
            <h2>A marcenaria dos grandes projetos, agora na sua casa.</h2>
            <p className="grande">A FBK Empreendimentos cria móveis planejados de alto padrão para casas e empresas em Brasília.</p>
            <p>Nosso propósito é simples de explicar: atendimento personalizado, intimista, um cliente de cada vez. Você não escolhe um módulo de catálogo e tenta encaixar na parede. A gente parte do seu espaço, da sua rotina e do seu gosto, e o móvel nasce daí.</p>
            <p>Foi assim no Divino Fogão, na Ferri e no Hospital Total Health, lugares onde o móvel é usado o dia inteiro e não há espaço para improviso. É esse cuidado que levamos para a sua cozinha, a sua sala e o seu quarto.</p>
            <dl>
              <div><dt>O que fazemos</dt><dd>Projeto, medição, fabricação, montagem e pós-venda de móveis sob medida.</dd></div>
              <div><dt>Para quem</dt><dd>Quem está construindo, reformando ou mobiliando, e empresas que recebem público.</dd></div>
              <div><dt>Quem atende você</dt><dd>{site.responsavel}, do primeiro desenho ao check-list de entrega.</dd></div>
            </dl>
          </div>
        </section>

        {/* 3. Do traço ao ambiente pronto */}
        <section className="rascunho claro" data-cena data-passos={3}>
          <div className="preso">
            <h2>Antes de ser cozinha, ela foi um traço.</h2>
            <div className="quadro" role="img" aria-label="Desenho da cozinha que se transforma na cozinha pronta">
              <Cozinha v="traco" />
              <Cozinha v="dia" />
              <i className="corte" />
            </div>
            <ol className="legenda">
              <li><strong>Desenho.</strong> Cada porta, gaveta e nicho é definido no papel, com você.</li>
              <li><strong>Medida.</strong> O caderno de medidas passa pela sua aprovação.</li>
              <li><strong>Ambiente.</strong> O que você aprovou é o que chega montado.</li>
            </ol>
          </div>
        </section>

        {/* 4. Ambientes */}
        <section className="ambientes escuro" id="ambientes" data-cena data-passos={ambientes.length}>
          <div className="preso">
            <div className="amb-menu">
              <h2>O que a FBK faz</h2>
              <div className="amb-botoes">{ambientes.map((a, i) => <IrParaPasso key={a.nome} i={i} n={ambientes.length}>{a.nome}</IrParaPasso>)}</div>
            </div>
            {ambientes.map((a, i) => (
              <article key={a.nome} className={"amb a" + i}>
                <Foto f={a.foto} />
                <div><h3>{a.nome}</h3><p>{a.texto}</p><p className="itens">{a.itens}</p></div>
              </article>
            ))}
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
            <p className="grande">{site.fabrica ? <>A FBK trabalha em parceria com a fábrica <strong>{site.fabrica}</strong>. Você tem o atendimento próximo de uma marcenaria, com a estrutura de uma indústria por trás.</> : "Você tem o atendimento próximo de uma marcenaria, com a estrutura de uma indústria por trás."}</p>
            <div className="fabrica-itens">
              <div><h3>Corte feito por máquina</h3><p>As chapas são movimentadas e cortadas por equipamento industrial, seguindo as medidas que você aprovou no caderno.</p></div>
              <div><h3>Ferragem que trabalha todo dia</h3><p>Corrediças, aramados e dobradiças são a parte que você não vê e mais usa. Eles entram na conversa desde o projeto.</p></div>
              <div><h3>Peça protegida até a sua casa</h3><p>Depois de prontas, as peças são separadas e embaladas antes de seguir para a montagem.</p></div>
            </div>
          </div>
        </section>

        {/* 6. Processo */}
        <section className="processo claro" id="processo" data-cena>
          <div className="preso">
            <div className="processo-topo"><h2>Você sabe a data de cada etapa antes de começar.</h2><p>Obra sem previsão tira o sono. Por isso, na FBK, todo o processo é feito com datas desde a primeira etapa.</p></div>
            <ol className="trilho" data-trilho>
              {etapas.map(([t, d], i) => <li key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></li>)}
            </ol>
          </div>
        </section>

        {/* 7. Projetos */}
        <section className="projetos escuro" id="projetos">
          <div className="projetos-topo"><h2>Eles abriram as portas para a FBK.</h2><p>Restaurante, loja, hospital e casa. Cada um com um uso, todos com o mesmo cuidado.</p></div>
          <div className="mosaico">
            {mosaico.map(([f, n]) => <a key={f} href="/projetos/"><Foto f={f} /><span>{n}</span></a>)}
          </div>
          <a className="botao" href="/projetos/">Ver todos os projetos</a>
        </section>

        {/* 8. Dúvidas */}
        <section className="duvidas claro" id="duvidas">
          <h2>O que todo mundo pergunta antes de fechar</h2>
          <div>{duvidas.map(([q, r]) => <details key={q} name="duvidas"><summary>{q}</summary><p>{r}</p></details>)}</div>
        </section>

        {/* 9. Contato */}
        <section className="contato escuro" id="contato">
          <Foto f="jantar" className="contato-foto" />
          <div className="contato-texto">
            <h2>Seu próximo ambiente começa com uma conversa.</h2>
            <p>Conte o que você quer mudar. Pode ser uma planta, uma foto ou só uma ideia.</p>
            <Formulario />
            <p className="contato-dados"><a href={zap} target="_blank" rel="noopener">{site.telefone}</a><a href={linkMapa} target="_blank" rel="noopener">{site.endereco}, {site.cidade}/{site.uf}</a></p>
          </div>
        </section>
      </main>
      <Rodape />
      <a className="zap-fixo botao" href={zap} target="_blank" rel="noopener">WhatsApp</a>
      <Rolagem />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: duvidas.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) }) }} />
    </>
  );
}
