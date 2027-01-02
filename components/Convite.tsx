"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { linkWhatsApp } from "@/site.config";
import { Barra } from "./Barra";
import { puxarParaFechar } from "./puxar";
import { IconeZap, Zap } from "./Zap";

/** Segundos no site até a janela de convite aparecer (uma vez por visita). */
const TEMPO_JANELA = 45;

const ler = (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } };
const gravar = (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch {} };

/** Botão flutuante com balão de mensagem e janela de convite para o WhatsApp. */
export function Convite({ interna = false }: { interna?: boolean }) {
  const janela = useRef<HTMLDialogElement>(null);
  const [balao, setBalao] = useState<"" | "digitando" | "mensagem">("");

  useEffect(() => {
    const esperas: number[] = [];
    const depois = (s: number, f: () => void) => esperas.push(window.setTimeout(f, s * 1000));

    // Quem já clicou no WhatsApp não precisa ser chamado de novo.
    const clicou = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href*="wa.me"]')) { gravar("fbk-zap", "1"); setBalao(""); janela.current?.close(); }
    };
    document.addEventListener("click", clicou);

    const chamar = () => {
      depois(4, () => {
        if (ler("fbk-zap") || ler("fbk-balao")) return;
        setBalao("digitando");
        depois(1.6, () => setBalao((b) => b && "mensagem"));
        depois(10, () => setBalao(""));
      });
    };
    addEventListener("scroll", chamar, { once: true, passive: true });

    if (!ler("fbk-inicio")) gravar("fbk-inicio", String(Date.now()));
    const inicio = Number(ler("fbk-inicio")) || Date.now();
    const relogio = window.setInterval(() => {
      if (ler("fbk-zap") || ler("fbk-janela")) return clearInterval(relogio);
      if (Date.now() - inicio < TEMPO_JANELA * 1000 || document.hidden || document.querySelector("dialog[open],.topo[data-aberto=true]")) return;
      clearInterval(relogio);
      gravar("fbk-janela", "1");
      setBalao("");
      janela.current?.showModal();
      janela.current?.focus({ preventScroll: true });
    }, 1000);

    return () => { esperas.forEach(clearTimeout); clearInterval(relogio); document.removeEventListener("click", clicou); removeEventListener("scroll", chamar); };
  }, []);

  const fechar = () => janela.current?.close();
  const puxar = useMemo(() => puxarParaFechar(() => janela.current?.close()), []);
  return (
    <>
      <Barra interna={interna} />
      <div className="flutuante">
        {balao && (
          <div className="balao" data-fase={balao}>
            {balao === "digitando" ? <span className="pontos" aria-hidden="true"><i /><i /><i /></span> : (
              <>
                <a href={linkWhatsApp()} target="_blank" rel="noopener"><strong>Olá! Aqui é da FBK.</strong> Quer conversar sobre o seu projeto?</a>
                <button type="button" aria-label="Fechar mensagem" onClick={() => { gravar("fbk-balao", "1"); setBalao(""); }}>×</button>
              </>
            )}
          </div>
        )}
        <a className="flutuante-botao" href={linkWhatsApp()} target="_blank" rel="noopener" aria-label="Conversar com a FBK no WhatsApp"><IconeZap /></a>
      </div>
      <dialog ref={janela} {...puxar} className="janela" tabIndex={-1} aria-labelledby="janela-titulo" onClick={(e) => e.target === e.currentTarget && fechar()}>
        <div>
          <button type="button" className="janela-x" aria-label="Fechar" onClick={fechar}>×</button>
          <h2 id="janela-titulo">Gostaríamos de conhecer o seu projeto</h2>
          <p>Conte o que você tem em mente. A FBK atende você pelo WhatsApp, com a atenção que o seu ambiente merece.</p>
          <Zap className="verde pulsa">Falar no WhatsApp</Zap>
          <button type="button" className="janela-nao" onClick={fechar}>Agora não, obrigado</button>
        </div>
      </dialog>
    </>
  );
}
