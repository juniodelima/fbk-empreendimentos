import { Convite } from "@/components/Convite";
import { Foto } from "@/components/Foto";
import { Galeria } from "@/components/Galeria";
import { Planta } from "@/components/Planta";
import { Rodape } from "@/components/Rodape";
import { Rolagem } from "@/components/Rolagem";
import { Topo } from "@/components/Topo";
import { Voltar } from "@/components/Voltar";
import { Zap } from "@/components/Zap";
import { comodos, fotos } from "@/conteudo";

export const metadata = {
  title: "Ideias de Móveis Planejados para Cada Cômodo | FBK Brasília",
  description: "Passeie pela planta e veja ideias de móveis planejados para cozinha, sala, quarto, closet, bar, área gourmet e lavanderia. FBK, em Brasília.",
};

/** A planta fica parada na tela e marca o cômodo atual; a cor da página acompanha (Rolagem.tsx e "ideias" em estilo.css). */
export default function Ideias() {
  return (
    <>
      <a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <Topo />
      <main id="conteudo" className="pagina ideias">
        <div className="casa">
          <Planta />
          <div className="comodos">
          <div className="comodo entrada">
            <div className="comodo-texto"><Voltar /><h1>Ideias para <em>cada cômodo.</em></h1><p>Toque em um cômodo da planta ou vá descendo a página.</p></div>
            <div className="entrada-foto"><Foto f="sala" /></div>
          </div>
          {comodos.map((c) => (
            <section key={c.id} id={c.id} className="comodo">
              <div className="comodo-texto"><h2>{c.nome}</h2><p>{c.texto}</p><Zap msg={c.msg}>{c.botao}</Zap></div>
              <Galeria fotos={c.f.map((n) => fotos[n])} />
            </section>
          ))}
          </div>
        </div>
        <div className="pagina-fim"><h2>Gostou de alguma? <em>Vamos conversar.</em></h2><Zap className="grande-botao pulsa" msg="Olá! Vi as ideias no site da FBK e quero conversar sobre o meu ambiente.">Solicitar orçamento</Zap><Voltar /></div>
      </main>
      <Rodape />
      <Convite interna />
      <Rolagem />
    </>
  );
}
