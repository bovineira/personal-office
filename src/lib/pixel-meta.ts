/**
 * Pixel do Meta (Facebook/Instagram), direto no código, sem GTM.
 *
 * - PageView em toda página (também na troca de página sem recarregar).
 * - ViewContent nas páginas de oferta, com o valor de referência.
 * - Contact e Subscribe em todo clique em link wa.me (menos na /imobiliaria), com eventID único
 *   (o do Subscribe termina em "-sub"): o mesmo ID poderá ir pela API de Conversões no futuro,
 *   e o Meta conta cada evento uma vez só.
 *
 * Só carrega o Pixel de verdade no domínio publicado. Em localhost e nas prévias da Vercel os
 * eventos vão para `window.__pixelTeste` e para o console, sem sair do navegador.
 * Quem recusou os cookies do Meta no aviso (`lib/consentimento`) fica sem Pixel.
 */

import { guardarEscolhaCookies, metaRecusado } from "@/lib/consentimento";

export const PIXEL_ID = "1219490657076545";

const DOMINIOS_PUBLICADOS = ["personaloffice.com.br", "www.personaloffice.com.br"];

/** Páginas de oferta: o valor é o preço de referência mostrado na página (R$/mês). */
const PAGINAS_DE_OFERTA: Record<string, { content_name: string; content_category: string; value: number }> = {
  "/assinatura-metaads": {
    content_name: "Endereço comercial e fiscal",
    content_category: "Assinatura",
    value: 200,
  },
  "/sala-reuniao": {
    content_name: "Sala comercial privativa",
    content_category: "Aluguel de sala",
    value: 985,
  },
};

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
};

type PixelWindow = Window & {
  fbq?: Fbq | ((...args: unknown[]) => void);
  _fbq?: Fbq;
  __pixelTeste?: unknown[][];
};

function fbq(...args: unknown[]) {
  const w = window as PixelWindow;
  w.fbq?.(...args);
}

/** Mesmo código-base oficial do Meta, escrito em TypeScript. */
function carregarPixelReal(w: PixelWindow) {
  const fila = function (...args: unknown[]) {
    if (fila.callMethod) fila.callMethod(...args);
    else fila.queue.push(args);
  } as Fbq;
  fila.push = fila;
  fila.loaded = true;
  fila.version = "2.0";
  fila.queue = [];
  w.fbq = fila;
  w._fbq = fila;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
}

/** Fora do domínio publicado: guarda os eventos para conferência, sem enviar nada ao Meta. */
function carregarPixelDeTeste(w: PixelWindow) {
  w.__pixelTeste = [];
  w.fbq = (...args: unknown[]) => {
    w.__pixelTeste?.push(args);
    console.info("[Pixel Meta · teste, nada enviado]", ...args);
  };
}

export function iniciarPixel() {
  const w = window as PixelWindow;
  if (w.fbq) return;
  if (metaRecusado()) {
    w.fbq = () => {};
    return;
  }
  if (DOMINIOS_PUBLICADOS.includes(window.location.hostname)) carregarPixelReal(w);
  else carregarPixelDeTeste(w);
  fbq("init", PIXEL_ID);
}

function novoEventId() {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
  }
}

/** PageView e, nas páginas de oferta, ViewContent. */
export function registrarPagina(pathname: string) {
  fbq("track", "PageView");
  const oferta = PAGINAS_DE_OFERTA[pathname.replace(/\/+$/, "") || "/"];
  if (oferta) {
    fbq("track", "ViewContent", { ...oferta, currency: "BRL" }, { eventID: novoEventId() });
  }
}

/** Primeira linha do texto do botão ("Assinar meu endereço"), ou o nome acessível / id. */
function rotuloDoBotao(link: HTMLAnchorElement) {
  const texto = (link.innerText || link.textContent || "").split("\n").map((linha) => linha.trim());
  const rotulo = link.dataset.cta || texto.find(Boolean) || link.getAttribute("aria-label") || link.id;
  return (rotulo || "WhatsApp").slice(0, 80);
}

/**
 * Valor do Subscribe por página (R$/mês). Só a página de assinatura tem preço fechado; nas outras
 * o Subscribe vai sem valor.
 */
const VALOR_DO_SUBSCRIBE: Record<string, number> = {
  "/assinatura-metaads": 200,
};

/** Páginas onde o clique no WhatsApp não conta como Contact nem Subscribe (lead de corretor). */
const SEM_EVENTO_DE_CLIQUE = ["/imobiliaria"];

function aoClicar(evento: MouseEvent) {
  if (evento.type === "auxclick" && evento.button !== 1) return;
  const alvo = evento.target;
  if (!(alvo instanceof Element)) return;
  const link = alvo.closest<HTMLAnchorElement>('a[href*="wa.me/"]');
  if (!link) return;
  const pagina = window.location.pathname.replace(/\/+$/, "") || "/";
  if (SEM_EVENTO_DE_CLIQUE.includes(pagina)) return;

  const parametros = {
    content_name: window.location.pathname,
    content_category: rotuloDoBotao(link),
    cta_id: link.id || "sem-id",
  };
  const eventId = novoEventId();
  fbq("track", "Contact", parametros, { eventID: eventId });

  // Subscribe no mesmo clique: o Meta aceita campanha de Vendas otimizando por Subscribe (pela API
  // não aceita por Contact). eventID = o do Contact + "-sub", para a futura API de Conversões.
  const valor = VALOR_DO_SUBSCRIBE[pagina];
  fbq(
    "track",
    "Subscribe",
    valor ? { ...parametros, value: valor, currency: "BRL" } : parametros,
    { eventID: `${eventId}-sub` },
  );
}

/** "Recusar os do Meta": guarda a escolha e manda o Pixel parar de enviar nesta página. */
export function recusarPixel() {
  guardarEscolhaCookies("recusou-meta");
  fbq("consent", "revoke");
  const w = window as PixelWindow;
  w.fbq = () => {};
}

/** Contact e Subscribe em todo clique (normal ou com o botão do meio) em link wa.me do site. */
export function ouvirCliquesNoWhatsApp() {
  document.addEventListener("click", aoClicar, { capture: true });
  document.addEventListener("auxclick", aoClicar, { capture: true });
}
