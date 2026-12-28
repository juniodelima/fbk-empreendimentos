"use client";
import { useMemo, useRef, useState } from "react";
import type { Foto } from "@/conteudo";
import { puxarParaFechar } from "./puxar";

/** Fotos do projeto. Ao tocar, abre em tela cheia: arraste para o lado para passar, para baixo para fechar. */
export function Galeria({ fotos }: { fotos: Foto[] }) {
  const janela = useRef<HTMLDialogElement>(null);
  const faixa = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const fechar = () => janela.current?.close();
  const puxar = useMemo(() => puxarParaFechar(() => janela.current?.close()), []);
  const ir = (k: number, suave = true) => {
    const f = faixa.current!;
    f.scrollTo({ left: ((k + fotos.length) % fotos.length) * f.clientWidth, behavior: suave ? "smooth" : "instant" });
  };
  return (
    <>
      <div className={"galeria" + (fotos.length < 4 ? " poucas" : "")}>
        {fotos.map((f, k) => (
          <button key={f.src} type="button" onClick={() => { janela.current?.showModal(); setI(k); ir(k, false); }} aria-label={`Ampliar: ${f.alt}`}>
            <img src={`/fotos/${f.src}.webp`} alt={f.alt} width={f.w} height={f.h} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog ref={janela} className="ampliada" aria-label="Foto ampliada" {...puxar}
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); ir(i + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); ir(i - 1); } }}>
        <div className="ampliada-faixa" ref={faixa} onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
          {fotos.map((f) => (
            <figure key={f.src} onClick={(e) => e.target === e.currentTarget && fechar()}>
              <img src={`/fotos/${f.src}.webp`} alt={f.alt} width={f.w} height={f.h} loading="lazy" />
            </figure>
          ))}
        </div>
        <p>{fotos[i]?.alt}</p>
        <div className="ampliada-botoes">
          {fotos.length > 1 && <button type="button" aria-label="Foto anterior" onClick={() => ir(i - 1)}>‹</button>}
          {fotos.length > 1 && <span>{i + 1} de {fotos.length}</span>}
          {fotos.length > 1 && <button type="button" aria-label="Próxima foto" onClick={() => ir(i + 1)}>›</button>}
        </div>
        <button type="button" className="ampliada-x" aria-label="Fechar" onClick={fechar}>×</button>
      </dialog>
    </>
  );
}
