"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Switch } from "@/components/liquid-glass/controls/Switch";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog";
import {
  abrirPreferencias,
  aoAbrirPreferencias,
  GTM_ID,
  salvarConsentimento,
  type Escolha,
} from "@/lib/consentimento";
import { useConsentimento } from "@/lib/use-consentimento";

/**
 * Aviso no canto e janela de preferências. Sem NEXT_PUBLIC_GTM_ID não existe cookie opcional, então o aviso
 * não aparece; a janela continua abrindo pelo rodapé e diz que não há nada para escolher.
 */
export function AvisoCookies() {
  const escolha = useConsentimento();
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const parar = aoAbrirPreferencias(() => setAberto(true));
    // Qualquer link para #cookies abre a janela, sem deixar #cookies no endereço.
    const aoClicar = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>('a[href$="#cookies"]');
      if (!link || link.origin !== location.origin) return;
      e.preventDefault();
      abrirPreferencias();
    };
    document.addEventListener("click", aoClicar, true);
    if (location.hash === "#cookies") {
      history.replaceState(history.state, "", location.pathname + location.search);
      abrirPreferencias();
    }
    return () => {
      parar();
      document.removeEventListener("click", aoClicar, true);
    };
  }, []);

  const botao = "h-11! flex-1 bg-marinho px-4! text-white";
  // Fica rente à borda para não cobrir os botões do hero e sobe 64px quando a barra fixa do celular aparece
  // (barra-celular.tsx tira o `inert` dela nessa hora).
  const acimaDaBarra = "max-lg:[body:has(div.fixed.bottom-0:not([inert]))_&]:-translate-y-16";
  return (
    <>
      {GTM_ID && escolha === null && (
        <section
          aria-label="Aviso de cookies"
          className={`${acimaDaBarra} fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 rounded-cartao bg-card p-4 text-card-foreground shadow-[0_12px_40px_rgb(0_5_74/0.22)] sm:left-auto sm:w-96 motion-safe:transition-[translate] motion-safe:duration-300 lg:right-6 lg:bottom-6 lg:p-5`}
        >
          <p className="t-apoio">
            Podemos usar cookies do Google para medir visitas e anúncios?{" "}
            <Link href="/cookies" className="font-semibold underline underline-offset-3">
              Ver detalhes
            </Link>
          </p>
          <div className="mt-3 flex items-center gap-2">
            <GlassButton
              material="tinted"
              className={botao}
              onClick={() => salvarConsentimento({ medicao: true, anuncios: true })}
            >
              Aceitar
            </GlassButton>
            <GlassButton
              material="tinted"
              className={botao}
              onClick={() => salvarConsentimento({ medicao: false, anuncios: false })}
            >
              Recusar
            </GlassButton>
            <button
              type="button"
              onClick={abrirPreferencias}
              className="h-11 cursor-pointer rounded-full px-3 text-sm font-semibold underline underline-offset-3"
            >
              Escolher
            </button>
          </div>
        </section>
      )}
      <GlassDialog open={aberto} onOpenChange={(abrir) => setAberto(abrir)}>
        <GlassDialogContent tint={0.94}>
          <Preferencias atual={escolha ?? { medicao: false, anuncios: false }} />
        </GlassDialogContent>
      </GlassDialog>
    </>
  );
}

const CATEGORIAS = [
  {
    id: "medicao",
    nome: "Medição",
    texto: "Mostra à loja quantas pessoas visitam o site e quais botões de contato elas usam.",
  },
  {
    id: "anuncios",
    nome: "Anúncios",
    texto: "Mostra quais anúncios do Google trouxeram contatos e permite mostrar anúncios a quem já visitou.",
  },
] as const;

function Preferencias({ atual }: { atual: Escolha }) {
  // Montado a cada abertura, então começa sempre pelo que está valendo.
  const [escolha, setEscolha] = useState(atual);

  if (!GTM_ID)
    return (
      <>
        <GlassDialogTitle className="font-heading">Preferências de cookies</GlassDialogTitle>
        <GlassDialogDescription className="opacity-85!">
          Este site não usa cookies de medição nem de anúncios no momento, então não há nada para ativar ou recusar.
        </GlassDialogDescription>
        <GlassDialogFooter>
          <GlassDialogClose>Fechar</GlassDialogClose>
        </GlassDialogFooter>
      </>
    );

  return (
    <>
      <GlassDialogTitle className="font-heading">Preferências de cookies</GlassDialogTitle>
      <GlassDialogDescription className="opacity-85!">
        Escolha o que o site pode usar. Você pode mudar quando quiser, pelo rodapé.
      </GlassDialogDescription>
      <div className="flex -mx-2 min-h-0 flex-col gap-5 overflow-y-auto px-2 py-1">
        <div>
          <p className="flex items-center justify-between gap-4 font-semibold">
            Necessários <span className="t-apoio">Sempre ativos</span>
          </p>
          <p className="t-apoio mt-1 pr-16">Guardam a escolha que você faz aqui.</p>
        </div>
        {CATEGORIAS.map(({ id, nome, texto }) => (
          <div key={id}>
            <label className="flex cursor-pointer items-center justify-between gap-4 font-semibold">
              {nome}
              <Switch
                label=""
                color="#1f2a86"
                checked={escolha[id]}
                onChange={(ligado) => setEscolha((e) => ({ ...e, [id]: ligado }))}
              />
            </label>
            <p className="t-apoio mt-1 pr-16">{texto}</p>
          </div>
        ))}
      </div>
      <GlassDialogFooter>
        <GlassDialogClose>Cancelar</GlassDialogClose>
        <GlassDialogClose
          className="bg-ambar! text-marinho! hover:bg-ambar-claro!"
          onClick={() => salvarConsentimento(escolha)}
        >
          Salvar escolha
        </GlassDialogClose>
      </GlassDialogFooter>
    </>
  );
}
