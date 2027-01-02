"use client";
import { useEffect, useRef, useState } from "react";
import { ambientes } from "@/conteudo";
import { Foto } from "./Foto";
import { Zap } from "./Zap";

/** Pixels por segundo. Maior = mais rápido. */
const VELOCIDADE = 34;
const n = ambientes.length;

/** Cartazes em volta contínua: passam sozinhos, param com o mouse sobre um botão e obedecem às setas, ao arrasto e ao dedo. */
export function Carrossel() {
  const faixa = useRef<HTMLDivElement>(null);
  const chips = useRef<HTMLDivElement>(null);
  const mover = useRef<(quantos: number) => void>(() => {});
  const irPara = useRef<(i: number) => void>(() => {});
  const pausado = useRef(false);
  const [atual, setAtual] = useState(0);
  const [parado, setParado] = useState(false);

  useEffect(() => {
    const f = faixa.current!;
    const anima = document.documentElement.classList.contains("anima");
    const cartoes = [...f.children] as HTMLElement[];
    let id = 0, pos = 0, ultimo = 0, alvo: number | null = null, esperaAte = 0, naTela = false, emCima = false, dedo = false, foco = false;
    let puxar: { x: number; pos: number; andou: boolean } | null = null, centro = -1;
    const passo = () => cartoes[1].offsetLeft - cartoes[0].offsetLeft;
    const volta = () => passo() * n;
    const meio = (i: number) => cartoes[i].offsetLeft + cartoes[i].offsetWidth / 2 - f.clientWidth / 2;
    // São três cópias da lista: ao sair da cópia do meio, volta uma volta inteira sem que se perceba
    const enrolar = () => {
      const v = volta();
      while (pos < v * 0.5) { pos += v; if (alvo !== null) alvo += v; if (puxar) puxar.pos += v; }
      while (pos >= v * 1.5) { pos -= v; if (alvo !== null) alvo -= v; if (puxar) puxar.pos -= v; }
    };
    const marcar = () => {
      const c = Math.round((pos - meio(0)) / passo());
      const i = ((c % n) + n) % n;
      if (i !== centro) { centro = i; setAtual(i); }
    };
    const esperar = (s: number) => { esperaAte = performance.now() + s * 1000; };

    const quadro = (agora: number) => {
      id = naTela ? requestAnimationFrame(quadro) : 0;
      const dt = Math.min(0.05, (agora - ultimo) / 1000);
      ultimo = agora;
      if (dedo) return;
      if (alvo !== null) {
        pos += (alvo - pos) * (1 - Math.exp(-dt * 7));
        if (Math.abs(alvo - pos) < 0.6) { pos = alvo; alvo = null; }
      } else if (puxar) {
        // a posição vem do mouse
      } else if (anima && !pausado.current && !emCima && !foco && agora > esperaAte && !document.querySelector("dialog[open]")) {
        pos += VELOCIDADE * dt;
      } else return;
      enrolar();
      f.scrollLeft = pos;
      marcar();
    };

    // O dedo e a roda do mouse usam a rolagem do próprio navegador; aqui só se acompanha
    const rolou = () => {
      if (alvo !== null || puxar || Math.abs(f.scrollLeft - pos) < 2) return;
      pos = f.scrollLeft;
      marcar();
      esperar(1.6);
      clearTimeout(fim);
      fim = window.setTimeout(() => { if (!dedo) { enrolar(); f.scrollLeft = pos; } }, 160);
    };
    let fim = 0;
    const tocou = () => { dedo = true; alvo = null; };
    const soltou = () => { dedo = false; pos = f.scrollLeft; esperar(1.6); };
    // Só para sobre os botões: a faixa ocupa a tela toda e pareceria travada se parasse sempre
    const entrou = (e: PointerEvent) => { if (e.pointerType === "mouse") emCima = !!(e.target as HTMLElement).closest("a"); };
    const saiu = (e: PointerEvent) => { if (e.pointerType === "mouse") emCima = false; };
    const apertou = (e: PointerEvent) => { if (e.pointerType === "mouse" && e.button === 0) { alvo = null; puxar = { x: e.clientX, pos, andou: false }; } };
    const arrastou = (e: PointerEvent) => {
      if (!puxar) return;
      if (Math.abs(e.clientX - puxar.x) > 5) { puxar.andou = true; f.dataset.puxando = ""; }
      pos = puxar.pos - (e.clientX - puxar.x);
      enrolar();
      f.scrollLeft = pos;
      marcar();
    };
    const largou = () => { if (!puxar) return; if (puxar.andou) esperar(0.8); puxar = null; setTimeout(() => delete f.dataset.puxando); };
    const focou = (e: FocusEvent) => { foco = (e.target as HTMLElement).matches(":focus-visible"); };
    const desfocou = () => { foco = false; };
    const semArrasto = (e: Event) => e.preventDefault();

    mover.current = (q) => { const base = Math.round(((alvo ?? pos) - meio(0)) / passo()) + q; alvo = meio(0) + base * passo(); esperar(3.5); };
    irPara.current = (i) => {
      const c = Math.round((pos - meio(0)) / passo());
      let d = (((i - c) % n) + n) % n;
      if (d > n / 2) d -= n;
      alvo = meio(0) + (c + d) * passo();
      esperar(4);
    };

    const iniciar = () => { pos = meio(n + Math.max(0, centro)); f.scrollLeft = pos; marcar(); };
    iniciar();
    const obs = new IntersectionObserver(([e]) => { naTela = e.isIntersecting; if (naTela && !id) { ultimo = performance.now(); id = requestAnimationFrame(quadro); } });
    obs.observe(f);
    let largura = innerWidth;
    const mudou = () => { if (innerWidth !== largura) { largura = innerWidth; iniciar(); } };
    f.addEventListener("scroll", rolou, { passive: true });
    f.addEventListener("touchstart", tocou, { passive: true });
    f.addEventListener("touchend", soltou);
    f.addEventListener("touchcancel", soltou);
    f.addEventListener("pointerover", entrou);
    f.addEventListener("pointerleave", saiu);
    f.addEventListener("pointerdown", apertou);
    f.addEventListener("dragstart", semArrasto);
    f.addEventListener("focusin", focou);
    f.addEventListener("focusout", desfocou);
    addEventListener("pointermove", arrastou);
    addEventListener("pointerup", largou);
    addEventListener("resize", mudou);
    return () => {
      cancelAnimationFrame(id); clearTimeout(fim); obs.disconnect();
      f.removeEventListener("scroll", rolou); f.removeEventListener("touchstart", tocou); f.removeEventListener("touchend", soltou); f.removeEventListener("touchcancel", soltou);
      f.removeEventListener("pointerover", entrou); f.removeEventListener("pointerleave", saiu); f.removeEventListener("pointerdown", apertou); f.removeEventListener("dragstart", semArrasto);
      f.removeEventListener("focusin", focou); f.removeEventListener("focusout", desfocou);
      removeEventListener("pointermove", arrastou); removeEventListener("pointerup", largou); removeEventListener("resize", mudou);
    };
  }, []);

  // No celular o nome do cômodo atual fica sempre à vista
  useEffect(() => {
    const c = chips.current!, b = c.children[atual] as HTMLElement;
    if (c.scrollWidth > c.clientWidth + 8) c.scrollTo({ left: b.offsetLeft - (c.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
  }, [atual]);

  return (
    <>
      <div className="chips" ref={chips}>{ambientes.map((a, i) => <button key={a.nome} type="button" aria-pressed={i === atual} onClick={() => irPara.current(i)}>{a.nome}</button>)}</div>
      <div className="carrossel" role="region" aria-label="Ambientes">
        <div className="faixa" ref={faixa}>
          {[0, 1, 2].flatMap((c) => ambientes.map((a, i) => (
            <article key={c + a.nome} className={"cartaz" + (i % 2 ? " papel" : " noite")} aria-hidden={c !== 1 || undefined}>
              <div className="cartaz-texto"><h3>{a.frase[0]} <em>{a.frase[1]}</em></h3><p>{a.curto}</p></div>
              <Foto f={a.foto} />
              <div className="cartaz-pe"><span>{a.nome}</span><Zap msg={a.msg} foraDoTab={c !== 1}>Pedir o meu</Zap></div>
            </article>
          )))}
        </div>
        <button type="button" className="seta volta" aria-label="Ambiente anterior" onClick={() => mover.current(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button>
        <button type="button" className="seta vai" aria-label="Próximo ambiente" onClick={() => mover.current(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg></button>
        <button type="button" className="pausa" aria-label={parado ? "Continuar o movimento" : "Pausar o movimento"} onClick={() => { pausado.current = !parado; setParado(!parado); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={parado ? "M9 6v12l9-6z" : "M9 6v12M15 6v12"} /></svg>
        </button>
      </div>
    </>
  );
}
