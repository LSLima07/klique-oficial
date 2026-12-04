import { DELIVERY_MAX_DAYS } from "@/lib/plans";
import { useReveal } from "@/hooks/use-reveal";

const steps = [
  { number: "01", title: "Manda seus produtos no WhatsApp", offset: "md:pt-0" },
  { number: "02", title: `A Klique monta tudo em até ${DELIVERY_MAX_DAYS} dias úteis`, offset: "md:pt-20" },
  { number: "03", title: "O pedido chega pronto no seu WhatsApp", offset: "md:pt-8" },
];

export function HowItWorks() {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.25 });

  return (
    <section aria-labelledby="como-funciona-title" className="border-t border-border bg-background py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-6xl px-6" data-visible={visible}>
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral-ink">Sem manual. Sem complicação.</p>
          <h2 id="como-funciona-title" className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-5xl">
            Do seu jeito para a internet em três passos.
          </h2>
        </div>

        <div className="relative mt-14 md:mt-20">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-14 hidden h-36 w-full md:block"
            viewBox="0 0 1000 160"
            preserveAspectRatio="none"
          >
            <path
              d="M35 58 C 210 10, 300 150, 485 105 S 760 25, 965 80"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2"
              strokeDasharray="7 10"
              pathLength="1"
              className="kq-timeline-line"
              data-active={visible}
            />
          </svg>

          <ol className="relative grid gap-12 md:grid-cols-[1fr_1.15fr_.85fr] md:gap-10">
            {steps.map((step) => (
              <li key={step.number} className={`min-w-0 ${step.offset}`}>
                <span aria-hidden="true" className="block font-display text-[120px] font-extrabold leading-[.8] tracking-[-0.08em] text-primary">
                  {step.number}
                </span>
                <span className="sr-only">Passo {step.number}</span>
                <h3 className="mt-8 max-w-xs font-display text-xl font-extrabold leading-snug text-foreground md:mt-12">
                  {step.title}
                </h3>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
