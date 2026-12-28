"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Cena = dynamic(() => import("./Cena"), { ssr: false });

type Modo = "espera" | "3d" | "estatico";

function temWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch { return false; }
}

/** Mostra a imagem parada primeiro e troca pelo 3D quando ele estiver pronto. */
export function Palco() {
  const ref = useRef<HTMLDivElement>(null);
  const [modo, setModo] = useState<Modo>("espera");
  const [pronto, setPronto] = useState(false);
  const [visivel, setVisivel] = useState(true);
  const [congelar, setCongelar] = useState<"inicio" | "final" | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("cena"); // ?cena=inicio|final gera as imagens paradas
    const captura = q === "inicio" || q === "final" ? q : null;
    const economia = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!captura && (matchMedia("(prefers-reduced-motion: reduce)").matches || economia || !temWebGL())) { setModo("estatico"); return; }
    setCongelar(captura);
    const iniciar = () => setModo("3d");
    let id = 0;
    const agendar = () => { id = window.setTimeout(iniciar, 250); }; // só depois da página carregada
    if (document.readyState === "complete") agendar(); else addEventListener("load", agendar, { once: true });
    const obs = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting));
    if (ref.current) obs.observe(ref.current);
    return () => { removeEventListener("load", agendar); clearTimeout(id); obs.disconnect(); };
  }, []);

  return (
    <div ref={ref} className="palco" data-modo={modo} data-pronto={pronto} aria-hidden="true">
      <picture className="quadro quadro-inicio">
        <source media="(max-aspect-ratio: 95/100)" srcSet="/cena/inicio-celular.webp" />
        <img src="/cena/inicio.webp" alt="" fetchPriority="high" width={1920} height={1080} />
      </picture>
      <picture className="quadro quadro-final">
        <source media="(max-aspect-ratio: 95/100)" srcSet="/cena/final-celular.webp" />
        <img src="/cena/final.webp" alt="" loading="lazy" width={1920} height={1080} />
      </picture>
      {modo === "3d" && <div className="tela"><Cena ativo={visivel} congelar={congelar} aoIniciar={() => setPronto(true)} /></div>}
    </div>
  );
}
