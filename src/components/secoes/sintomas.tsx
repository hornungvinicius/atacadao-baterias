"use client";

import { getImageProps } from "next/image";
import { Check, Plus } from "@phosphor-icons/react";
import { useState } from "react";
import desktop from "@/assets/fotos/carro-desktop.jpg";
import mobile from "@/assets/fotos/carro-mobile.jpg";
import { BotaoWhatsapp } from "@/components/acoes";
import { GlassButton } from "@/components/liquid-glass";
import { Texto } from "@/components/texto";
import { Titulo } from "@/components/titulo";
import { Vidro } from "@/components/vidro";
import { sintomas } from "@/content/site";
import { cn } from "@/lib/utils";

export function Sintomas() {
  const [marcados, setMarcados] = useState<string[]>([]);
  const alterna = (id: string) => setMarcados((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]));
  const frases = sintomas.itens.filter((s) => marcados.includes(s.id)).map((s) => s.frase);
  const { um, varios } = sintomas.resultado;
  const texto = !frases.length ? sintomas.vazio : frases.length === 1 ? um : varios;
  const { props: d } = getImageProps({ src: desktop, alt: "", sizes: "100vw", quality: 90 });
  const { props: m } = getImageProps({ src: mobile, alt: "", sizes: "(min-width: 48rem) 44rem, 100vw", quality: 90 });
  return (
    <section aria-labelledby="t-sintomas" className="dark painel bg-[#060c20] text-foreground">
      <div className="wrap secao grid gap-8 xl:min-h-[52rem] xl:grid-cols-12 xl:gap-6">
        <div className="grid min-w-0 content-between gap-8 xl:col-span-6">
          <div id="t-sintomas" data-surge>
            <Titulo linhas={sintomas.titulo} destaque={1} />
            <p className="t-corpo mt-5 max-w-[30rem] text-foreground/85"><Texto>{sintomas.apoio}</Texto></p>
          </div>
          {/* A foto depende só da largura e fica presa ao chão do painel: marcar um sinal não muda a posição dela. */}
          <picture className="-mx-5 -my-4 block sm:mx-auto sm:max-w-[44rem] xl:absolute xl:inset-x-0 xl:bottom-0 xl:-z-10 xl:m-0 xl:max-w-none">
            <source media="(min-width: 80rem)" srcSet={d.srcSet} sizes="100vw" />
            <img
              {...m}
              alt="Carro com o capô aberto, uma bateria Moura e um cabo de chupeta no chão"
              className="h-auto w-full mask-x-from-92% mask-t-from-88% mask-b-from-88% xl:mask-x-from-100% xl:mask-t-from-80% xl:mask-b-from-100%"
            />
          </picture>
          <ul className="grid gap-3 sm:grid-cols-2" data-surge>
            {sintomas.itens.map((s) => {
              const on = marcados.includes(s.id);
              return (
                <li key={s.id} className="min-w-0">
                  <GlassButton
                    size="xl"
                    pull={false}
                    material={on ? "tinted" : "clear"}
                    aria-pressed={on}
                    onClick={() => alterna(s.id)}
                    icon={on ? <Check weight="bold" /> : <Plus weight="bold" />}
                    className={`sintoma w-full ${on ? "bg-ambar text-marinho" : ""}`}
                  >
                    {s.rotulo}
                  </GlassButton>
                </li>
              );
            })}
          </ul>
          <Vidro className="rounded-[1.75rem] p-6 lg:p-7">
            {/* As três respostas ocupam o mesmo espaço, e a caixa tem sempre a altura da maior. */}
            <p className="grid text-[1.0625rem] leading-relaxed" aria-live="polite">
              {[sintomas.vazio, um, varios].map((t) => (
                <span key={t} className={cn("col-start-1 row-start-1", t !== texto && "invisible")}><Texto>{t}</Texto></span>
              ))}
            </p>
            <div className="mt-6 grid gap-2 sm:grid-cols-[1fr_auto] sm:gap-4">
              <BotaoWhatsapp
                mensagem={frases.length ? sintomas.mensagemInicio + frases.join(", ") + sintomas.mensagemFim : sintomas.mensagemInicio}
                origem="sintomas"
                className="w-full"
              />
              <button type="button" disabled={!frases.length} onClick={() => setMarcados([])} className={cn("h-11 cursor-pointer rounded-full px-3 text-sm font-semibold underline underline-offset-4 sm:h-auto", !frases.length && "cursor-default opacity-45")}>
                {sintomas.limpar}
              </button>
            </div>
          </Vidro>
        </div>
      </div>
    </section>
  );
}
