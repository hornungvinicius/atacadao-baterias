import { GTM_ID, lerConsentimento } from "./consentimento";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/**
 * Conta um contato no Google Tag Manager, só se a pessoa permitiu.
 * `detalhe` diz de onde veio o clique ("hero", "barra-celular"). Nunca passe o que foi digitado no formulário:
 * por segurança, tudo que não for um rótulo em minúsculas e hífen é descartado.
 */
export function registrar(evento: "whatsapp" | "ligar" | "rota" | "formulario", detalhe?: string) {
  const escolha = lerConsentimento();
  if (!GTM_ID || !(escolha?.medicao || escolha?.anuncios)) return;
  const origem = detalhe && /^[a-z-]{1,30}$/.test(detalhe) ? detalhe : undefined;
  (window.dataLayer ??= []).push({ event: evento, origem });
}
