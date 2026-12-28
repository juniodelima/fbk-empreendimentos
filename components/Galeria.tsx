"use client";
import { useRef, useState } from "react";
import type { Foto } from "@/conteudo";

export function Galeria({ fotos }: { fotos: Foto[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const ir = (d: number) => setI((x) => (x + d + fotos.length) % fotos.length);
  return (
    <>
      <div className={"galeria" + (fotos.length < 4 ? " poucas" : "")}>
        {fotos.map((f, k) => (
          <button key={f.src} type="button" onClick={() => { setI(k); ref.current?.showModal(); }} aria-label={`Ampliar: ${f.alt}`}>
            <img src={`/fotos/${f.src}.webp`} alt={f.alt} width={f.w} height={f.h} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog ref={ref} className="ampliada" aria-label="Foto ampliada" onClick={(e) => e.target === ref.current && ref.current.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") ir(1); if (e.key === "ArrowLeft") ir(-1); }}>
        <img src={`/fotos/${fotos[i].src}.webp`} alt={fotos[i].alt} width={fotos[i].w} height={fotos[i].h} loading="lazy" />
        <p>{fotos[i].alt}</p>
        <div><button type="button" onClick={() => ir(-1)}>Anterior</button><button type="button" onClick={() => ir(1)}>Próxima</button><button type="button" onClick={() => ref.current?.close()}>Fechar</button></div>
      </dialog>
    </>
  );
}
