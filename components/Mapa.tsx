"use client";
import { useState } from "react";
import { site } from "@/site.config";

/** Mapa do escritório. Só responde ao dedo ou ao mouse depois do toque, para não prender a rolagem da página. */
export function Mapa() {
  const [ativo, setAtivo] = useState(false);
  return (
    <div className="mapa" data-ativo={ativo}>
      <iframe title="Mapa do escritório da FBK no Edifício Pinheiro" loading="lazy" referrerPolicy="no-referrer-when-downgrade" tabIndex={ativo ? 0 : -1}
        src={`https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&hl=pt-BR&output=embed`} />
      {!ativo && <button type="button" onClick={() => setAtivo(true)}><span>Mexer no mapa</span></button>}
    </div>
  );
}
