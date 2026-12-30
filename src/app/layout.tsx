import type { Metadata, Viewport } from "next";
import { Manrope, Syne } from "next/font/google";
import { AvisoCookies } from "@/components/consentimento/aviso-cookies";
import { Tags } from "@/components/consentimento/tags";
import { Topo } from "@/components/topo";
import { loja, seo } from "@/content/site";
import { URL_SITE } from "@/lib/url";
import "./globals.css";

const syne = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["600", "700"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITE),
  title: seo.titulo,
  description: seo.descricao,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: loja.nome,
    title: seo.ogTitulo,
    description: seo.ogDescricao,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#040514" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${manrope.variable}`}>
      <body>
        <a href="#conteudo" className="sr-only rounded-full bg-ambar font-bold text-marinho focus:not-sr-only focus:px-5 focus:py-3 focus:fixed focus:top-4 focus:left-4 focus:z-50">
          Pular para o conteúdo
        </a>
        {/* Antes do topo: quem navega por teclado chega ao aviso primeiro. */}
        <AvisoCookies />
        <Topo />
        {children}
        <Tags />
      </body>
    </html>
  );
}
