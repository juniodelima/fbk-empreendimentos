import { linkMapa, linkWhatsApp, site } from "@/site.config";
import { Logo } from "./Logo";

export function Rodape() {
  return (
    <footer className="rodape">
      <Logo />
      <p>Móveis planejados e marcenaria de alto padrão em Brasília, para casas e empresas.</p>
      <address>
        <a href={linkMapa} target="_blank" rel="noopener">{site.endereco}, {site.cidade}/{site.uf}</a>
        <a href={linkWhatsApp()} target="_blank" rel="noopener">{site.telefone}</a>
        <a href={site.instagram} target="_blank" rel="noopener">@fbkempreendimentos</a>
      </address>
    </footer>
  );
}
