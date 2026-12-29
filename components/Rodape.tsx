import { linkMapa, linkWhatsApp, site } from "@/site.config";
import { Logo } from "./Logo";

export function Rodape() {
  return (
    <footer className="rodape">
      <Logo />
      <p>Móveis planejados de alto padrão em Brasília, para casas, empresas e indústrias.</p>
      <address>
        <a href={linkMapa} target="_blank" rel="noopener">{site.edificio}, {site.endereco}, {site.cidade}/{site.uf}</a>
        <a href={linkWhatsApp()} target="_blank" rel="noopener">{site.telefone}</a>
        <a href={site.instagram} target="_blank" rel="noopener">@fbkempreendimentos</a>
      </address>
      <div className="confianca">
        <a className="selo" href={`https://transparencyreport.google.com/safe-browsing/search?url=${encodeURIComponent(site.dominio ?? "https://fbk-empreendimentos.vercel.app")}`} target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 5.500v6c0 4.500 3 7.800 7 9.500 4-1.700 7-5 7-9.500v-6zM9 12l2.200 2.200L15.200 10" /></svg>Site seguro
        </a>
        {site.reclameAquiNadaConsta && (
          <a className="selo" href="https://www.reclameaqui.com.br/busca/?q=FBK%20Empreendimentos" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m8 12.300 2.700 2.700L16 9.500" /></svg>Reclame Aqui: nada consta
          </a>
        )}
        <a className="feito" href="https://voxtel.ia.br/" target="_blank" rel="noopener">Desenvolvido por <img src="/voxtel.webp" alt="Voxtel AI" width={258} height={64} loading="lazy" /></a>
      </div>
    </footer>
  );
}
