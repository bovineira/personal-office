"use client";

import { useEffect, useState } from "react";
import { BotaoAssinar } from "@/components/assinatura-meta/BotaoAssinar";

/**
 * Barra fixa do celular com o mesmo CTA. Aparece só quando nenhum dos dois botões da página
 * (primeira tela e cartão do plano) está na tela, para nunca mostrar dois botões juntos.
 */
export function BarraAssinar() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const alvos = ["cta-principal", "cta-plano"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const naTela = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) naTela.add(entry.target);
        else naTela.delete(entry.target);
      }
      setVisivel(naTela.size === 0);
    });
    alvos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visivel}
      data-barra-fixa
      data-visivel={visivel}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#062026]/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${
        visivel ? "translate-y-0" : "translate-y-[130%]"
      }`}
    >
      <BotaoAssinar id="cta-barra" detalhe="R$ 200/mês · sem fidelidade" />
    </div>
  );
}
