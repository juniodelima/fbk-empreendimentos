import { linkWhatsApp } from "@/site.config";
import { IconeZap } from "./Zap";

const casa = "m4 11 8-7 8 7M6 9.500V20h12V9.500M10 20v-6h4v6";
const ideias = "M3 4h18v16H3zM3 13h7M14 4v5m0 4v7M14 13h7";

const itens = [
  ["projetos", "Projetos", "projetos/", "M4 5h7v7H4zM14 5h6v4h-6zM14 12h6v7h-6zM4 15h7v4H4z"],
  ["ambientes", "Ambientes", "#ambientes", "M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M3 12a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v6H3zM6 18v2m12-2v2"],
  ["processo", "Etapas", "#processo", "m4 6 1.5 1.5L8 5m-4 7 1.5 1.5L8 11m-4 7 1.5 1.5L8 17M12 6.500h8M12 12.500h8M12 18.500h8"],
  ["duvidas", "Dúvidas", "#duvidas", "M4 5h16v11h-8l-4 4v-4H4zM10 9a2 2 0 1 1 2.500 2v.8m0 1.700v.1"],
];

/** Nas outras páginas, o primeiro atalho volta ao início. */
const itensInternos = [["inicio", "Início", "", casa], itens[0], ["ideias", "Ideias", "ideias/", ideias], itens[3]];

/** Barra de navegação do celular, sempre ao alcance do polegar. */
export function Barra({ interna = false }: { interna?: boolean }) {
  const lista = interna ? itensInternos : itens;
  const link = ([id, nome, href, d]: string[]) => (
    <a key={id} href={"/" + href} data-secao={id}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>{nome}</a>
  );
  return (
    <nav className="barra" aria-label="Atalhos">
      {lista.slice(0, 2).map(link)}
      <a className="barra-zap" href={linkWhatsApp()} target="_blank" rel="noopener"><i><IconeZap /></i>WhatsApp</a>
      {lista.slice(2).map(link)}
    </nav>
  );
}
