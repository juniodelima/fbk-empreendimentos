"use client";
import { linkWhatsApp } from "@/site.config";

const ambientes = ["Cozinha", "Sala ou bar", "Closet ou quarto", "Casa completa", "Empresa"];
const fases = ["Ainda planejando", "Em obra ou reforma", "Imóvel pronto"];

export function Formulario() {
  return (
    <form className="formulario" onSubmit={(e) => {
      e.preventDefault();
      const d = new FormData(e.currentTarget);
      const v = (k: string) => String(d.get(k) ?? "").trim() || "Não informado";
      window.open(linkWhatsApp(`Olá! Me chamo *${v("nome")}* e vim pelo site da FBK.\n\n*Ambiente:* ${v("ambiente")}\n*Bairro:* ${v("bairro")}\n*Fase:* ${v("fase")}\n*Ideia:* ${v("ideia")}`), "_blank", "noopener");
    }}>
      <label>Seu nome<input id="f-nome" name="nome" required autoComplete="given-name" /></label>
      <label>Bairro ou região<input id="f-bairro" name="bairro" autoComplete="address-level3" /></label>
      <label>Ambiente<select id="f-ambiente" name="ambiente">{ambientes.map((a) => <option key={a}>{a}</option>)}</select></label>
      <label>Momento da obra<select id="f-fase" name="fase">{fases.map((a) => <option key={a}>{a}</option>)}</select></label>
      <label className="larga">O que você imagina?<textarea id="f-ideia" name="ideia" rows={3} /></label>
      <button className="botao larga" type="submit">Continuar no WhatsApp</button>
      <small className="larga">Abre o WhatsApp com a mensagem pronta. O site não guarda seus dados.</small>
    </form>
  );
}
