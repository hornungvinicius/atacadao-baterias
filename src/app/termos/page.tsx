// RASCUNHO: texto a ser validado por advogado antes de publicar. Falta a razão social da loja.
import type { Metadata } from "next";
import Link from "next/link";

import { PaginaLegal } from "@/components/legal/pagina-legal";
import { loja } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Termos de uso | Atacadão das Baterias" },
  description: "Regras de uso do site do Atacadão das Baterias, com as condições da taxa de atendimento, da troca e da garantia.",
  robots: { index: true, follow: true },
};

export default function Termos() {
  return (
    <PaginaLegal titulo="Termos de uso">
      <p>
        Este site é do {loja.nome}, CNPJ {loja.cnpj}, na {loja.endereco.linha}, CEP {loja.endereco.cep}. Ao usar o site,
        você concorda com as regras abaixo.
      </p>

      <h2>Para que serve o site</h2>
      <p>
        O site apresenta a loja e facilita o contato por WhatsApp ou telefone. Ele não vende nem recebe pagamento.
        Modelo, preço, disponibilidade e horário da visita são combinados direto com a loja, e só vale como pedido o que
        ela confirmar com você.
      </p>
      <p>
        A lista de sinais de bateria fraca é uma orientação geral e não substitui a avaliação do veículo.
      </p>

      <h2>Taxa de atendimento</h2>
      <p>
        Em Ponta Grossa, a loja não cobra taxa de atendimento quando você troca a bateria com ela. Isenção da taxa válida
        somente mediante a troca da bateria. Sem a troca, o atendimento é cobrado.
      </p>

      <h2>Entrega da bateria usada</h2>
      <p>
        A venda é à base de troca: você entrega a bateria usada ao receber a nova. A devolução de baterias faz parte da
        logística reversa prevista na Lei 12.305/2010. Se você não tem a usada, avise a loja antes de fechar.
      </p>

      <h2>Garantia</h2>
      <p>
        A garantia é a do fabricante e vai de 12 a 24 meses, conforme o modelo. O prazo e as condições estão no
        certificado de cada bateria. Ela se soma à garantia legal do Código de Defesa do Consumidor, e nada nestes termos
        reduz os direitos que o código dá a você.
      </p>

      <h2>Imagens</h2>
      <p>
        Parte das imagens do site é ilustrativa. O veículo, a bateria e a embalagem que você vê podem ser diferentes do
        produto entregue.
      </p>

      <h2>Marcas e conteúdo</h2>
      <p>
        Moura, Heliar, Zetta, Excell, Haizer, Freedom e as demais marcas citadas pertencem aos seus donos. Elas aparecem
        para identificar os produtos à venda na loja. Os textos, as fotos e a marca {loja.nome} não podem ser copiados
        para uso comercial sem autorização.
      </p>

      <h2>Uso correto e links</h2>
      <p>
        Não use o site para enviar mensagens falsas, tentar invadir ou atrapalhar o funcionamento dele. Os links para o
        WhatsApp, o Google Maps e as redes sociais levam a serviços de outras empresas, com regras próprias.
      </p>

      <h2>Mudanças e lei aplicável</h2>
      <p>
        Estes termos podem mudar, e a data no início da página mostra a última atualização. Vale a lei brasileira. O
        tratamento de dados está na página de <Link href="/privacidade">privacidade</Link>. Para falar com a loja, use{" "}
        <a href={`mailto:${loja.email}`}>{loja.email}</a> ou{" "}
        <a href={loja.telefone.href}>{loja.telefone.exibicao}</a>.
      </p>
    </PaginaLegal>
  );
}
