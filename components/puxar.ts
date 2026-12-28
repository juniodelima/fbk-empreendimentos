import type { TouchEvent } from "react";

/** Janela que acompanha o dedo e fecha quando é puxada para baixo. */
export function puxarParaFechar(fechar: () => void) {
  let x = 0, y = 0, d = 0;
  const soltar = (e: TouchEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.transition = "transform .25s";
    el.style.transform = "";
    if (d > 90) fechar();
    d = 0;
  };
  return {
    onTouchStart: (e: TouchEvent<HTMLElement>) => { x = e.touches[0].clientX; y = e.touches[0].clientY; d = 0; },
    onTouchMove: (e: TouchEvent<HTMLElement>) => {
      const dy = e.touches[0].clientY - y;
      d = e.touches.length === 1 && dy > Math.abs(e.touches[0].clientX - x) * 1.4 ? dy : 0;
      e.currentTarget.style.transition = "none";
      e.currentTarget.style.transform = d ? `translateY(${d}px)` : "";
    },
    onTouchEnd: soltar,
    onTouchCancel: soltar,
  };
}
