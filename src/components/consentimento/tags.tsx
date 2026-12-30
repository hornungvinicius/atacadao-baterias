"use client";

import { useEffect } from "react";

import { GTM_ID, type Escolha } from "@/lib/consentimento";
import { useConsentimento } from "@/lib/use-consentimento";

// Consent Mode só entende o objeto `arguments`, não um array.
function gtag(...args: unknown[]): void;
function gtag() {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

const permissoes = ({ medicao, anuncios }: Escolha) => {
  const anuncio = anuncios ? "granted" : "denied";
  return {
    analytics_storage: medicao ? "granted" : "denied",
    ad_storage: anuncio,
    ad_user_data: anuncio,
    ad_personalization: anuncio,
  };
};

/** Apaga os cookies que o Google cria no domínio do site, em todos os níveis em que ele pode ter gravado. */
function apagarCookies(padrao: RegExp) {
  const partes = location.hostname.split(".");
  for (const nome of document.cookie.split("; ").map((c) => c.split("=")[0])) {
    if (!padrao.test(nome)) continue;
    document.cookie = `${nome}=; Max-Age=0; Path=/`;
    partes.forEach((_, i) => (document.cookie = `${nome}=; Max-Age=0; Path=/; Domain=${partes.slice(i).join(".")}`));
  }
}

let carregado: Escolha | null = null;

/** Carrega o Google Tag Manager depois do "sim", nunca antes. Sem NEXT_PUBLIC_GTM_ID não faz nada. */
export function Tags() {
  const consentimento = useConsentimento();

  useEffect(() => {
    if (!GTM_ID || consentimento === undefined) return;
    const escolha = consentimento ?? { medicao: false, anuncios: false };
    const retirou = carregado && ((carregado.medicao && !escolha.medicao) || (carregado.anuncios && !escolha.anuncios));

    if (carregado) gtag("consent", "update", permissoes(escolha));
    if (!escolha.medicao) apagarCookies(/^_(ga|gid|gat|dc_gtm)/);
    if (!escolha.anuncios) apagarCookies(/^_(gcl|gac)/);

    if (carregado) {
      carregado = escolha;
      // Um script já carregado não sai da memória: só recarregando a página ele para de verdade.
      if (retirou) location.reload();
      return;
    }
    if (!escolha.medicao && !escolha.anuncios) return;

    carregado = escolha;
    gtag("consent", "default", permissoes({ medicao: false, anuncios: false }));
    gtag("set", "ads_data_redaction", true);
    gtag("consent", "update", permissoes(escolha));
    window.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.append(script);
  }, [consentimento]);

  return null;
}
