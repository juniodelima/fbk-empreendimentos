"use client";
import { useEffect } from "react";

const rola = (e: HTMLElement) => e.scrollWidth > e.clientWidth + 8;
/** Leva um item para o meio da faixa em que ele está, sem mexer na página. */
const centralizar = (e: HTMLElement) => {
  const f = e.parentElement!;
  if (rola(f)) f.scrollTo({ left: e.offsetLeft - f.offsetLeft - (f.clientWidth - e.offsetWidth) / 2, behavior: "smooth" });
};

/** Logo da capa que sobe para o menu, seção atual na barra, vídeos e blocos que surgem ao entrar na tela. */
export function Rolagem() {
  useEffect(() => {
    const raiz = document.documentElement;
    const anima = raiz.classList.contains("anima");
    const capa = document.querySelector<HTMLElement>(".capa");
    const secoes = [...document.querySelectorAll<HTMLElement>("main section[id]")];
    const ideias = !!document.querySelector(".ideias");
    let id = 0, antes = scrollY, secao = "";

    // Marca a seção atual na barra do celular e nos filtros da página de projetos
    const marcar = (nova: string) => {
      if (nova === secao) return;
      secao = nova;
      const naBarra = ideias ? "ideias" : document.querySelector(".pagina") ? "projetos" : nova;
      if (ideias) raiz.dataset.comodo = nova;
      document.querySelectorAll<HTMLElement>(".barra [data-secao],.filtros a,.ideias .planta a").forEach((a) => {
        const atual = a.dataset.secao ? a.dataset.secao === naBarra : a.getAttribute("href") === "#" + nova;
        a.toggleAttribute("data-atual", atual);
        if (atual) centralizar(a);
      });
    };
    const medir = () => {
      id = 0;
      const y = Math.max(0, scrollY), h = innerHeight;
      raiz.toggleAttribute("data-rolou", y > 40);
      if (Math.abs(y - antes) > 6) { raiz.toggleAttribute("data-desce", y > antes && y > 300); antes = y; }
      // Na página de ideias o cômodo só vira o atual quando já está no alto da tela
      const linha = ideias ? Math.max(h * 0.3, 245) : h / 2;
      marcar(secoes.find((s) => { const r = s.getBoundingClientRect(); return r.top <= linha && r.bottom > linha; })?.id ?? "");
      if (!capa) return;
      // --t vai de 0 (logo grande no centro) a 1 (logo no menu) enquanto a capa está parada na tela
      const parada = capa.offsetHeight - h;
      if (anima) { const t = Math.min(1, y / Math.max(1, parada * 0.85)); raiz.style.setProperty("--t", (t * t * (3 - 2 * t)).toFixed(4)); }
      raiz.dataset.capa = y <= parada + 4 ? "livre" : y < capa.offsetHeight - 76 ? "noite" : "fim";
    };
    const pedir = () => { id ||= requestAnimationFrame(medir); };
    medir();
    // Quem chega por um link com # já abre na seção; depois disso os saltos são suaves
    const pronto = setTimeout(() => raiz.setAttribute("data-pronto", ""), 700);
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
    return () => { clearTimeout(pronto); surge.disconnect(); removeEventListener("scroll", pedir); removeEventListener("resize", pedir); cancelAnimationFrame(id); obs.disconnect(); };
  }, []);
  return null;
}
