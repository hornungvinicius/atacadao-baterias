"use client";

import Image from "next/image";
import Link from "next/link";
import { List, Phone, X } from "@phosphor-icons/react";
import { useRef } from "react";
import logoClaro from "@/assets/marca/logo-claro.svg";
import { BotaoLigar, BotaoWhatsapp } from "@/components/acoes";
import { Vidro } from "@/components/vidro";
import { GlassButton } from "@/components/liquid-glass";
import { acoes, hero, loja, nav } from "@/content/site";
import { COHESION } from "@/components/liquid-glass/engine";
import { registrar } from "@/lib/medicao";

// O kit funde botões de vidro que chegam a 6 px um do outro. Com barra fixa sobre a página rolando,
// o botão fixo era "comido" por quem passava embaixo.
COHESION.on = false;

export function Topo() {
  const menu = useRef<HTMLDialogElement>(null);
  const fechar = () => menu.current?.close();
  return (
    <header className="dark pointer-events-none fixed inset-x-0 top-0 z-40 px-2 pt-4 lg:px-4 lg:pt-7">
      <div className="wrap">
      <Vidro
        tint={0.9}
        className="pointer-events-auto flex h-16 w-full items-center justify-between rounded-full py-2 pr-2 pl-5 lg:h-[4.5rem] lg:pr-3 lg:pl-7"
      >
        <Link href="/" aria-label={`${loja.nome}, início`} className="shrink-0 rounded-md">
          <Image src={logoClaro} alt="" className="h-9 w-auto lg:h-10" loading="eager" />
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.id}>
                <Link href={`/#${n.id}`} className="rounded-full px-4 py-3 text-[0.9375rem] font-semibold transition-colors duration-200 hover:bg-white/12">
                  {n.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={loja.telefone.href}
            onClick={() => registrar("ligar", "topo")}
            className="hidden items-center gap-2 rounded-md text-[0.9375rem] xl:flex font-bold whitespace-nowrap"
          >
            <Phone weight="fill" className="size-4" />
            {loja.telefone.exibicao}
          </a>
          <BotaoWhatsapp mensagem={hero.mensagem} origem="topo" />
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <GlassButton asChild material="tinted" size="lg" className="w-12 bg-[#23296b] !px-0 text-white">
            <a href={loja.telefone.href} onClick={() => registrar("ligar", "topo")} aria-label={acoes.ligar}>
              <Phone weight="fill" />
            </a>
          </GlassButton>
          <GlassButton material="tinted" size="lg" className="w-12 bg-ambar !px-0 text-marinho" aria-label="Abrir menu" onClick={() => menu.current?.showModal()}>
            <List weight="bold" />
          </GlassButton>
        </div>
      </Vidro>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && fechar()}
        className="menu dark pointer-events-auto m-2 h-[calc(100dvh-1rem)] max-h-none w-[calc(100vw-1rem)] max-w-none rounded-[1.75rem] bg-noite p-6 text-foreground"
      >
        <div className="flex min-h-full flex-col">
          <div className="flex items-center justify-between">
            <Image src={logoClaro} alt={loja.nome} className="h-9 w-auto" />
            <button type="button" onClick={fechar} aria-label="Fechar menu" className="grid size-12 place-items-center rounded-full bg-secondary">
              <X weight="bold" className="size-5" />
            </button>
          </div>
          <ul className="my-auto grid gap-2 py-8">
            {nav.map((n) => (
              <li key={n.id}>
                <Link href={`/#${n.id}`} onClick={fechar} className="block py-2 font-heading text-4xl leading-tight font-bold tracking-tight">
                  {n.rotulo}
                </Link>
              </li>
            ))}
          </ul>
          <div className="grid gap-3">
            <BotaoWhatsapp mensagem={hero.mensagem} origem="menu" className="w-full" />
            <BotaoLigar origem="menu" numero className="w-full" />
            <p className="t-apoio pt-2 text-muted-foreground">{loja.horario.curto}</p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
