"use client";
import { useEffect } from "react";

const rola = (e: HTMLElement) => e.scrollWidth > e.clientWidth + 8;
/** Leva um item para o meio da faixa em que ele está, sem mexer na página. */
const centralizar = (e: HTMLElement) => {
  const f = e.parentElement!;
  if (rola(f)) f.scrollTo({ left: e.offsetLeft - f.offsetLeft - (f.clientWidth - e.offsetWidth) / 2, behavior: "smooth" });
};

/** Liga a rolagem às cenas: cada [data-cena] recebe --p de 0 a 1 e o passo atual; dentro dela, cada [data-i] recebe o estado feito, atual ou espera. */
export function Rolagem() {
  useEffect(() => {
    const raiz = document.documentElement;
    const cenas = [...document.querySelectorAll<HTMLElement>("[data-cena]")];
    const flutuam = [...document.querySelectorAll<HTMLElement>("[data-flutua]")];
    const anima = raiz.classList.contains("anima");
    const faixas = [...document.querySelectorAll<HTMLElement>("[data-faixa]")];
    // No computador a faixa já abre com cartões dos dois lados
    for (const f of faixas) if (f.dataset.comeca && matchMedia("(min-width:861px)").matches && rola(f)) { const e = f.children[+f.dataset.comeca] as HTMLElement; f.scrollTo({ left: e.offsetLeft - (f.clientWidth - e.offsetWidth) / 2, behavior: "instant" }); }
    const secoes = [...document.querySelectorAll<HTMLElement>("main section[id]")];
    let id = 0, antes = scrollY, secao = "";

    // Marca a seção atual na barra do celular e nos filtros da página de projetos
    const marcar = (nova: string) => {
      if (nova === secao) return;
      secao = nova;
      const naBarra = document.querySelector(".pagina") ? "projetos" : nova;
      document.querySelectorAll<HTMLElement>(".barra [data-secao],.filtros a").forEach((a) => {
        const atual = a.dataset.secao ? a.dataset.secao === naBarra : a.getAttribute("href") === "#" + nova;
        a.toggleAttribute("data-atual", atual);
        if (atual) centralizar(a);
      });
    };
    const medir = () => {
      id = 0;
      raiz.toggleAttribute("data-rolou", scrollY > 40);
      const h = innerHeight;
      if (Math.abs(scrollY - antes) > 6) { raiz.toggleAttribute("data-desce", scrollY > antes && scrollY > 300); antes = scrollY; }
      marcar(secoes.find((s) => { const r = s.getBoundingClientRect(); return r.top <= h / 2 && r.bottom > h / 2; })?.id ?? "");
      if (!anima) return;
      for (const c of cenas) {
        const r = c.getBoundingClientRect();
        if (r.bottom < -h || r.top > h * 2) continue;
        // No celular os ambientes são uma faixa de arrastar: o passo vem do cartão que está no centro
        const faixa = c.querySelector<HTMLElement>("[data-faixa]");
        if (faixa && rola(faixa)) {
          const meio = faixa.scrollLeft + faixa.clientWidth / 2;
          const dist = [...faixa.children].map((e) => Math.abs((e as HTMLElement).offsetLeft + (e as HTMLElement).offsetWidth / 2 - meio));
          const k = String(dist.indexOf(Math.min(...dist)));
          if (c.dataset.passo !== k) { c.dataset.passo = k; centralizar(c.querySelector<HTMLElement>(".b" + k)!); }
          continue;
        }
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - h)));
        c.style.setProperty("--p", p.toFixed(4));
        const n = Number(c.dataset.passos);
        if (!n) continue;
        const passo = String(Math.min(n - 1, Math.floor(p * n)));
        if (c.dataset.passo === passo) continue;
        // Toque leve ao cumprir uma etapa (celulares Android)
        if (c.id === "processo" && passo > (c.dataset.passo ?? "0") && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(12);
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
    // Quem chega por um link com # já abre na seção; depois disso os saltos são suaves
    const pronto = setTimeout(() => raiz.setAttribute("data-pronto", ""), 700);
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);
    faixas.forEach((f) => f.addEventListener("scroll", pedir, { passive: true }));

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
    return () => { clearTimeout(pronto); surge.disconnect(); removeEventListener("scroll", pedir); removeEventListener("resize", pedir); faixas.forEach((f) => f.removeEventListener("scroll", pedir)); cancelAnimationFrame(id); obs.disconnect(); };
  }, []);
  return null;
}

/** Botão que leva a um passo de uma cena presa na tela. */
export function IrParaPasso({ i, n, children }: { i: number; n: number; children: React.ReactNode }) {
  return (
    <button type="button" className={`passo-botao b${i}`} onClick={(e) => {
      if (!document.documentElement.classList.contains("anima")) return;
      const c = e.currentTarget.closest<HTMLElement>("[data-cena]")!;
      const faixa = c.querySelector<HTMLElement>("[data-faixa]");
      if (faixa && rola(faixa)) return centralizar(faixa.children[i] as HTMLElement);
      scrollTo({ top: c.offsetTop + ((i + 0.5) / n) * (c.offsetHeight - innerHeight), behavior: "smooth" });
    }}>{children}</button>
  );
}
