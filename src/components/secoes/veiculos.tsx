import Image from "next/image";
import foto from "@/assets/fotos/veiculos.jpg";
import { SetaCartao } from "@/components/acoes";
import { Texto } from "@/components/texto";
import { Titulo } from "@/components/titulo";
import { Vidro } from "@/components/vidro";
import { acoes, veiculos } from "@/content/site";

export function Veiculos() {
  return (
    <section id="baterias" aria-labelledby="t-veiculos">
      <div className="wrap secao">
        <div id="t-veiculos" className="max-w-[42rem]" data-surge>
          <Titulo linhas={veiculos.titulo} />
          <p className="t-corpo mt-5 max-w-[34rem] text-muted-foreground"><Texto>{veiculos.apoio}</Texto></p>
        </div>
        {/* A foto termina na cor chapada do painel: os cartões ficam no chão do estúdio, sem cobrir veículo nem bateria. */}
        <div className="dark relative isolate mt-10 overflow-hidden rounded-cartao bg-[#0c1436] text-foreground lg:mt-14 lg:rounded-[2rem]" data-surge>
          <Image
            src={foto}
            alt="Carro, caminhão e moto num estúdio azul-marinho, com baterias Moura, Heliar, Haizer e Freedom à frente"
            sizes="(min-width: 90rem) 1280px, (min-width: 40rem) 95vw, 135vw"
            quality={90}
            placeholder="blur"
            className="-z-10 aspect-[4/3] w-full object-cover sm:aspect-auto"
          />
          <ul className="grid gap-3 p-3 sm:grid-cols-2 sm:-mt-[5%] lg:gap-4 lg:p-6 xl:grid-cols-4">
            {veiculos.itens.map((v) => (
              <li key={v.id} className="group relative grid min-w-0">
                <Vidro className="rounded-cartao p-5 min-[90rem]:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="t-sub xl:max-[90rem]:text-xl">{v.titulo}</h3>
                    <SetaCartao mensagem={v.mensagem} rotulo={`${acoes.whatsapp}: ${v.titulo}`} origem={v.id} />
                  </div>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed opacity-90"><Texto>{v.texto}</Texto></p>
                </Vidro>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
