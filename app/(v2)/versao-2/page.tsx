import { DadosDuvidas } from "@/components/Casca";
import { Convite } from "@/components/Convite";
import { Detalhes } from "@/components/Detalhes";
import { Endereco } from "@/components/Endereco";
import { Foto } from "@/components/Foto";
import { IrParaPasso, Rolagem } from "@/components/Rolagem";
import { Rodape } from "@/components/Rodape";
import { Topo } from "@/components/Topo";
import { Zap } from "@/components/Zap";
import { ambientes, duvidas, empresariais, etapas, fabrica, topicos } from "@/conteudo";
import { site } from "@/site.config";

export default function Home() {
  return (
    <>
      <a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <Topo v={2} />
      <main id="conteudo">
        <section className="capa" id="inicio">
          <picture>
            <source media="(max-aspect-ratio: 1/1)" srcSet="/fotos/cozinha-noite-celular.webp" />
            <img src="/fotos/cozinha-noite.webp" alt="Cozinha planejada da FBK à noite, com a bancada iluminada" width={2400} height={1598} fetchPriority="high" />
          </picture>
          <div className="capa-texto">
            <h1>Móveis planejados de alto padrão <em>em Brasília DF.</em></h1>
            <p>Cada móvel desenhado para o seu espaço, <strong>do projeto à montagem.</strong></p>
          </div>
          <div className="capa-pe"><span>Casas, lojas, restaurantes e clínicas</span><Zap className="grande-botao pulsa">Solicitar orçamento</Zap></div>
        </section>

        <section className="sobre" id="empresa">
          <div className="titulo" data-surge>
            <h2>O móvel nasce do seu espaço, <em>não de um catálogo.</em></h2>
            <p>Projeto exclusivo, produção industrial e <strong>atendimento de perto.</strong></p>
          </div>
          <div className="sobre-foto" data-surge><Foto f="jantar" /></div>
          <div className="sobre-itens">{topicos.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </section>

        <section className="cartazes" id="ambientes" data-cena data-passos={ambientes.length}>
          <div className="titulo" data-surge>
            <h2>Cada cômodo, <em>um projeto.</em></h2>
            <p>Escolha por onde começar. <strong>Arraste para ver todos.</strong></p>
          </div>
          <div className="chips">{ambientes.map((a, i) => <IrParaPasso key={a.nome} i={i} n={ambientes.length}>{a.nome}</IrParaPasso>)}</div>
          <div className="faixa" data-faixa data-comeca={2} tabIndex={0} role="region" aria-label="Ambientes">
            {ambientes.map((a, i) => (
              <article key={a.nome} className={"cartaz a" + i + (i % 2 ? " papel" : " noite")}>
                <div className="cartaz-texto"><h3>{a.frase[0]} <em>{a.frase[1]}</em></h3><p>{a.curto}</p></div>
                <Foto f={a.foto} />
                <div className="cartaz-pe"><span>{a.nome}</span><Zap msg={a.msg}>Pedir o meu</Zap></div>
              </article>
            ))}
          </div>
          <p className="nota">Algumas fotos são referências de estilo.</p>
        </section>

        <Detalhes />

        <section className="obras" id="projetos">
          <div className="titulo" data-surge>
            <h2>Garantia de alto padrão <em>em todos os projetos.</em></h2>
            <p>Loja, restaurante e hospital <strong>já escolheram a FBK.</strong></p>
          </div>
          <div className="obras-grade">
            {empresariais.map((e) => (
              <a key={e.id} href={`/versao-2/projetos/#${e.id}`}>
                <div><Foto f={e.foto} /></div>
                <h3>{e.nome}</h3><p>{e.tipo}. {e.itens}.</p>
              </a>
            ))}
          </div>
          <div className="acoes"><Zap msg="Olá! Vi os projetos no site da FBK e quero conversar sobre o meu.">Quero um projeto assim</Zap><a className="ligacao" href="/versao-2/projetos/">Ver todos os projetos</a></div>
        </section>

        <section className="producao" id="fabrica">
          <div className="titulo" data-surge>
            <h2>Desenho exclusivo, <em>precisão de indústria.</em></h2>
            <p>A produção é feita em parceria com a <strong>{site.fabrica ?? "indústria"}.</strong></p>
          </div>
          <video data-auto src="/video/fabrica.mp4" data-poster="/video/fabrica.jpg" muted loop playsInline preload="none" aria-label="Produção de móveis: chapas, máquina de corte, esteira e ferragens" />
          <div className="sobre-itens tres">{fabrica.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </section>

        <section className="passos" id="processo">
          <div className="titulo" data-surge>
            <h2>Da análise à montagem, <em>com data marcada.</em></h2>
            <p>Oito etapas, <strong>um prazo combinado.</strong></p>
          </div>
          <ol>{etapas.map(([t, d], i) => <li key={t}><b aria-hidden="true">{i + 1}</b><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
          <div className="centro"><Zap msg="Olá! Vi no site como funciona o processo da FBK e quero começar pela análise do meu projeto.">Começar a primeira etapa</Zap></div>
        </section>

        <section className="duvidas" id="duvidas">
          <div className="duvidas-topo"><h2>Antes de fechar, <em>pergunte tudo.</em></h2><Zap msg="Olá! Vi o site da FBK e tenho uma dúvida.">Tirar minha dúvida</Zap></div>
          <div>{duvidas.map(([q, r]) => <details key={q} name="duvidas"><summary>{q}</summary><p>{r}</p></details>)}</div>
        </section>

        <Endereco claro />

        <section className="despedida" id="contato">
          <Foto f="sala-noite" />
          <div><h2>Seu próximo ambiente <em>começa com uma conversa.</em></h2><p>Mande uma planta, uma foto <strong>ou só uma ideia.</strong></p><Zap className="grande-botao pulsa">Conversar no WhatsApp</Zap></div>
        </section>
      </main>
      <Rodape />
      <Convite v={2} />
      <Rolagem />
      <DadosDuvidas />
    </>
  );
}
