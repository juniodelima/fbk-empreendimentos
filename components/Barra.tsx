import { inicio, linkWhatsApp, type Versao } from "@/site.config";
import { IconeZap } from "./Zap";

const itens = [
  ["projetos", "Projetos", "projetos/", "M4 5h7v7H4zM14 5h6v4h-6zM14 12h6v7h-6zM4 15h7v4H4z"],
  ["ambientes", "Ambientes", "#ambientes", "M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M3 12a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v6H3zM6 18v2m12-2v2"],
  ["processo", "Etapas", "#processo", "m4 6 1.5 1.5L8 5m-4 7 1.5 1.5L8 11m-4 7 1.5 1.5L8 17M12 6.500h8M12 12.500h8M12 18.500h8"],
  ["duvidas", "Dúvidas", "#duvidas", "M4 5h16v11h-8l-4 4v-4H4zM10 9a2 2 0 1 1 2.500 2v.8m0 1.700v.1"],
];

/** Barra de navegação do celular, sempre ao alcance do polegar. */
export function Barra({ v }: { v: Versao }) {
  const link = ([id, nome, href, d]: string[]) => (
    <a key={id} href={inicio(v) + href} data-secao={id}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>{nome}</a>
  );
  return (
    <nav className="barra" aria-label="Atalhos">
      {itens.slice(0, 2).map(link)}
      <a className="barra-zap" href={linkWhatsApp()} target="_blank" rel="noopener"><i><IconeZap /></i>WhatsApp</a>
      {itens.slice(2).map(link)}
    </nav>
  );
}
