"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

let lenis: Lenis | null = null;

/** Rola até a seção sem deixar #secao no endereço. A folga do topo vem do scroll-padding (globals.css). */
function irPara(id: string) {
  const alvo = document.getElementById(id);
  if (!alvo) return false;
  if (lenis) lenis.scrollTo(alvo, { duration: 1.4 });
  else alvo.scrollIntoView();
  alvo.setAttribute("tabindex", "-1");
  alvo.focus({ preventScroll: true });
  return true;
}

export function Movimento() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      lenis = new Lenis({ lerp: 0.09, prevent: (el) => el.closest("dialog, [role=dialog], [role=listbox]") !== null });
      const quadro = (t: number) => lenis?.raf(t * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(quadro);
      gsap.ticker.lagSmoothing(0);

      // Entradas: só o que ainda está abaixo da dobra some para depois surgir. Só opacidade: escondido de verdade, o teclado e o leitor de tela pulariam a página.
      const abaixo = (el: Element) => el.getBoundingClientRect().top > innerHeight;
      gsap.utils.toArray<HTMLElement>("[data-surge]").filter(abaixo).forEach((el) => {
        gsap.from(el, { opacity: 0, y: 36, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 86%", once: true } });
      });
      // Cartões de veículo: um de cada vez, na ordem de leitura.
      gsap.utils.toArray<HTMLElement>("[data-surge-grupo]").forEach((g) => {
        const itens = gsap.utils.toArray<HTMLElement>(g.children).filter(abaixo);
        gsap.set(itens, { opacity: 0, y: 48 });
        ScrollTrigger.batch(itens, {
          start: "top 88%",
          once: true,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.16, ease: "power3.out" }),
        });
      });

      return () => {
        gsap.ticker.remove(quadro);
        lenis?.destroy();
        lenis = null;
      };
    });

    // A bateria carrega: cada passo é uma célula, preenchida em ordem pela rolagem.
    mm.add("(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-passos]", start: "center center", end: "+=1800", pin: true, scrub: 1.2, anticipatePin: 1 } });
      tl.from("[data-carga]", { scaleX: 0, duration: 1, stagger: 1, ease: "none" })
        .from("[data-polo]", { backgroundColor: "#00054a", duration: 0.25, ease: "none" })
        .to({}, { duration: 0.5 });
    });
    mm.add("(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-carga]").forEach((el) => {
        gsap.from(el, { scaleX: 0, transformOrigin: "left", ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "top 38%", scrub: 1 } });
      });
    });

    // O carro chega mais perto conforme a página desce.
    mm.add("(min-width: 64rem) and (prefers-reduced-motion: no-preference)", () => {
      gsap.to("[data-hero-foto]", { scale: 1.09, xPercent: -2, transformOrigin: "80% 60%", ease: "none", scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: 1 } });
    });
  });

  useEffect(() => {
    const limpa = () => history.replaceState(history.state, "", location.pathname + location.search);
    const aoClicar = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>('a[href^="/#"]');
      if (link && irPara(link.hash.slice(1))) e.preventDefault();
    };
    document.addEventListener("click", aoClicar, true);
    // Quem chega de outra página com /#secao vê a seção e fica com o endereço limpo.
    const id = location.hash.slice(1);
    const t = id && id !== "cookies" ? setTimeout(() => irPara(id) && limpa(), 300) : undefined;
    return () => {
      document.removeEventListener("click", aoClicar, true);
      clearTimeout(t);
    };
  }, []);

  return null;
}
