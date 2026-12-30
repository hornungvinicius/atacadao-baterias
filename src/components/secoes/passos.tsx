import { Texto } from "@/components/texto";
import { Titulo } from "@/components/titulo";
import { passos } from "@/content/site";

/** Os 4 passos são as células de uma bateria: a rolagem carrega uma por vez (ver movimento.tsx). */
export function Passos() {
  return (
    <section id="como-funciona" aria-labelledby="t-passos" className="painel bg-branco" data-passos>
      <div className="wrap secao flex flex-col gap-10 lg:min-h-[min(calc(100dvh-2rem),58rem)] lg:justify-center lg:gap-[clamp(1.5rem,3.6vh,3rem)] lg:pt-[clamp(6.5rem,15vh,9rem)] lg:pb-[clamp(1.75rem,5vh,3.5rem)]">
        <div className="mx-auto text-center" id="t-passos">
          <Titulo linhas={passos.titulo} />
          <p className="t-corpo mx-auto mt-5 max-w-[34rem] text-muted-foreground"><Texto>{passos.apoio}</Texto></p>
        </div>
        <div className="flex flex-col items-center gap-2 lg:flex-row lg:gap-2.5">
          <span aria-hidden data-polo className="h-3 w-24 rounded-t-xl bg-ambar lg:order-last lg:h-28 lg:w-4 lg:rounded-l-none lg:rounded-r-xl" />
          <ol className="grid w-full gap-2 rounded-[2rem] bg-marinho p-2 lg:grid-cols-4 lg:gap-2.5 lg:rounded-painel lg:p-2.5">
            {passos.itens.map((p, i) => (
              <li key={p.titulo} className="relative isolate flex gap-5 overflow-hidden rounded-cartao bg-[#dfe3f4] p-6 text-marinho lg:min-h-[clamp(16rem,37vh,21rem)] lg:flex-col lg:gap-[clamp(1.25rem,20vh-7.75rem,5rem)] lg:rounded-[1.875rem] lg:p-5 xl:p-6">
                <span aria-hidden data-carga className="absolute inset-0 -z-10 origin-left bg-ambar" />
                <span aria-hidden className="w-9 shrink-0 font-heading text-5xl leading-none font-bold lg:text-6xl xl:text-7xl">
                  {i + 1}
                </span>
                <div>
                  <h3 className="t-sub max-sm:text-[1.125rem]! xl:text-[clamp(1.125rem,1.6vw,1.5rem)]! xl:whitespace-nowrap">{p.titulo}</h3>
                  <p className="mt-2.5 leading-relaxed text-marinho/90"><Texto>{p.texto}</Texto></p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="t-apoio text-center text-muted-foreground"><Texto>{passos.ressalva}</Texto></p>
      </div>
    </section>
  );
}
