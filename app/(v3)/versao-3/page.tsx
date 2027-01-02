import { DadosDuvidas } from "@/components/Casca";
import { Convite } from "@/components/Convite";
import { Endereco } from "@/components/Endereco";
import { Foto } from "@/components/Foto";
import { IrParaPasso, Rolagem } from "@/components/Rolagem";
import { Rodape } from "@/components/Rodape";
import { Topicos } from "@/components/Topicos";
import { Topo } from "@/components/Topo";
import { Zap } from "@/components/Zap";
import { ambientes, duvidas, empresariais, etapas, fabrica, topicos } from "@/conteudo";
import { site } from "@/site.config";

/** Caminho do passeio: [ambiente, nome curto na planta]. A ordem aqui define as cores em v3.css. */
const caminho = [["Cozinhas", "Cozinha"], ["Salas", "Sala"], ["Bares e adegas", "Bar"], ["Área gourmet", "Área gourmet"], ["Lavanderias", "Lavanderia"], ["Closets", "Closet"], ["Quartos", "Quarto"]];
const comodos = caminho.map(([n, curto]) => ({ ...ambientes.find((a) => a.nome === n)!, curto_planta: curto }));

export default function Home() {
  return (
    <>
      <a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <Topo v={3} />
      <main id="conteudo">
        {/* A porta se abre conforme a pessoa rola */}
        <section className="entrada" id="inicio" data-cena data-passos={2}>
          <div className="preso">
            <div className="entrada-texto">
              <h1>Móveis planejados de alto padrão em Brasília DF</h1>
              <p>Entre e veja como cada cômodo pode ficar.</p>
              <div className="acoes"><Zap className="grande-botao pulsa">Solicitar orçamento</Zap></div>
            </div>
            <div className="porta">
              <picture>
                <source media="(max-aspect-ratio: 1/1)" srcSet="/fotos/cozinha-dia-celular.webp" />
                <img src="/fotos/cozinha-dia.webp" alt="Cozinha planejada da FBK em grafite e madeira, vista pela porta" width={2400} height={1598} fetchPriority="high" />
              </picture>
              <p className="bem-vindo">Pode entrar.</p>
            </div>
          </div>
        </section>

        {/* Passeio: a planta mostra onde você está e a parede acompanha a foto */}
        <section className="passeio" id="ambientes" data-cena data-passos={comodos.length}>
          <div className="preso">
            <div className="comodos">{comodos.map((a, i) => (
              <article key={a.nome} data-i={i} className={"comodo c" + i}>
                <div className="comodo-texto"><h2>{a.curto_planta}</h2><p>{a.texto}</p><Zap msg={a.msg}>{a.botao}</Zap></div>
                <Foto f={a.foto} className="comodo-foto" />
                {a.foto2 && <Foto f={a.foto2} className="comodo-foto2" />}
              </article>
            ))}</div>
            <nav className="planta" aria-label="Planta da casa: escolha um cômodo">{comodos.map((a, i) => <IrParaPasso key={a.nome} i={i} n={comodos.length}>{a.curto_planta}</IrParaPasso>)}</nav>
            <p className="nota">Algumas fotos são referências de estilo.</p>
          </div>
        </section>

        <section className="manifesto" id="empresa">
          <p className="frase" data-surge>A FBK desenha o móvel <span><Foto f="casa-aparador" /></span> a partir do seu espaço, produz com <span><Foto f="oficina" /></span> estrutura de indústria e acompanha você <span><Foto f="casa-bar" /></span> de perto, em Brasília.</p>
          <div className="manifesto-base"><Topicos itens={topicos} /><div><p>Da primeira conversa à entrega, você fala com a mesma pessoa.</p><Zap msg="Olá! Conheci a FBK pelo site e quero conversar sobre um projeto.">Conversar com a FBK</Zap></div></div>
        </section>

        <section className="paineis" id="projetos">
          <div className="cabeca"><h2>Garantia de alto padrão em todos os projetos.</h2><a className="ligacao" href="/versao-3/projetos/">Ver todos os projetos</a></div>
          <div className="paineis-linha">{empresariais.map((e, i) => (
            <a key={e.id} href={`/versao-3/projetos/#${e.id}`} style={{ "--i": i } as React.CSSProperties}><Foto f={e.foto} /><span><strong>{e.nome}</strong>{e.tipo}. {e.itens}.</span></a>
          ))}</div>
        </section>

        <section className="linha" id="fabrica">
          <div className="linha-video"><video data-auto src="/video/fabrica.mp4" data-poster="/video/fabrica.jpg" muted loop playsInline preload="none" aria-label="Produção de móveis: chapas, máquina de corte, esteira e ferragens" /></div>
          <div className="linha-texto"><h2>Do seu projeto para a linha de produção.</h2>{site.fabrica && <p className="grande">Em parceria com a fábrica {site.fabrica}.</p>}<dl>{fabrica.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></div>
        </section>

        {/* Etapas marcadas em uma trena */}
        <section className="medida" id="processo">
          <div className="cabeca"><h2>Cada etapa no lugar certo, com data.</h2><Zap msg="Olá! Vi no site como funciona o processo da FBK e quero começar pela análise do meu projeto.">Começar a primeira etapa</Zap></div>
          <div className="trena" tabIndex={0} role="region" aria-label="Etapas do projeto"><ol>{etapas.map(([t, d], i) => <li key={t}><b aria-hidden="true">{i + 1}</b><h3>{t}</h3><p>{d}</p></li>)}</ol></div>
        </section>

        <section className="duvidas" id="duvidas">
          <div className="duvidas-topo"><h2>O que todo mundo pergunta antes de fechar</h2><Zap msg="Olá! Vi o site da FBK e tenho uma dúvida.">Tirar minha dúvida</Zap></div>
          <div>{duvidas.map(([q, r]) => <details key={q} name="duvidas"><summary>{q}</summary><p>{r}</p></details>)}</div>
        </section>

        <Endereco />

        <section className="saida" id="contato">
          <div><h2>Agora, a sua casa.</h2><p className="grande">Mande uma planta, uma foto ou só uma ideia.</p><Zap className="grande-botao pulsa">Conversar no WhatsApp</Zap></div>
          <Foto f="quarto-claro" />
        </section>
      </main>
      <Rodape />
      <Convite v={3} />
      <Rolagem />
      <DadosDuvidas />
    </>
  );
}
