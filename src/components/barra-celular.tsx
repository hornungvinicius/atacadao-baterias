"use client";

import { WhatsappLogo } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { GlassButton } from "@/components/liquid-glass";
import { acoes, hero } from "@/content/site";
import { cn } from "@/lib/utils";
import { registrar } from "@/lib/medicao";
import { linkWhatsapp } from "@/lib/whatsapp";

/** Usada só na página inicial. WhatsApp sempre ao alcance do polegar (o telefone já está no topo). Some quando a própria tela já mostra os botões (hero e contato). */
export function BarraCelular() {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const alvos = [...document.querySelectorAll("[data-cta-hero], #contato")];
    const naTela = new Set<Element>();
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) if (e.isIntersecting) naTela.add(e.target); else naTela.delete(e.target);
      setVisivel(naTela.size === 0);
    });
    alvos.forEach((a) => io.observe(a));
    return () => io.disconnect();
  }, []);
  return (
    <div
      inert={!visivel}
      data-glass-skip=""
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 flex px-[calc(0.5rem+clamp(1.25rem,4.6vw,5rem))] pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-[opacity,translate] duration-300 ease-out lg:hidden",
        visivel ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      )}
    >
      <GlassButton asChild material="tinted" size="lg" className="grow bg-ambar text-marinho" icon={<WhatsappLogo weight="fill" />} iconPosition="start">
        <a href={linkWhatsapp(hero.mensagem)} target="_blank" rel="noopener noreferrer" onClick={() => registrar("whatsapp", "barra-celular")}>
          {acoes.whatsapp}
        </a>
      </GlassButton>
    </div>
  );
}
