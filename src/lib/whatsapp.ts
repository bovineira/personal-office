export const WHATSAPP_PHONE = "5511987150043";

/** Mensagem pré-preenchida de cada página (a origem, quando conhecida, entra no fim). */
export const WHATSAPP_MESSAGES = {
  assinatura: "Olá! Quero conhecer os planos da Personal Office.",
  aluguel: "Olá! Quero agendar uma visita para conhecer as salas da Personal Office.",
  enderecoComercial: "Olá! Quero assinar o endereço comercial da Personal Office.",
} as const;

export type WhatsAppPage = keyof typeof WHATSAPP_MESSAGES;

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = buildWhatsAppUrl(WHATSAPP_MESSAGES.assinatura);

const PARAM_MAX_LENGTH = 30;

/** Só letras, números, espaço, ponto e hífen, para nada estranho cair na mensagem do WhatsApp. */
function cleanParam(value: string | null) {
  return (value ?? "")
    .replace(/[-_+]+/g, " ")
    .replace(/[^\p{L}\p{N} .]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, PARAM_MAX_LENGTH)
    .trim();
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Parâmetros que o Google Ads acrescenta sozinho na URL de destino. */
const GOOGLE_ADS_PARAMS = ["gclid", "gbraid", "wbraid", "gad_source", "gad_campaignid"];

/** Fontes que o anúncio do Meta (Facebook/Instagram) costuma deixar na URL. */
const META_UTM_SOURCES = ["facebook", "fb", "instagram", "ig", "meta"];

/**
 * Origem da visita a partir da busca da URL (ou da origem guardada, ver `lib/atribuicao`).
 * Prioridade: `?origem=`; depois clique do Google Ads; depois clique do Meta Ads (`fbclid` ou
 * utm_source do Facebook/Instagram). `utm_campaign` entra como "camp:" para a Jennifer saber de
 * qual campanha veio, e `?ref=` como quem indicou. Sem nenhum sinal, devolve "" (não inventa origem).
 */
export function describeOrigin(search: string) {
  const params = new URLSearchParams(search);
  const origem = cleanParam(params.get("origem"));
  const ref = cleanParam(params.get("ref"));
  const campanha = cleanParam(params.get("utm_campaign"));
  const utmSource = (params.get("utm_source") ?? "").toLowerCase();
  const fromGoogle = GOOGLE_ADS_PARAMS.some((key) => params.get(key));
  const fromMeta = Boolean(params.get("fbclid")) || META_UTM_SOURCES.includes(utmSource);
  const source = capitalize(origem) || (fromGoogle ? "Google" : fromMeta ? "Meta Ads" : "");

  const parts = [source && `via ${source}`, campanha && `camp: ${campanha}`, ref && `ref: ${ref}`].filter(
    Boolean,
  );
  return parts.length > 0 ? ` (${parts.join(", ")})` : "";
}
