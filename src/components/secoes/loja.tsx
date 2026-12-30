import Image from "next/image";
import { Clock, MapPin } from "@phosphor-icons/react/dist/ssr";
import fachada from "@/assets/fotos/fachada.jpg";
import interior from "@/assets/fotos/interior.jpg";
import mapa from "@/assets/fotos/mapa.png";
import { BotaoLigar, BotaoRota } from "@/components/acoes";
import { Texto } from "@/components/texto";
import { Titulo } from "@/components/titulo";
import { Vidro } from "@/components/vidro";
import { espaco, loja } from "@/content/site";

const [F, I] = espaco.fotos;

export function Loja() {
  return (
    <section id="loja" aria-labelledby="t-loja">
      <div className="wrap secao grid gap-4 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col justify-between gap-10 pb-6 lg:col-span-5 lg:py-4">
          <div id="t-loja" data-surge>
            <Titulo linhas={espaco.titulo} />
            <p className="t-corpo mt-5 max-w-[30rem] text-muted-foreground"><Texto>{espaco.apoio}</Texto></p>
          </div>
          <div data-surge>
            <dl className="grid gap-6">
              <div className="relative pl-10">
                <dt className="font-bold">
                  <MapPin weight="fill" className="absolute top-0.5 left-0 size-6 text-azul" />
                  {espaco.enderecoTitulo}
                </dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">
                    {loja.endereco.rua}, <span className="whitespace-nowrap">loja 02, térreo</span>
                    <br />
                    {loja.endereco.bairro}, <span className="whitespace-nowrap">{loja.endereco.cidade}/{loja.endereco.uf}, {loja.endereco.cep}</span>
                  </dd>
              </div>
              <div className="relative pl-10">
                <dt className="font-bold">
                  <Clock weight="fill" className="absolute top-0.5 left-0 size-6 text-azul" />
                  {espaco.horarioTitulo}
                </dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">
                    {loja.horario.semana}
                    <br />
                    {loja.horario.sabado}
                  </dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BotaoRota origem="loja" />
              <BotaoLigar origem="loja" />
            </div>
          </div>
        </div>
        <Foto src={fachada} alt={F.alt} className="aspect-[6/5] lg:col-span-7" sizes="(min-width: 64rem) 55vw, 100vw" pos="object-top" />
        <Foto src={interior} alt={I.alt} className="aspect-[5/4] lg:col-span-5 lg:aspect-auto lg:h-[28rem]" sizes="(min-width: 64rem) 40vw, 100vw" pos="object-[50%_35%]" />
        {/* Ruas desenhadas a partir do OpenStreetMap, nas cores da marca: sem cookie e sem script de terceiros. O pino é o centro da imagem. */}
        <figure className="dark group relative isolate aspect-[5/4] overflow-hidden rounded-cartao text-foreground lg:col-span-7 lg:aspect-auto lg:h-[28rem] lg:rounded-[2rem]" data-surge>
          <Image src={mapa} alt={loja.mapa.alt} fill sizes="(min-width: 64rem) 55vw, 125vw" className="-z-10 object-cover" />
          <span className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full border-4 border-[#f6f7fd] bg-marinho text-ambar">
            <MapPin weight="fill" className="size-6" />
          </span>
          <Vidro className="absolute! bottom-3 left-3 rounded-miolo px-4 py-3 lg:bottom-5 lg:left-5">
            <a href={loja.mapa.url} target="_blank" rel="noopener noreferrer" className="block text-[0.9375rem] leading-snug font-bold">
              {loja.nome}
              <span className="mt-0.5 block font-medium opacity-90">{loja.endereco.rua}</span>
            </a>
          </Vidro>
          <a href={loja.mapa.creditos.url} target="_blank" rel="noopener noreferrer" className="absolute right-3 bottom-3 rounded-full bg-[#070a30] px-2.5 py-1.5 text-[0.6875rem] lg:right-5 lg:bottom-5">
            {loja.mapa.creditos.texto}
          </a>
        </figure>
      </div>
    </section>
  );
}

function Foto({ src, alt, className, sizes, pos }: { src: typeof fachada; alt: string; className: string; sizes: string; pos: string }) {
  return (
    <figure className={`relative overflow-hidden rounded-cartao lg:rounded-[2rem] ${className}`} data-surge>
      <Image src={src} alt={alt} fill sizes={sizes} placeholder="blur" className={`object-cover ${pos}`} />
    </figure>
  );
}
