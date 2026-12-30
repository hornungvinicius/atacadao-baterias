/** Escolha da pessoa. Os necessários não entram aqui porque não dependem de permissão. */
export type Escolha = { medicao: boolean; anuncios: boolean };

/** Vazio quando a variável não existe ou não tem cara de ID do GTM. Sem ID não há cookie opcional nem aviso. */
export const GTM_ID = /^GTM-[A-Z0-9]+$/.exec(process.env.NEXT_PUBLIC_GTM_ID ?? "")?.[0] ?? "";

export const CHAVE = "atacadao:consentimento";
export const DIAS = 180;
/** Aumente quando mudar o que cada categoria faz: o aviso volta para todo mundo. */
const VERSAO = 1;
const MUDOU = "atacadao:consentimento";
const ABRIR = "atacadao:preferencias";

/** Lê o que estava guardado. Qualquer coisa estranha, vencida ou de outra versão vale como "ainda não escolheu". */
export function interpretar(bruto: string | null, agora = Date.now()): Escolha | null {
  try {
    const { versao, data, medicao, anuncios } = JSON.parse(bruto ?? "null");
    const idade = agora - data;
    if (versao !== VERSAO || typeof data !== "number" || !(idade >= 0 && idade < DIAS * 864e5)) return null;
    if (typeof medicao !== "boolean" || typeof anuncios !== "boolean") return null;
    return { medicao, anuncios };
  } catch {
    return null;
  }
}

// Usado só quando o navegador bloqueia o localStorage: a escolha vale até fechar a página.
let memoria: string | null = null;
let ultima: { bruto: string | null; escolha: Escolha | null } | undefined;

export function lerConsentimento(): Escolha | null {
  let bruto = memoria;
  try {
    bruto ??= localStorage.getItem(CHAVE);
  } catch {}
  // useSyncExternalStore exige o mesmo objeto enquanto nada muda.
  if (!ultima || ultima.bruto !== bruto) ultima = { bruto, escolha: interpretar(bruto) };
  return ultima.escolha;
}

export function salvarConsentimento({ medicao, anuncios }: Escolha) {
  const bruto = JSON.stringify({ versao: VERSAO, data: Date.now(), medicao, anuncios });
  try {
    localStorage.setItem(CHAVE, bruto);
    memoria = null;
  } catch {
    memoria = bruto;
  }
  window.dispatchEvent(new Event(MUDOU));
}

export function assinar(avisar: () => void) {
  // "storage" traz a escolha feita em outra aba.
  window.addEventListener(MUDOU, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(MUDOU, avisar);
    window.removeEventListener("storage", avisar);
  };
}

export const abrirPreferencias = () => window.dispatchEvent(new Event(ABRIR));

export function aoAbrirPreferencias(abrir: () => void) {
  window.addEventListener(ABRIR, abrir);
  return () => window.removeEventListener(ABRIR, abrir);
}
