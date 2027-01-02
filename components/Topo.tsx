"use client";
import { useState } from "react";
import { comparandoVersoes, inicio, type Versao } from "@/site.config";
import { Chave } from "./Chave";
import { Logo } from "./Logo";
import { Zap } from "./Zap";

const itens = [["A empresa", "#empresa"], ["Projetos", "projetos/"], ["Ambientes", "#ambientes"], ["Fábrica", "#fabrica"], ["Como funciona", "#processo"], ["Dúvidas", "#duvidas"], ["Endereço", "#endereco"]];

export function Topo({ v = 1 }: { v?: Versao }) {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="topo" data-aberto={aberto} onKeyDown={(e) => e.key === "Escape" && setAberto(false)}>
      <a className="topo-logo" href={inicio(v)} aria-label="FBK, página inicial"><Logo /></a>
      <nav id="menu" aria-label="Principal" onClick={(e) => (e.target as HTMLElement).tagName === "A" && setAberto(false)}>
        {itens.map(([n, h], i) => <a key={h} href={inicio(v) + h} style={{ "--i": i } as React.CSSProperties}>{n}</a>)}
        <Zap className="menu-zap">Solicitar orçamento</Zap>
      </nav>
      {comparandoVersoes && <Chave v={v} />}
      <Zap className="pequeno">Solicitar orçamento</Zap>
      <button type="button" className="menu" aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(!aberto)}>{aberto ? "Fechar" : "Menu"}</button>
    </header>
  );
}
