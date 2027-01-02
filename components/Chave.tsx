"use client";
import { inicio, type Versao } from "@/site.config";

/** Seletor para comparar as versões do site. Troca de versão sem perder a seção em que a pessoa está. */
export function Chave({ v }: { v: Versao }) {
  const trocar = (e: React.MouseEvent<HTMLAnchorElement>, para: Versao) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const projetos = location.pathname.includes("/projetos");
    const secao = [...document.querySelectorAll("main section[id]")].find((s) => { const r = s.getBoundingClientRect(); return r.top <= innerHeight / 2 && r.bottom > innerHeight / 2; });
    location.href = inicio(para) + (projetos ? "projetos/" : "") + (secao && secao.id !== "inicio" ? "#" + secao.id : "");
  };
  return (
    <div className="chave" role="group" aria-label="Comparar versões do site">
      <span aria-hidden="true">Versão</span>
      {([1, 2, 3] as const).map((k) => <a key={k} href={inicio(k)} aria-label={`Versão ${k}`} aria-current={k === v ? "true" : undefined} onClick={(e) => trocar(e, k)}>{k}</a>)}
    </div>
  );
}
