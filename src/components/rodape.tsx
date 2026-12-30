import Image from "next/image";
import Link from "next/link";
import { FacebookLogo, Heart, InstagramLogo } from "@phosphor-icons/react/dist/ssr";
import logo from "@/assets/marca/logo-claro.svg";
import { Texto } from "@/components/texto";
import { hero, loja, nav, rodape } from "@/content/site";
import { linkWhatsapp } from "@/lib/whatsapp";

const LINK = "inline-flex min-h-11 items-center lg:whitespace-nowrap text-[0.9375rem] font-medium text-foreground/85 transition-colors duration-200 hover:text-ambar";

export function Rodape() {
  return (
    <footer className="dark bg-noite text-foreground">
      <div className="wrap pt-14 pb-28 lg:pt-20 lg:pb-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-3 xl:col-span-4">
            <Image src={logo} alt={loja.nomeCompleto} className="h-14 w-auto" />
            <p className="mt-5 max-w-[22rem] leading-relaxed text-muted-foreground"><Texto>{rodape.frase}</Texto></p>
            <div className="mt-5 flex gap-2">
              <a href={loja.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${loja.instagram.exibicao}`} className="grid size-11 place-items-center rounded-full bg-secondary transition-colors duration-200 hover:bg-ambar hover:text-marinho">
                <InstagramLogo weight="fill" className="size-5" />
              </a>
              <a href={loja.facebook.url} target="_blank" rel="noopener noreferrer" aria-label="Facebook do Atacadão das Baterias" className="grid size-11 place-items-center rounded-full bg-secondary transition-colors duration-200 hover:bg-ambar hover:text-marinho">
                <FacebookLogo weight="fill" className="size-5" />
              </a>
            </div>
          </div>
          <nav aria-label="Rodapé" className="grid grid-cols-[2fr_3fr] gap-6 lg:gap-4 xl:gap-6 lg:col-span-4">
            <ul>
              {nav.map((n) => (
                <li key={n.id}>
                  <Link href={`/#${n.id}`} className={LINK}>
                    {n.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
            <ul>
              {rodape.legais.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={LINK}>
                    {l.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <address className="grid content-start text-[0.9375rem] leading-relaxed text-foreground/85 not-italic lg:col-span-5 xl:col-span-4">
            <a href={linkWhatsapp(hero.mensagem)} target="_blank" rel="noopener noreferrer" className={LINK}>
              WhatsApp {loja.whatsapp.exibicao}
            </a>
            <a href={loja.telefone.href} className={LINK}>
              Telefone {loja.telefone.exibicao}
            </a>
            <a href={`mailto:${loja.email}`} className={LINK}>
              {loja.email}
            </a>
            <span className="mt-2">
              {loja.endereco.rua}, loja 02
              <br />
              {loja.endereco.bairro}, {loja.endereco.cidade}/{loja.endereco.uf}
            </span>
          </address>
        </div>
        <div className="mt-14 flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground lg:flex-row lg:justify-between">
          <p><Texto>{rodape.direitos}</Texto></p>
          <p className="flex shrink-0 items-center gap-1.5">
            Feito com <Heart aria-label="amor" className="size-4 text-ambar" /> por Agência Krivo
          </p>
        </div>
      </div>
    </footer>
  );
}
