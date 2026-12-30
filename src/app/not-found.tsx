import type { Metadata } from "next";
import Link from "next/link";
import { BotaoWhatsapp } from "@/components/acoes";
import { GlassButton } from "@/components/liquid-glass";
import { Rodape } from "@/components/rodape";
import { Titulo } from "@/components/titulo";
import { hero, naoEncontrada } from "@/content/site";

export const metadata: Metadata = { title: "Página não encontrada | Atacadão das Baterias", robots: { index: false } };

export default function NaoEncontrada() {
  return (
    <div className="dark p-2 lg:p-4">
      <div className="painel bg-noite text-foreground">
        <main id="conteudo" className="wrap flex min-h-[70dvh] flex-col justify-center pt-32 pb-16">
          <Titulo as="h1" linhas={naoEncontrada.titulo} destaque={1} />
          <p className="t-corpo mt-6 max-w-[28rem] text-muted-foreground">{naoEncontrada.texto}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BotaoWhatsapp mensagem={hero.mensagem} origem="erro" />
            <GlassButton asChild size="lg">
              <Link href="/">{naoEncontrada.voltar}</Link>
            </GlassButton>
          </div>
        </main>
        <Rodape />
      </div>
    </div>
  );
}
