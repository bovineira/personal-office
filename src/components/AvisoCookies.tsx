"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { guardarEscolhaCookies, lerEscolhaCookies } from "@/lib/consentimento";
import { recusarPixel } from "@/lib/pixel-meta";

/**
 * Aviso de cookies (modelo informativo, ver `lib/consentimento`).
 * Para não cobrir o botão da primeira tela, só aparece depois que a pessoa rola um pouco a página
 * (ou de cara na própria política). Quando uma barra fixa de CTA está na tela, sobe para cima dela
 * (CSS em `globals.css`, seção "Aviso de cookies").
 */
export function AvisoCookies() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (lerEscolhaCookies()) return;

    let quadro = 0;
    const conferir = () => {
      if (pathname === "/privacidade" || window.scrollY > window.innerHeight * 0.35) {
        setAberto(true);
        window.removeEventListener("scroll", conferir);
      }
    };
    quadro = window.requestAnimationFrame(conferir);
    window.addEventListener("scroll", conferir, { passive: true });
    return () => {
      window.cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", conferir);
    };
  }, [pathname]);

  if (!aberto) return null;

  const entendi = () => {
    guardarEscolhaCookies("entendi");
    setAberto(false);
  };
  const recusar = () => {
    recusarPixel();
    setAberto(false);
  };

  return (
    <section
      aria-label="Aviso de cookies"
      className="aviso-cookies fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 rounded-2xl border border-[#0D3B45]/15 bg-white p-4 text-[#0D3B45] shadow-[0_18px_50px_-12px_rgba(6,32,38,0.45)] sm:inset-x-auto sm:left-5 sm:max-w-sm lg:bottom-6 lg:left-6"
    >
      <p className="text-sm leading-relaxed">
        Este site usa cookies do Google e do Meta para medir e mostrar nossos anúncios. Saiba mais
        na{" "}
        <Link
          href="/privacidade"
          className="font-semibold text-[#00829A] underline decoration-[#00829A]/40 underline-offset-2 hover:decoration-[#00829A]"
        >
          política de privacidade
        </Link>
        .
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={entendi}
          className="min-h-11 shrink-0 rounded-xl bg-[#0D3B45] px-6 text-sm font-semibold text-white transition hover:bg-[#062026] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00829A]"
        >
          Entendi
        </button>
        <button
          type="button"
          onClick={recusar}
          className="min-h-11 flex-1 whitespace-nowrap rounded-xl border border-[#0D3B45]/25 px-3 text-sm font-semibold text-[#0D3B45] transition hover:border-[#0D3B45]/50 hover:bg-[#EEF4F5] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00829A]"
        >
          Recusar os do Meta
        </button>
      </div>
    </section>
  );
}
