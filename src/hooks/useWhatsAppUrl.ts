"use client";

import { useSyncExternalStore } from "react";
import { buscaAtribuida } from "@/lib/atribuicao";
import {
  buildWhatsAppUrl,
  describeOrigin,
  WHATSAPP_MESSAGES,
  type WhatsAppPage,
} from "@/lib/whatsapp";

const subscribe = () => () => {};
/** Origem da URL atual ou, se ela não tiver, a guardada na primeira página da visita. */
const getSearch = () => buscaAtribuida(window.location.search);
const getServerSearch = () => "";

/**
 * Link do WhatsApp com a mensagem da página + origem da visita.
 * Lê `window.location` em vez de `useSearchParams` para a página continuar 100% pré-renderizada:
 * o HTML já sai com um link válido e a origem entra após a hidratação.
 */
export function useWhatsAppUrl(page: WhatsAppPage) {
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  return buildWhatsAppUrl(WHATSAPP_MESSAGES[page] + describeOrigin(search));
}

/** Mesma lógica, para mensagens montadas na hora (ex.: com o tamanho de sala escolhido). */
export function useWhatsAppUrlFor(message: string, suffix = "") {
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  return buildWhatsAppUrl(message + describeOrigin(search) + suffix);
}

/** Link da /assinatura-metaads: mensagem de assinatura do endereço comercial + origem. */
export function useWhatsAppUrlMeta() {
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  return buildWhatsAppUrl(WHATSAPP_MESSAGES.enderecoComercial + describeOrigin(search));
}
