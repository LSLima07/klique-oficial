import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/hooks/use-reveal";
import { Button } from "@/components/ui/button";
import { SquiggleText } from "./squiggle-text";
import toysPreview from "@/assets/toys-preview.webp.asset.json";
import ultraPreview from "@/assets/ultra-site-preview.webp.asset.json";
import marinaPreview from "@/assets/marina-preview.webp.asset.json";

const pillars = [
  { title: "Presença Digital", text: "Sua marca e seu catálogo abertos 24 horas no celular do cliente.", name: "Brinquedos & Cia", image: toysPreview.url },
  { title: "Vendas no WhatsApp", text: "O cliente escolhe, monta o pedido e envia tudo organizado na sua conversa.", name: "Ultra Shake", image: ultraPreview.url },
  { title: "Autonomia Total", text: "Seu catálogo e seus contatos em um só lugar, sem comissão sobre as vendas.", name: "Marina Vitória Confeitaria", image: marinaPreview.url },
] as const;

export function PhoneScrollytelling() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset['pillar']));
      }
    }, { rootMargin: "-30% 0px -40% 0px", threshold: 0 });
    refs.current.forEach((element) => { if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="demonstracao" className="border-y border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-foreground sm:text-5xl">Seu negócio <SquiggleText>vendendo</SquiggleText> no celular do cliente.</h2>
        </Reveal>
        <div className="mt-14 grid items-start gap-12 md:grid-cols-[1.05fr_.95fr]">
          <div>
            {pillars.map((pillar, index) => (
              <div key={pillar.title} ref={(element) => { refs.current[index] = element; }} data-pillar={index} className="border-t border-border py-8 md:flex md:min-h-[48vh] md:flex-col md:justify-center">
                <Button variant="ghost" aria-pressed={active === index} onClick={() => setActive(index)} className="h-auto min-h-11 justify-start gap-5 whitespace-normal p-0 text-left hover:bg-transparent">
                  <span className="font-display text-4xl font-extrabold text-coral-ink">0{index + 1}</span>
                  <span className="font-display text-2xl font-extrabold text-foreground">{pillar.title}</span>
                </Button>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">{pillar.text}</p>
                <p className="mt-3 text-xs font-semibold text-muted-foreground">{pillar.name}</p>
              </div>
            ))}
          </div>
          <div className="order-first mx-auto w-full max-w-[310px] md:sticky md:top-28 md:order-last">
            <div className="relative aspect-[9/17] overflow-hidden rounded-[2rem] border-[3px] border-navy bg-card p-1.5 shadow-soft">
              {pillars.map((pillar, index) => (
                <div key={pillar.title} aria-hidden={active !== index} className={`absolute inset-1.5 overflow-hidden rounded-[1.5rem] transition-[transform,opacity] duration-300 motion-reduce:transition-none ${active === index ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>
                  <img src={pillar.image} alt={`Site de ${pillar.name}`} loading="lazy" decoding="async" width={900} height={1500} className="h-full w-full object-cover object-top" />
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs font-semibold text-muted-foreground">{pillars[active]?.name}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
