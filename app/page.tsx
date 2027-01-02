import { DadosDuvidas } from "@/components/Casca";
import { Carrossel } from "@/components/Carrossel";
import { Convite } from "@/components/Convite";
import { Detalhes } from "@/components/Detalhes";
import { Endereco } from "@/components/Endereco";
import { Foto } from "@/components/Foto";
import { Logo } from "@/components/Logo";
import { Planta } from "@/components/Planta";
import { Rolagem } from "@/components/Rolagem";
import { Rodape } from "@/components/Rodape";
import { Topo } from "@/components/Topo";
import { Zap } from "@/components/Zap";
import { duvidas, etapas, fabrica, projetos, topicos } from "@/conteudo";
import { site } from "@/site.config";

export default function Home() {
  return (
    <>
      <a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <Topo />
      <main id="conteudo">
        {/* A logo grande é a mesma do menu: ela encolhe e sobe conforme a rolagem (Rolagem.tsx e "capa" em estilo.css) */}
        <section className="capa" id="inicio">
          <div className="capa-tela">
            <picture>
              <source media="(max-aspect-ratio: 1/1)" srcSet="/fotos/cozinha-dia-celular.webp" />
              <img src="/fotos/cozinha-dia.webp" alt="Cozinha planejada da FBK em grafite e madeira, com a bancada iluminada" width={2400} height={1598} fetchPriority="high" />
            </picture>
            <div className="capa-logo"><Logo /></div>
            <div className="capa-texto">
              <h1>Móveis planejados de alto padrão <em>em Brasília DF.</em></h1>
              <p>Cada móvel desenhado para o seu espaço, <strong>do projeto à montagem.</strong></p>
              <Zap className="grande-botao pulsa">Solicitar orçamento</Zap>
            </div>
          </div>
        </section>

        <section className="sobre" id="empresa">
          <div className="titulo" data-surge>
            <h2>O móvel nasce do seu espaço, <em>não de um catálogo.</em></h2>
            <p>Projeto exclusivo, produção industrial e <strong>atendimento de perto.</strong></p>
          </div>
          <div className="sobre-foto" data-surge><Foto f="jantar" /></div>
          <div className="sobre-itens">{topicos.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </section>

        <section className="cartazes" id="ambientes">
          <div className="titulo" data-surge>
            <h2>Cada cômodo, <em>um projeto.</em></h2>
            <p>Escolha por onde começar.</p>
          </div>
          <Carrossel />
        </section>

        <section className="passeio" id="ideias">
          <div className="titulo" data-surge>
            <h2>Passeie pela casa <em>e junte ideias.</em></h2>
            <p>Toque em um cômodo <strong>e veja como ele pode ficar.</strong></p>
          </div>
          <Planta fotos pagina="/ideias/" />
          <div className="centro"><a className="botao" href="/ideias/">Ver ideias para cada cômodo</a></div>
        </section>

        <Detalhes />

        <section className="obras" id="projetos">
          <div className="titulo" data-surge>
            <h2>Garantia de alto padrão <em>em todos os projetos.</em></h2>
            <p>Loja, restaurante e hospital <strong>já escolheram a FBK.</strong></p>
          </div>
          <div className="obras-grade">
            {projetos.map((e) => (
              <a key={e.id} href={`/projetos/#${e.id}`}>
                <div><Foto f={e.foto} /></div>
                <h3>{e.nome}</h3><p>{e.tipo}. {e.itens}.</p>
              </a>
            ))}
          </div>
          <div className="acoes"><Zap msg="Olá! Vi os projetos no site da FBK e quero conversar sobre o meu.">Quero um projeto assim</Zap><a className="ligacao" href="/projetos/">Ver todos os projetos</a></div>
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

        <Endereco />

        <section className="despedida" id="contato">
          <Foto f="sala-noite" />
          <div><h2>Seu próximo ambiente <em>começa com uma conversa.</em></h2><p>Mande uma planta, uma foto <strong>ou só uma ideia.</strong></p><Zap className="grande-botao pulsa">Solicitar orçamento</Zap></div>
        </section>
      </main>
      <Rodape />
      <Convite />
      <Rolagem />
      <DadosDuvidas />
    </>
  );
}
