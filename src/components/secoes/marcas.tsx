import Image from "next/image";
import excell from "@/assets/fotos/m-excell.jpg";
import haizer from "@/assets/fotos/m-haizer.jpg";
import heliar from "@/assets/fotos/m-heliar.jpg";
import moura from "@/assets/fotos/m-moura.jpg";
import zetta from "@/assets/fotos/m-zetta.jpg";
import { Texto } from "@/components/texto";
import { Titulo } from "@/components/titulo";
import { marcas } from "@/content/site";

const FOTOS = { moura, heliar, zetta, excell, haizer };

export function Marcas() {
  return (
    <section aria-labelledby="t-marcas" className="painel bg-branco">
      <div className="wrap secao">
        <div id="t-marcas" className="mx-auto max-w-[48rem] text-center" data-surge>
          <Titulo linhas={marcas.titulo} />
          <p className="t-corpo mx-auto mt-5 max-w-[38rem] text-balance text-muted-foreground"><Texto>{marcas.apoio}</Texto></p>
        </div>
        {/* Celular: foto à esquerda e texto à direita. Tablet: 3 + 2 centralizados. Desktop: os cinco lado a lado. */}
        <ul className="mt-10 grid gap-6 md:grid-cols-6 md:gap-x-6 md:gap-y-10 lg:mt-14 lg:grid-cols-5" data-surge-grupo>
          {marcas.itens.map((m) => (
            <li key={m.id} className="grid grid-cols-[8.5rem_1fr] items-center gap-5 md:col-span-2 md:block md:nth-4:col-start-2 lg:col-span-1 lg:nth-4:col-start-auto">
              <Image src={FOTOS[m.id]} alt={`Bateria ${m.nome}`} sizes="(min-width: 64rem) 20vw, (min-width: 48rem) 31vw, 8.5rem" quality={90} placeholder="blur" className="aspect-square w-full rounded-miolo object-cover md:rounded-cartao" />
              <div className="min-w-0 md:mt-5">
                <h3 className="t-sub">{m.nome}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground"><Texto>{m.texto}</Texto></p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
