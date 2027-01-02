"use client";
import { useState } from "react";
import { Logo } from "./Logo";
import { Zap } from "./Zap";

const itens = [["A empresa", "#empresa"], ["Projetos", "projetos/"], ["Ideias", "ideias/"], ["Ambientes", "#ambientes"], ["Fábrica", "#fabrica"], ["Como funciona", "#processo"], ["Dúvidas", "#duvidas"], ["Endereço", "#endereco"]];

export function Topo() {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="topo" data-aberto={aberto} onKeyDown={(e) => e.key === "Escape" && setAberto(false)}>
      <a className="topo-logo" href={"/"} aria-label="FBK, página inicial"><Logo /></a>
      <nav id="menu" aria-label="Principal" onClick={(e) => (e.target as HTMLElement).tagName === "A" && setAberto(false)}>
        <a className="so-interna" href="/">Início</a>
        {itens.map(([n, h], i) => <a key={h} href={"/" + h} style={{ "--i": i } as React.CSSProperties}>{n}</a>)}
        <Zap className="menu-zap">Solicitar orçamento</Zap>
      </nav>
      <Zap className="pequeno">Solicitar orçamento</Zap>
      <button type="button" className="menu" aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(!aberto)}>{aberto ? "Fechar" : "Menu"}</button>
    </header>
  );
}
