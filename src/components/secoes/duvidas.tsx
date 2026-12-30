import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from "@/components/liquid-glass/glass-accordion";
import { BotaoLigar, BotaoWhatsapp } from "@/components/acoes";
import { Texto } from "@/components/texto";
import { Titulo } from "@/components/titulo";
import { duvidas } from "@/content/site";

export function Duvidas() {
  return (
    <section id="duvidas" aria-labelledby="t-duvidas" className="painel bg-ambar text-marinho">
      <div className="wrap secao grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col gap-8 lg:col-span-6" data-surge>
          <div id="t-duvidas">
            <Titulo linhas={duvidas.titulo} />
          <p className="t-corpo mt-5 max-w-[24rem] text-marinho/90"><Texto>{duvidas.apoio}</Texto></p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <BotaoWhatsapp mensagem="Oi! Tenho uma dúvida sobre bateria: " origem="duvidas" className="bg-marinho! text-white!" />
            <BotaoLigar origem="duvidas" />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7" data-surge>
          <GlassAccordion variant="tiles" optics={{ borderAlpha: 0 }} keepMounted defaultValue={["taxa"]} className="w-full">
            {duvidas.itens.map((d) => (
              <GlassAccordionItem key={d.id} value={d.id} className="border-transparent!">
                <GlassAccordionTrigger className="text-left py-4! text-[1.0625rem]"><span><Texto>{d.pergunta}</Texto></span></GlassAccordionTrigger>
                <GlassAccordionContent className="pb-5! text-base leading-relaxed text-marinho!"><Texto>{d.resposta}</Texto></GlassAccordionContent>
              </GlassAccordionItem>
            ))}
          </GlassAccordion>
        </div>
      </div>
    </section>
  );
}
