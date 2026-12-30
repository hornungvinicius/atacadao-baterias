import { loja } from "@/content/site";

export const linkWhatsapp = (mensagem: string) =>
  `https://wa.me/${loja.whatsapp.numero}?text=${encodeURIComponent(mensagem)}`;

/** Troca os {campos} do modelo e remove a linha inteira do campo vazio. */
export function montaMensagem(modelo: string, campos: Record<string, string>) {
  return modelo
    .split("\n")
    .filter((linha) => !/\{(\w+)\}/.test(linha) || [...linha.matchAll(/\{(\w+)\}/g)].some(([, c]) => campos[c]?.trim()))
    .map((linha) => linha.replace(/\{(\w+)\}/g, (_, c) => campos[c]?.trim() ?? ""))
    .join("\n");
}
