"use client";

import { ArrowUpRight, MapPin, Phone, WhatsappLogo } from "@phosphor-icons/react";
import { GlassButton } from "@/components/liquid-glass";
import { acoes, loja } from "@/content/site";
import { registrar } from "@/lib/medicao";
import { linkWhatsapp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const FORA = { target: "_blank", rel: "noopener noreferrer" } as const;

type Base = { size?: "md" | "lg" | "xl"; className?: string };

export function BotaoWhatsapp({ mensagem, size = "lg", className, origem }: Base & { mensagem: string; origem: string }) {
  return (
    <GlassButton asChild material="tinted" size={size} className={cn("bg-ambar text-marinho", className)} icon={<WhatsappLogo weight="fill" />} iconPosition="start">
      <a href={linkWhatsapp(mensagem)} {...FORA} onClick={() => registrar("whatsapp", origem)}>
        {acoes.whatsapp}
      </a>
    </GlassButton>
  );
}

export function BotaoLigar({ size = "lg", className, origem, numero = false }: Base & { origem: string; numero?: boolean }) {
  return (
    <GlassButton asChild size={size} className={className} icon={<Phone weight="fill" />} iconPosition="start">
      <a href={loja.telefone.href} onClick={() => registrar("ligar", origem)} aria-label={numero ? `${acoes.ligar}: ${loja.telefone.exibicao}` : undefined}>
        {numero ? loja.telefone.exibicao : acoes.ligar}
      </a>
    </GlassButton>
  );
}

export function BotaoRota({ size = "lg", className, origem }: Base & { origem: string }) {
  return (
    <GlassButton asChild material="tinted" size={size} className={cn("bg-ambar text-marinho", className)} icon={<MapPin weight="fill" />} iconPosition="start">
      <a href={loja.mapa.url} {...FORA} onClick={() => registrar("rota", origem)}>
        {acoes.rota}
      </a>
    </GlassButton>
  );
}

/** Seta redonda âmbar dos cartões; a área de toque é o cartão inteiro. */
export function SetaCartao({ mensagem, rotulo, origem }: { mensagem: string; rotulo: string; origem: string }) {
  return (
    <a
      href={linkWhatsapp(mensagem)}
      {...FORA}
      onClick={() => registrar("whatsapp", origem)}
      aria-label={rotulo}
      className="grid size-12 shrink-0 place-items-center rounded-full border border-white/35 bg-white/10 text-white transition-[background-color,border-color,color,transform] duration-300 ease-out after:absolute after:inset-0 after:rounded-[1.75rem] group-hover:border-ambar group-hover:bg-ambar group-hover:text-marinho active:scale-[0.96]"
    >
      <ArrowUpRight weight="bold" className="size-5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}
