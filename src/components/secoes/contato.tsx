"use client";

import Image from "next/image";
import { Clock, MapPin, Phone, WhatsappLogo } from "@phosphor-icons/react";
import { Field, FieldError, FieldLabel } from "@ui-sdk/react/field";
import { useRef, useState, type FormEvent, type MouseEvent } from "react";
import fundo from "@/assets/fotos/contato.jpg";
import { GlassButton } from "@/components/liquid-glass";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { GlassSelect } from "@/components/liquid-glass/glass-select";
import { Texto } from "@/components/texto";
import { Titulo } from "@/components/titulo";
import { Vidro } from "@/components/vidro";
import { contato, loja } from "@/content/site";
import { registrar } from "@/lib/medicao";
import { linkWhatsapp, montaMensagem } from "@/lib/whatsapp";

const C = contato.campos;
const FIXA = "Estacionária";
const DADOS = [
  { Icone: WhatsappLogo, rotulo: "WhatsApp", valor: loja.whatsapp.exibicao, href: linkWhatsapp("Oi! Preciso de bateria em Ponta Grossa. "), evento: "whatsapp" },
  { Icone: Phone, rotulo: "Telefone da loja", valor: loja.telefone.exibicao, href: loja.telefone.href, evento: "ligar" },
  { Icone: MapPin, rotulo: loja.endereco.rua, valor: `${loja.endereco.bairro}, ${loja.endereco.cidade}`, href: loja.mapa.url, evento: "rota" },
  { Icone: Clock, rotulo: "Seg. a sex. 8h às 18h", valor: "Sáb. 8h às 12h" },
] as const;

export function Contato() {
  const [veiculo, setVeiculo] = useState<string | null>(null);
  const [erroVeiculo, setErroVeiculo] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const caixaSelect = useRef<HTMLDivElement>(null);
  const fixa = veiculo === FIXA;

  // O navegador confere os campos de texto; o seletor entra na mesma rodada, na ordem da tela.
  function conferir(e: MouseEvent<HTMLElement>) {
    if (veiculo) return;
    setErroVeiculo(true);
    const nome = e.currentTarget.closest("form")?.elements.namedItem("nome") as HTMLInputElement | null;
    if (nome?.value) setTimeout(() => caixaSelect.current?.querySelector("button")?.focus());
  }

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!veiculo) {
      setErroVeiculo(true);
      caixaSelect.current?.querySelector("button")?.focus();
      return;
    }
    const campos = { ...Object.fromEntries(new FormData(e.currentTarget)), veiculo } as Record<string, string>;
    const modelo = fixa ? contato.modeloMensagem.replace("Modelo:", "Uso:") : contato.modeloMensagem;
    registrar("formulario", "contato");
    window.open(linkWhatsapp(montaMensagem(modelo, campos)), "_blank", "noopener,noreferrer");
    setEnviado(true);
  }

  return (
    <section id="contato" aria-labelledby="t-contato" className="relative isolate">
      <Image src={fundo} alt="" fill sizes="100vw" className="pointer-events-none -z-10 mask-t-from-80% mask-b-from-55% translate-y-44 object-cover opacity-70 object-top" />
      <div className="wrap secao grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col justify-between gap-10 lg:col-span-6">
          <div id="t-contato" data-surge>
            <Titulo linhas={contato.titulo} destaque={1} />
            <p className="t-corpo mt-5 max-w-[30rem] text-foreground/85"><Texto>{contato.apoio}</Texto></p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:max-w-[19rem] lg:grid-cols-1 xl:max-w-[36rem] xl:grid-cols-2" data-surge>
            {DADOS.map((d) => {
              const miolo = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ambar text-marinho">
                    <d.Icone weight="fill" className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm leading-snug font-semibold">{d.rotulo}</span>
                    <span className="mt-0.5 block text-sm leading-snug opacity-80">{d.valor}</span>
                  </span>
                </>
              );
              return (
                <li key={d.rotulo}>
                  <Vidro className="relative h-full rounded-cartao p-4">
                    {"href" in d ? (
                      <a
                        href={d.href}
                        {...(d.evento !== "ligar" && { target: "_blank", rel: "noopener noreferrer" })}
                        onClick={() => registrar(d.evento, "contato")}
                        className="flex items-center gap-3.5 rounded-miolo after:absolute after:inset-0 after:rounded-cartao"
                      >
                        {miolo}
                      </a>
                    ) : (
                      <div className="flex items-center gap-3.5">{miolo}</div>
                    )}
                  </Vidro>
                </li>
              );
            })}
          </ul>
        </div>

        <Vidro className="rounded-[1.75rem] p-5 sm:p-8 lg:col-span-5 lg:col-start-8" data-surge>
          <form onSubmit={enviar} className="formulario grid gap-5 sm:grid-cols-6">
            <h3 className="t-sub sm:col-span-6">{contato.formTitulo}</h3>
            <Campo id="nome" className="sm:col-span-6" autoComplete="name" required />
            <div ref={caixaSelect} className="sm:col-span-6">
              <GlassSelect
                className="w-full"
                label={C.veiculo.rotulo}
                placeholder={C.veiculo.placeholder}
                options={contato.tipos.map((t) => ({ value: t, label: t }))}
                value={veiculo}
                onValueChange={(v) => {
                  setVeiculo(v);
                  setErroVeiculo(false);
                }}
              />
              {erroVeiculo && (
                <p role="alert" className="mt-2 text-sm font-semibold text-destructive">
                  {C.veiculo.erro}
                </p>
              )}
            </div>
            <Campo id="modelo" className={fixa ? "sm:col-span-6" : "sm:col-span-4 lg:col-span-6 xl:col-span-4"} rotulo={fixa ? "Onde vai usar" : undefined} placeholder={fixa ? "Ex.: energia solar" : undefined} required />
            {!fixa && <Campo id="ano" className="sm:col-span-2 lg:col-span-6 xl:col-span-2" inputMode="numeric" maxLength={4} clearable={false} />}
            <Campo id="bairro" className="sm:col-span-6" />
            <Campo id="detalhe" className="sm:col-span-6" />
            <div className="sm:col-span-6">
              <GlassButton type="submit" onClick={conferir} material="tinted" size="lg" className="w-full bg-ambar text-marinho" icon={<WhatsappLogo weight="fill" />} iconPosition="start">
                {contato.enviar}
              </GlassButton>
              <p className="t-apoio mt-4 opacity-85" role="status">
                <Texto>{enviado ? contato.enviado : contato.aviso}</Texto>
              </p>
            </div>
          </form>
        </Vidro>
      </div>
    </section>
  );
}

type Id = Exclude<keyof typeof C, "veiculo">;

function Campo({ id, className, rotulo, ...input }: { id: Id; className?: string; rotulo?: string } & Omit<React.ComponentProps<typeof GlassInput>, "className" | "id">) {
  const c = C[id];
  return (
    <Field name={id} className={className}>
      <FieldLabel className="mb-2 block text-sm font-medium">{rotulo ?? c.rotulo}</FieldLabel>
      <GlassInput size="lg" className="w-full" clearLabel="Limpar" {...input} placeholder={input.placeholder ?? c.placeholder} />
      {"erro" in c && (
        <FieldError match="valueMissing" className="mt-2 text-sm font-semibold text-destructive">
          {c.erro}
        </FieldError>
      )}
    </Field>
  );
}
