"use client";
import { useEffect } from "react";

/** Liga a rolagem às cenas: cada [data-cena] recebe --p de 0 a 1 e o passo atual; dentro dela, cada [data-i] recebe o estado feito, atual ou espera. */
export function Rolagem() {
  useEffect(() => {
    const raiz = document.documentElement;
    const cenas = [...document.querySelectorAll<HTMLElement>("[data-cena]")];
    const flutuam = [...document.querySelectorAll<HTMLElement>("[data-flutua]")];
    const anima = raiz.classList.contains("anima");
    let id = 0;
    const medir = () => {
      id = 0;
      raiz.toggleAttribute("data-rolou", scrollY > 40);
      if (!anima) return;
      const h = innerHeight;
      for (const c of cenas) {
        const r = c.getBoundingClientRect();
        if (r.bottom < -h || r.top > h * 2) continue;
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - h)));
        c.style.setProperty("--p", p.toFixed(4));
        const n = Number(c.dataset.passos);
        if (!n) continue;
        const passo = String(Math.min(n - 1, Math.floor(p * n)));
        if (c.dataset.passo === passo) continue;
        c.dataset.passo = passo;
        for (const e of c.querySelectorAll<HTMLElement>("[data-i]")) e.dataset.estado = e.dataset.i! < passo ? "feito" : e.dataset.i === passo ? "atual" : "espera";
      }
      for (const f of flutuam) {
        const r = f.parentElement!.getBoundingClientRect();
        if (r.bottom > 0 && r.top < h) f.style.setProperty("--d", (((r.top + r.height / 2) / h) * 2 - 1).toFixed(3));
      }
    };
    const pedir = () => { id ||= requestAnimationFrame(medir); };
    medir();
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);

    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      const video = e.target as HTMLVideoElement;
      if (e.isIntersecting && !video.poster) video.poster = video.dataset.poster!;
      if (!anima) return;
      e.isIntersecting ? video.play().catch(() => {}) : video.pause();
    }), { rootMargin: "300px" });
    document.querySelectorAll("video[data-auto]").forEach((v) => obs.observe(v));

    // Blocos que surgem quando entram na tela
    const surge = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); surge.unobserve(e.target); } }), { rootMargin: "0px 0px -18% 0px" });
    document.querySelectorAll("[data-surge]").forEach((e) => surge.observe(e));
    return () => { surge.disconnect(); removeEventListener("scroll", pedir); removeEventListener("resize", pedir); cancelAnimationFrame(id); obs.disconnect(); };
  }, []);
  return null;
}

/** Botão que leva a um passo de uma cena presa na tela. */
export function IrParaPasso({ i, n, children }: { i: number; n: number; children: React.ReactNode }) {
  return (
    <button type="button" className={`passo-botao b${i}`} onClick={(e) => {
      if (!document.documentElement.classList.contains("anima")) return;
      const c = e.currentTarget.closest<HTMLElement>("[data-cena]")!;
      scrollTo({ top: c.offsetTop + ((i + 0.5) / n) * (c.offsetHeight - innerHeight), behavior: "smooth" });
    }}>{children}</button>
  );
}
