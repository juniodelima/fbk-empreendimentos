"use client";
import { useState } from "react";
import { fotos, type NomeFoto } from "@/conteudo";

const itens: [string, NomeFoto, string][] = [
  ["Luz embutida", "corredor-led", "A fita de LED some dentro do painel. Só a luz aparece."],
  ["Ripado de madeira", "sala-alta", "Sombra e relevo na parede, sem precisar de quadro."],
  ["Frentes lisas", "cozinha-torre", "Forno, armário e gaveta alinhados no mesmo plano."],
  ["Nicho iluminado", "lavanderia-pedra", "O que é bonito fica à vista. O resto, atrás da porta."],
  ["Canto curvo", "casa-bar", "A madeira acompanha a curva, sem quina no caminho."],
];

/** Detalhes de acabamento: tocar no nome troca a foto. */
export function Detalhes() {
  const [i, setI] = useState(0);
  return (
    <section className="detalhes" id="detalhes">
      <div className="detalhes-texto">
        <h2>Detalhes que aparecem <em>de perto.</em></h2>
        <div className="pilulas">{itens.map(([n], k) => <button key={n} type="button" aria-pressed={i === k} onClick={() => setI(k)}>{n}</button>)}</div>
        <p aria-live="polite" key={i}>{itens[i][2]}</p>
      </div>
      <div className="detalhes-fotos">{itens.map(([n, f], k) => <img key={f} src={`/fotos/${f}.webp`} alt={k === i ? fotos[f].alt : ""} width={fotos[f].w} height={fotos[f].h} loading="lazy" data-ativa={k === i} />)}</div>
    </section>
  );
}
