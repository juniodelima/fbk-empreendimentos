import { linkMapa, linkRota, linkWaze, linkWhatsApp, site } from "@/site.config";

/** Foto do prédio, botões de rota e mapa. `claro` usa o mapa de fundo bege. */
export function Endereco({ claro }: { claro?: boolean }) {
  const tom = claro ? "-claro" : "";
  return (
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
            <source media="(max-width: 860px)" srcSet={`/fotos/mapa-celular${tom}.webp`} width={920} height={1120} />
            <img src={`/fotos/mapa${tom}.webp`} alt="" width={1800} height={1650} loading="lazy" />
          </picture>
          <span className="mapa-pino" aria-hidden="true"><i /><svg viewBox="0 0 24 30"><path d="M12 0a12 12 0 0 0-12 12c0 8.500 12 18 12 18s12-9.500 12-18A12 12 0 0 0 12 0z" /><circle cx="12" cy="12" r="4.500" /></svg></span>
          <span className="mapa-cartao"><span><strong>FBK Empreendimentos</strong>{site.edificio}, Sala 103</span><span className="botao">Abrir no Google Maps</span></span>
        </a>
        <a className="mapa-credito" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>
      </div>
    </section>
  );
}
