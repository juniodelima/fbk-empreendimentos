"use client";
import { useState } from "react";
import { linkWhatsApp } from "@/site.config";
import { Logo } from "./Logo";

const itens = [["A empresa", "/#empresa"], ["Ambientes", "/#ambientes"], ["Fábrica", "/#fabrica"], ["Como funciona", "/#processo"], ["Projetos", "/projetos/"], ["Dúvidas", "/#duvidas"]];

export function Topo() {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="topo" data-aberto={aberto} onKeyDown={(e) => e.key === "Escape" && setAberto(false)}>
      <a className="topo-logo" href="/" aria-label="FBK, página inicial"><Logo /></a>
      <nav id="menu" aria-label="Principal" onClick={(e) => (e.target as HTMLElement).tagName === "A" && setAberto(false)}>
        {itens.map(([n, h]) => <a key={h} href={h}>{n}</a>)}
      </nav>
      <a className="botao pequeno" href={linkWhatsApp()} target="_blank" rel="noopener">Fazer orçamento</a>
      <button type="button" className="menu" aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(!aberto)}>{aberto ? "Fechar" : "Menu"}</button>
    </header>
  );
}
