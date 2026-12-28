"use client";
import { useState } from "react";

/** Lista de tópicos: um aberto por vez. */
export function Topicos({ itens }: { itens: [string, string][] }) {
  const [aberto, setAberto] = useState(0);
  return (
    <ul className="topicos">
      {itens.map(([t, d], i) => (
        <li key={t} data-aberto={aberto === i} style={{ "--i": i } as React.CSSProperties}>
          <h3><button type="button" aria-expanded={aberto === i} aria-controls={"topico-" + i} onClick={() => setAberto(aberto === i ? -1 : i)}>{t}<i aria-hidden="true" /></button></h3>
          <div id={"topico-" + i} className="dobra"><p>{d}</p></div>
        </li>
      ))}
    </ul>
  );
}
