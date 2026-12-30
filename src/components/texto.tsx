const INTEIROS = /(start-stop|\(\d{2}\) [\d-]+|\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2})/;

/** Sem palavra sozinha na última linha (amarra as duas últimas) e sem quebrar "start-stop", telefone e CNPJ no meio. */
export function Texto({ children }: { children: string }) {
  const palavras = children.replace("Ponta Grossa", "Ponta\u00a0Grossa").split(" ");
  const fim = palavras.slice(-2).join("\u00a0");
  const texto = palavras.length > 2 && fim.length < 18 ? [...palavras.slice(0, -2), fim].join(" ") : palavras.join(" ");
  return texto.split(INTEIROS).map((t, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {t}
      </span>
    ) : (
      t
    ),
  );
}
