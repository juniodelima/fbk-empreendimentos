"use client";
import { useEffect } from "react";

/** Liga a rolagem às cenas: cada [data-cena] recebe --p de 0 a 1 e o passo atual. */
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
        if (n) c.dataset.passo = String(Math.min(n - 1, Math.floor(p * n)));
        const trilho = c.querySelector<HTMLElement>("[data-trilho]");
        if (trilho) c.style.setProperty("--x", `${-p * Math.max(0, trilho.scrollWidth - innerWidth)}px`);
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

    const video = document.querySelector<HTMLVideoElement>("video[data-auto]");
    const obs = new IntersectionObserver(([e]) => {
      if (!video) return;
      if (e.isIntersecting && !video.poster) video.poster = video.dataset.poster!;
      if (!anima) return;
      e.isIntersecting ? video.play().catch(() => {}) : video.pause();
    }, { rootMargin: "600px" });
    if (video) obs.observe(video);
    return () => { removeEventListener("scroll", pedir); removeEventListener("resize", pedir); cancelAnimationFrame(id); obs.disconnect(); };
  }, []);
  return null;
}

/** Botão que leva a um passo de uma cena presa na tela. */
export function IrParaPasso({ i, n, children }: { i: number; n: number; children: React.ReactNode }) {
  return (
    <button type="button" className={`passo-botao b${i}`} onClick={(e) => {
      const c = e.currentTarget.closest<HTMLElement>("[data-cena]")!;
      scrollTo({ top: c.offsetTop + ((i + 0.5) / n) * (c.offsetHeight - innerHeight), behavior: "smooth" });
    }}>{children}</button>
  );
}
