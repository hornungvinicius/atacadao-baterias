// RASCUNHO: texto a ser validado por advogado antes de publicar.
// A lista de cookies do Google depende das tags do contêiner: conferir no GTM antes de publicar.
import type { Metadata } from "next";
import Link from "next/link";

import { PaginaLegal } from "@/components/legal/pagina-legal";
import { DIAS, GTM_ID } from "@/lib/consentimento";

export const metadata: Metadata = {
  title: { absolute: "Cookies | Atacadão das Baterias" },
  description: "O que o site do Atacadão das Baterias guarda no seu navegador e como mudar a sua escolha.",
  robots: { index: true, follow: true },
};

export default function Cookies() {
  return (
    <PaginaLegal titulo="Cookies">
      <p>
        Cookies são pequenos arquivos que um site guarda no navegador para reconhecer o aparelho depois. O armazenamento
        local do navegador tem função parecida, e esta página trata dos dois.
      </p>
      {GTM_ID ? <ComTags /> : <SemTags />}

      <h2>Outros serviços</h2>
      <p>
        O WhatsApp, o Google Maps, o Instagram e o Facebook usam cookies próprios quando você abre um link para eles. As
        regras são as de cada serviço. O tratamento de dados pela loja está na página de{" "}
        <Link href="/privacidade">privacidade</Link>.
      </p>
    </PaginaLegal>
  );
}

function SemTags() {
  return (
    <>
      <h2>O que este site usa hoje</h2>
      <p>
        O site não usa cookies de medição nem de anúncio, e por isso não mostra um aviso pedindo permissão. Se passar a
        usar, o aviso aparece antes e nada é ativado sem o seu aceite.
      </p>
    </>
  );
}

function ComTags() {
  return (
    <>
      <h2>Necessários</h2>
      <p>
        O site guarda a escolha que você faz no aviso, no armazenamento local do navegador, por {DIAS} dias. Depois desse
        prazo ele pergunta de novo. Esse registro não identifica você e não é enviado à loja.
      </p>

      <h2>Medição, só com permissão</h2>
      <p>
        Cookies do Google que contam visitas e cliques nos botões de contato. Os principais são o _ga e os que começam
        com _ga_, que duram até 2 anos.
      </p>

      <h2>Anúncios, só com permissão</h2>
      <p>
        Cookies do Google que ligam um contato ao anúncio que o trouxe e permitem mostrar anúncios a quem já visitou o
        site. Os principais começam com _gcl_ e duram até 90 dias. O Google também pode usar cookies dos domínios dele,
        como o doubleclick.net.
      </p>

      <h2>Como mudar a sua escolha</h2>
      <p>
        Abra as <a href="#cookies">preferências de cookies</a>, aqui ou no rodapé. Quando você retira uma permissão, o
        site apaga os cookies do Google gravados no endereço dele e recarrega a página. Os cookies dos domínios do Google
        você apaga nas configurações do navegador.
      </p>
      <p>Se você recusar, o site funciona do mesmo jeito.</p>
    </>
  );
}
