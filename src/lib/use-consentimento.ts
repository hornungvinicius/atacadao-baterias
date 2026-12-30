"use client";

import { useSyncExternalStore } from "react";

import { assinar, lerConsentimento, type Escolha } from "./consentimento";

// Separado de consentimento.ts porque as páginas legais, que são do servidor, leem GTM_ID e DIAS de lá.
/** `undefined` no servidor e na hidratação, `null` sem escolha válida. */
export const useConsentimento = (): Escolha | null | undefined =>
  useSyncExternalStore<Escolha | null | undefined>(assinar, lerConsentimento, () => undefined);
