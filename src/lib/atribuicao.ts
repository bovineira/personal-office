/**
 * Origem da visita guardada no navegador. Quem chega por um anúncio (Meta ou Google) e navega para
 * outra página do site antes de clicar no WhatsApp continua com a origem certa na mensagem.
 *
 * Regra: a URL atual manda. Se ela traz algum parâmetro de origem, ele é guardado (substitui o
 * anterior, porque o clique mais recente no anúncio é o que conta). Sem parâmetro na URL, vale o
 * guardado por até 7 dias (a mesma janela de clique padrão do Meta).
 */

const CHAVE = "po_atribuicao";
const VALIDADE_MS = 7 * 24 * 60 * 60 * 1000;

/** Parâmetros que identificam a origem. Os outros da URL são ignorados. */
const PARAMETROS = [
  "origem",
  "ref",
  "fbclid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "gbraid",
  "wbraid",
  "gad_source",
  "gad_campaignid",
];

/** Só os parâmetros de origem da busca, como query string ("" quando não há nenhum). */
export function extrairAtribuicao(search: string) {
  const atual = new URLSearchParams(search);
  const guardar = new URLSearchParams();
  for (const chave of PARAMETROS) {
    const valor = atual.get(chave);
    if (valor) guardar.set(chave, valor.slice(0, 200));
  }
  const texto = guardar.toString();
  return texto ? `?${texto}` : "";
}

type Guardado = { busca: string; em: number };

function lerGuardado(): string {
  try {
    const bruto = window.localStorage.getItem(CHAVE);
    if (!bruto) return "";
    const guardado = JSON.parse(bruto) as Guardado;
    if (typeof guardado.busca !== "string" || typeof guardado.em !== "number") return "";
    if (Date.now() - guardado.em > VALIDADE_MS) return "";
    return guardado.busca;
  } catch {
    return "";
  }
}

/** Guarda a origem da URL atual, se houver. Roda uma vez por carregamento de página. */
export function guardarAtribuicao(search: string) {
  const busca = extrairAtribuicao(search);
  if (!busca) return;
  try {
    const guardado: Guardado = { busca, em: Date.now() };
    window.localStorage.setItem(CHAVE, JSON.stringify(guardado));
  } catch {
    // Navegador sem localStorage (ex.: modo privado antigo): segue só com a URL.
  }
}

/** Origem que vale para a mensagem do WhatsApp: a da URL atual ou, sem ela, a guardada. */
export function buscaAtribuida(search: string) {
  return extrairAtribuicao(search) || lerGuardado();
}
