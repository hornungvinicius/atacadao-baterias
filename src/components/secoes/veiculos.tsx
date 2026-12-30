import { Car, CarBattery, Motorcycle, Truck } from "@phosphor-icons/react/dist/ssr";
import { SetaCartao } from "@/components/acoes";
import { GlassCard } from "@/components/liquid-glass";
import { Texto } from "@/components/texto";
import { Titulo } from "@/components/titulo";
import { Vidro } from "@/components/vidro";
import { acoes, veiculos } from "@/content/site";

const ICONES = { carros: Car, caminhoes: Truck, motos: Motorcycle, estacionarias: CarBattery };

/** O vidro só aparece se tiver o que refratar: um raio chapado, no azul da marca, cruza o painel por trás dos cartões. */
function Raio() {
  return (
    <svg aria-hidden viewBox="0 0 1400 800" preserveAspectRatio="none" className="absolute inset-0 -z-10 size-full">
      <polygon fill="#2a39bd" points="-10,650 800,335 715,500 1410,190 1410,515 600,850 690,700 -10,970" />
    </svg>
  );
}

export function Veiculos() {
  return (
    <section id="baterias" aria-labelledby="t-veiculos" className="painel dark bg-marinho text-foreground">
      <Raio />
      <div className="wrap secao">
        <div id="t-veiculos" className="mx-auto max-w-[48rem] text-center" data-surge>
          <Titulo linhas={veiculos.titulo} />
          <p className="t-corpo mx-auto mt-5 max-w-[34rem] text-balance opacity-90"><Texto>{veiculos.apoio}</Texto></p>
        </div>
        {/* Celular: linhas compactas, bloco do ícone à esquerda. Tablet: 2 x 2. Desktop: os quatro lado a lado. */}
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:mt-14 lg:gap-5" data-surge-grupo>
          {veiculos.itens.map((v) => {
            const Icone = ICONES[v.id];
            const seta = <SetaCartao mensagem={v.mensagem} rotulo={`${acoes.whatsapp}: ${v.titulo}`} origem={v.id} />;
            return (
              <li key={v.id} className="group relative grid min-w-0">
                <Vidro tint={0.42} blur={6} className="rounded-[1.75rem] p-4 sm:p-5 min-[90rem]:p-6">
                  <div className="flex h-full items-center gap-4 sm:flex-col sm:items-stretch sm:gap-10 lg:gap-16">
                    <div className="flex items-start justify-between">
                      <GlassCard material="tinted" className="grid size-16 shrink-0 place-items-center rounded-[1.125rem] bg-ambar text-marinho sm:size-18 lg:size-20">
                        <Icone aria-hidden weight="fill" className="size-9 sm:size-10 lg:size-11" />
                      </GlassCard>
                      <span className="hidden sm:block">{seta}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="t-sub">{v.titulo}</h3>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed sm:mt-2"><Texto>{v.texto}</Texto></p>
                    </div>
                    <span className="sm:hidden">{seta}</span>
                  </div>
                </Vidro>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
