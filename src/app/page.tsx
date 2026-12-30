import { BarraCelular } from "@/components/barra-celular";
import { Movimento } from "@/components/movimento";
import { Rodape } from "@/components/rodape";
import { Contato } from "@/components/secoes/contato";
import { Duvidas } from "@/components/secoes/duvidas";
import { Hero } from "@/components/secoes/hero";
import { Loja } from "@/components/secoes/loja";
import { Marcas } from "@/components/secoes/marcas";
import { Passos } from "@/components/secoes/passos";
import { Sintomas } from "@/components/secoes/sintomas";
import { Veiculos } from "@/components/secoes/veiculos";
import { duvidas, loja, seo } from "@/content/site";
import { URL_SITE } from "@/lib/url";

const dias = (lista: string[], abre: string, fecha: string) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek: lista,
  opens: abre,
  closes: fecha,
});

const dados = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoPartsStore",
      "@id": `${URL_SITE}/#loja`,
      name: loja.nomeCompleto,
      description: seo.descricao,
      url: URL_SITE,
      image: `${URL_SITE}/opengraph-image.jpg`,
      telephone: "+55 42 3027-1079",
      email: loja.email,
      taxID: loja.cnpj,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${loja.endereco.rua}, loja 02`,
        addressLocality: loja.endereco.cidade,
        addressRegion: loja.endereco.uf,
        postalCode: loja.endereco.cep,
        addressCountry: "BR",
      },
      areaServed: { "@type": "City", name: "Ponta Grossa" },
      hasMap: loja.mapa.url,
      openingHoursSpecification: [
        dias(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "08:00", "18:00"),
        dias(["Saturday"], "08:00", "12:00"),
      ],
      sameAs: [loja.instagram.url, loja.facebook.url],
    },
    {
      "@type": "FAQPage",
      mainEntity: duvidas.itens.map((d) => ({
        "@type": "Question",
        name: d.pergunta,
        acceptedAnswer: { "@type": "Answer", text: d.resposta },
      })),
    },
  ],
};

export default function Inicio() {
  return (
    <div className="grid gap-4 p-2 lg:p-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\\u003c") }} />
      <main id="conteudo" className="grid min-w-0 gap-4">
        <Hero />
        <Passos />
        <Veiculos />
        <Marcas />
        <Sintomas />
        <Loja />
        <Duvidas />
      </main>
      <div className="dark painel bg-noite text-foreground">
        <Contato />
        <Rodape />
      </div>
      <BarraCelular />
      <Movimento />
    </div>
  );
}
