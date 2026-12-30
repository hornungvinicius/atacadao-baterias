import { cn } from "@/lib/utils";

/** Título com a quebra escolhida na copy. Cada linha é um bloco: nunca sobra palavra solta. */
export function Titulo({ linhas, destaque, className, as: Tag = "h2" }: { linhas: readonly string[]; destaque?: number; className?: string; as?: "h1" | "h2" }) {
  return (
    <Tag className={cn(Tag === "h1" ? "t-hero" : "t-titulo", className)}>
      {linhas.map((l, i) => (
        <span key={l} className={cn("block lg:whitespace-nowrap", i === destaque && "text-ambar")}>
          {l}{" "}
        </span>
      ))}
    </Tag>
  );
}
