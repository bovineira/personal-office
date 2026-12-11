/**
 * Escolha da pessoa no aviso de cookies, guardada no navegador.
 *
 * Modelo escolhido pelo Carlos (11/12/2026): o aviso informa. O Pixel do Meta e o GTM já ligam
 * na primeira visita; quem clica em "Recusar os do Meta" fica sem o Pixel daí em diante.
 * O GTM (Google) não muda com a escolha.
 */

const CHAVE = "po_cookies";

export type EscolhaCookies = "entendi" | "recusou-meta";

export function lerEscolhaCookies(): EscolhaCookies | null {
  try {
    const valor = window.localStorage.getItem(CHAVE);
    return valor === "entendi" || valor === "recusou-meta" ? valor : null;
  } catch {
    return null;
  }
}

export function guardarEscolhaCookies(escolha: EscolhaCookies) {
  try {
    window.localStorage.setItem(CHAVE, escolha);
  } catch {
    // Sem localStorage, a escolha vale só nesta página.
  }
}

export function metaRecusado() {
  return lerEscolhaCookies() === "recusou-meta";
}
