/**
 * Roda no navegador em toda página, antes do React (convenção do Next.js).
 * Guarda a origem da visita e liga o Pixel do Meta. Nada aqui mexe no GTM nem no Google Ads.
 */
import { guardarAtribuicao } from "@/lib/atribuicao";
import { iniciarPixel, ouvirCliquesNoWhatsApp, registrarPagina } from "@/lib/pixel-meta";

try {
  guardarAtribuicao(window.location.search);
} catch {
  // Falha aqui não pode impedir a página de funcionar.
}

try {
  iniciarPixel();
  registrarPagina(window.location.pathname);
  ouvirCliquesNoWhatsApp();
} catch {
  // Idem: sem Pixel, o site segue normal.
}

/** Troca de página sem recarregar (link interno do Next.js): novo PageView e, se for o caso, ViewContent. */
export function onRouterTransitionStart(url: string) {
  try {
    const destino = new URL(url, window.location.href);
    guardarAtribuicao(destino.search);
    if (destino.pathname !== window.location.pathname) registrarPagina(destino.pathname);
  } catch {
    // Idem.
  }
}
