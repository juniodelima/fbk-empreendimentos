"use client";
import { useEffect, useRef, useState } from "react";
import { fotos, type NomeFoto } from "@/conteudo";

const itens: [string, NomeFoto, string][] = [
  ["Luz embutida", "corredor-led", "A fita de LED some dentro do painel. Só a luz aparece."],
  ["Ripado de madeira", "sala-alta", "Sombra e relevo na parede, sem precisar de quadro."],
  ["Frentes lisas", "cozinha-torre", "Forno, armário e gaveta alinhados no mesmo plano."],
  ["Nicho iluminado", "lavanderia-pedra", "O que é bonito fica à vista. O resto, atrás da porta."],
  ["Canto curvo", "casa-bar", "A madeira acompanha a curva, sem quina no caminho."],
];

/** Segundos que cada detalhe fica na tela. */
const TEMPO = 4.5;

/** Detalhes de acabamento: passam sozinhos, param com o mouse sobre os nomes, e tocar no nome troca a foto. */
export function Detalhes() {
  const secao = useRef<HTMLElement>(null);
  const pilulas = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [anima, setAnima] = useState(false);
  const [naTela, setNaTela] = useState(false);
  const [emCima, setEmCima] = useState(false);

  useEffect(() => {
    setAnima(document.documentElement.classList.contains("anima"));
    const obs = new IntersectionObserver(([e]) => setNaTela(e.isIntersecting), { threshold: 0.35 });
    obs.observe(secao.current!);
    return () => obs.disconnect();
  }, []);

  // No celular os nomes ficam em uma linha só, e o atual vem para o meio
  useEffect(() => {
    const c = pilulas.current!, b = c.children[i] as HTMLElement;
    if (c.scrollWidth > c.clientWidth + 4) c.scrollTo({ left: c.scrollLeft + b.getBoundingClientRect().left - (innerWidth - b.offsetWidth) / 2, behavior: "smooth" });
  }, [i]);

  const mouse = (v: boolean) => (e: React.PointerEvent) => { if (e.pointerType === "mouse") setEmCima(v); };
  return (
    <section ref={secao} className="detalhes" id="detalhes" data-parado={!naTela || emCima} style={{ "--dura": TEMPO + "s" } as React.CSSProperties}>
      <div className="detalhes-texto">
        <h2>Detalhes que aparecem <em>de perto.</em></h2>
        {/* A troca acontece quando a cápsula termina de encher, então pausar a animação pausa tudo */}
        <div className="pilulas" ref={pilulas} onPointerEnter={mouse(true)} onPointerLeave={mouse(false)} onAnimationEnd={() => setI((i + 1) % itens.length)}>
          {itens.map(([n], k) => <button key={n} type="button" aria-pressed={i === k} data-andando={anima && i === k} onClick={() => setI(k)}>{n}</button>)}
        </div>
        <p key={i}>{itens[i][2]}</p>
      </div>
      <div className="detalhes-fotos">{itens.map(([n, f], k) => <img key={f} src={`/fotos/${f}.webp`} alt={k === i ? fotos[f].alt : ""} width={fotos[f].w} height={fotos[f].h} loading="lazy" data-ativa={k === i} />)}</div>
    </section>
  );
}
