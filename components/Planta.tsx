import { comodos } from "@/conteudo";
import { Foto } from "./Foto";

/** Planta da casa: cada cômodo leva às ideias dele. Com `fotos`, o piso de cada cômodo é uma foto. */
export function Planta({ fotos = false, pagina = "" }: { fotos?: boolean; pagina?: string }) {
  return (
    <nav className={"planta" + (fotos ? " com-fotos" : "")} aria-label="Planta da casa: escolha um cômodo">
      {comodos.map((c, i) => <a key={c.id} className={"b" + i} href={`${pagina}#${c.id}`}>{fotos && <Foto f={c.f[0]} />}<span>{c.nome}</span></a>)}
    </nav>
  );
}
