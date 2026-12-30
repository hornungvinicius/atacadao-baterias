// RASCUNHO: texto a ser validado por advogado antes de publicar. Falta a razão social da loja.
import type { Metadata } from "next";
import Link from "next/link";

import { PaginaLegal } from "@/components/legal/pagina-legal";
import { loja } from "@/content/site";
import { GTM_ID } from "@/lib/consentimento";

export const metadata: Metadata = {
  title: { absolute: "Privacidade | Atacadão das Baterias" },
  description: "Quais dados o site do Atacadão das Baterias trata, para que servem e como pedir acesso, correção ou exclusão.",
  robots: { index: true, follow: true },
};

export default function Privacidade() {
  const email = <a href={`mailto:${loja.email}`}>{loja.email}</a>;
  return (
    <PaginaLegal titulo="Privacidade">
      <p>
        Esta página explica o que acontece com os seus dados quando você visita este site e quando fala com a loja a
        partir dele. Ela segue a Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).
      </p>

      <h2>Quem responde pelos dados</h2>
      <p>
        O controlador é o {loja.nome}, CNPJ {loja.cnpj}, na {loja.endereco.linha}, CEP {loja.endereco.cep}. Para
        qualquer assunto sobre os seus dados, escreva para {email} ou ligue para{" "}
        <a href={loja.telefone.href}>{loja.telefone.exibicao}</a>.
      </p>

      <h2>Formulário e WhatsApp</h2>
      <p>
        O formulário monta uma mensagem com o que você preencheu, como nome, veículo, bairro e o que aconteceu. O mesmo
        vale para os sinais que você marca na parte sobre problemas de bateria. O site não grava essas informações nem
        fica com uma cópia delas.
      </p>
      <p>
        Quando você toca no botão, o texto é passado para o WhatsApp, que pertence à Meta, e aparece lá pronto para
        envio. A loja só recebe a mensagem depois que você envia.
      </p>
      <p>
        A partir da conversa, por WhatsApp, telefone ou e-mail, a loja usa o seu contato e o que você informar para
        indicar a bateria, combinar a visita e cuidar da venda e da garantia. A base legal é o atendimento a um pedido
        seu e a execução do contrato (art. 7º, V, da LGPD). Dados de nota fiscal são tratados por obrigação legal (art.
        7º, II).
      </p>

      <h2>Registros técnicos</h2>
      <p>
        O site fica hospedado na Vercel. Como em qualquer site, o servidor recebe o endereço IP, a data e a hora, a
        página pedida e o tipo de navegador. Esses registros servem para entregar as páginas, corrigir falhas e barrar
        ataques, com base no legítimo interesse (art. 7º, IX), e ficam com a Vercel pelo prazo que ela define.
      </p>

      <h2>Cookies e medição</h2>
      {GTM_ID ? (
        <p>
          Se você permitir, o site carrega ferramentas do Google que contam as visitas, os cliques nos botões de contato
          e os resultados dos anúncios. O Google recebe dados como endereço IP, identificador de cookie, tipo de aparelho
          e páginas vistas. O que você digita no formulário não faz parte dessa medição. A base legal é o seu
          consentimento (art. 7º, I), que você pode retirar a qualquer momento em{" "}
          <a href="#cookies">preferências de cookies</a>. Sem a sua permissão, essas ferramentas não são carregadas. Os
          detalhes estão na página de <Link href="/cookies">cookies</Link>.
        </p>
      ) : (
        <p>
          Hoje o site não usa cookies nem ferramentas de medição ou de anúncio. Se isso mudar, o site vai pedir a sua
          permissão antes. Veja a página de <Link href="/cookies">cookies</Link>.
        </p>
      )}

      <h2>Com quem os dados são compartilhados</h2>
      <ul>
        <li>WhatsApp (Meta), quando você toca em um botão que abre a conversa.</li>
        <li>Vercel, que hospeda o site.</li>
        {GTM_ID && <li>Google, para medição e anúncios, somente com a sua permissão.</li>}
        <li>Autoridades, quando a lei ou uma ordem judicial exigir.</li>
      </ul>
      <p className="mt-4">
        Essas empresas podem tratar dados fora do Brasil, e a transferência segue as regras dos arts. 33 a 36 da LGPD. Os
        links para o Google Maps, o Instagram e o Facebook levam a serviços com políticas próprias.
      </p>

      <h2>Por quanto tempo</h2>
      <p>
        O site não mantém cadastro de visitantes. As conversas e os dados de venda ficam com a loja pelo tempo necessário
        para o atendimento, a garantia e as obrigações fiscais. Depois disso são apagados, a não ser que a lei mande
        guardar.
      </p>

      <h2>Seus direitos</h2>
      <p>O art. 18 da LGPD permite que você peça à loja, sem custo:</p>
      <ul>
        <li>a confirmação de que ela trata dados seus e o acesso a eles;</li>
        <li>a correção de dados incompletos, errados ou desatualizados;</li>
        <li>o bloqueio ou a exclusão de dados desnecessários ou tratados fora da lei;</li>
        <li>a portabilidade para outro fornecedor;</li>
        <li>a exclusão do que foi tratado com o seu consentimento e a retirada desse consentimento;</li>
        <li>a informação sobre com quem os dados foram compartilhados.</li>
      </ul>
      <p className="mt-4">
        Você também pode se opor a um tratamento feito com outra base legal. Faça o pedido por {email}. A loja pode pedir
        uma confirmação de que o pedido é seu. Se a resposta não resolver, você pode reclamar à{" "}
        <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">
          ANPD
        </a>
        , que fiscaliza o cumprimento da lei.
      </p>

      <h2>Mudanças nesta página</h2>
      <p>
        Quando o site mudar a forma de tratar dados, este texto será atualizado, junto com a data do início da página.
      </p>
    </PaginaLegal>
  );
}
