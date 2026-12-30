import { GlassCard, type GlassCardProps } from "@/components/liquid-glass";

const NOITE = "#070a30";
const OPTICA = { tintColor: NOITE, borderColor: "#ffffff", borderAlpha: 0.34, dark: { tintColor: NOITE, borderAlpha: 0.34 } };

/** O vidro da casa: refrata a foto e puxa para o marinho, então o texto branco lê igual sobre foto clara ou escura. */
export function Vidro({ tint = 0.62, blur = 7, className = "", ...resto }: Omit<GlassCardProps, "optics" | "surface">) {
  return <GlassCard surface="liquid" tint={tint} blur={blur} optics={OPTICA} className={`vidro ${className}`} {...resto} />;
}
