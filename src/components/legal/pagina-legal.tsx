import type { ReactNode } from "react";

import { Rodape } from "@/components/rodape";

// RASCUNHO: os textos que usam este layout precisam da validação de um advogado antes de publicar.

export const ATUALIZADO_EM = "29 de dezembro de 2026";

/** Coluna de leitura das páginas legais. O conteúdo usa h2, p, ul e a, sem classes. */
export function PaginaLegal({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <>
      <main id="conteudo" className="p-2 lg:p-4">
        <div className="wrap pt-28 pb-22 lg:pt-40 lg:pb-28">
        <article className="t-corpo max-w-[70ch] wrap-break-word [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-3 [&_h2]:t-sub [&_h2]:mt-12 [&_h2]:mb-3 [&_li]:mt-2 [&_p+p]:mt-4 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
          <h1 className="t-titulo">{titulo}</h1>
          <p className="t-apoio mt-4 mb-10 text-muted-foreground">Atualizado em {ATUALIZADO_EM}.</p>
          {children}
        </article>
        </div>
      </main>
      <div className="p-2 lg:p-4">
        <div className="dark painel bg-noite">
          <Rodape />
        </div>
      </div>
    </>
  );
}
