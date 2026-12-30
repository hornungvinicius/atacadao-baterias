import { getImageProps } from "next/image";
import desktop from "@/assets/fotos/hero-desktop.jpg";
import mobile from "@/assets/fotos/hero-mobile.jpg";
import { BotaoLigar, BotaoWhatsapp } from "@/components/acoes";
import { Texto } from "@/components/texto";
import { hero } from "@/content/site";

// A copy tem 2 frases; no hero cada uma quebra em 2 linhas pelo sentido.
const LINHAS = ["Ficou sem", "bateria?", "Nós vamos", "até você!"];

export function Hero() {
  const { props: d } = getImageProps({ src: desktop, alt: "", sizes: "100vw", quality: 90 });
  const { props: m } = getImageProps({ src: mobile, alt: "", sizes: "100vw", quality: 90 });
  return (
    <section aria-label="Início" className="dark painel flex bg-[#080c25] text-foreground lg:min-h-[min(calc(100dvh-2rem),66rem)]" data-hero>

      <div className="wrap flex flex-col justify-between pt-28 lg:pt-32 lg:pb-16">
        <div className="flex grow items-center">
          <div className="lg:max-w-[36rem]" data-hero-texto>
            <h1 className="t-hero" aria-label={hero.titulo.join(" ")}>
              {LINHAS.map((l, i) => (
                <span key={l} aria-hidden className={i === 3 ? "block text-ambar" : "block"}>
                  {l}
                </span>
              ))}
            </h1>
            <p className="t-corpo mt-5 max-w-[27rem] text-foreground/85 lg:mt-7 lg:max-w-[22rem] xl:max-w-[27rem]"><Texto>{hero.apoio}</Texto></p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-8" data-cta-hero>
              <BotaoWhatsapp mensagem={hero.mensagem} origem="hero" />
              <BotaoLigar origem="hero" />
            </div>
          </div>
        </div>

        {/* No celular as baterias entram inteiras, abaixo dos botões; no desktop a foto é o fundo do painel. */}
        <picture className="-mx-5 -mt-2 block sm:-mx-[4.6vw] lg:absolute lg:inset-0 lg:-z-10 lg:m-0">
          <source media="(min-width: 64rem)" srcSet={d.srcSet} sizes="100vw" />
          <img
            {...m}
            data-hero-foto
            alt="Bateria Moura em destaque, com baterias Heliar, Excell, Zetta e Moura EFB atrás"
            loading="eager"
            fetchPriority="high"
            className="foto-hero h-auto w-full lg:absolute lg:inset-x-0 lg:bottom-0 lg:mx-auto lg:max-w-[118rem]"
          />
        </picture>
      </div>
    </section>
  );
}
