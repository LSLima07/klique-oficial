import { Check, Lightbulb, MessageCircle, Server } from "lucide-react";
import { PLANS, OPTIONAL_SUPPORT_MONTHLY, formatBRL, getPlanWhatsappUrl } from "@/lib/plans";
import { Reveal } from "@/hooks/use-reveal";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/spotlight-card";
import { SquiggleText } from "@/components/squiggle-text";

export function Pricing() {
  return (
    <section id="orcamento" aria-labelledby="planos-title" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal stagger className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral-ink">Taxa única</p>
          <h2 id="planos-title" className="mt-4 text-balance font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            Sua presença digital. Sem <SquiggleText>mensalidade</SquiggleText> obrigatória.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">Para o comércio local e para quem quer colocar ideias e serviços na internet.</p>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-[3fr_2fr]">
          {PLANS.map((plan, index) => {
            const dark = plan.id === "vitrine";
            return (
              <Reveal key={plan.id} as="article" aria-labelledby={`plano-${plan.id}`} delay={index * 100} className="relative h-full min-w-0">
                {plan.highlight && (
                  <span className="absolute -top-3 left-6 z-20 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-coral">Mais escolhido</span>
                )}
                <SpotlightCard className={`h-full rounded-3xl p-7 sm:p-8 ${dark ? "border-navy bg-navy text-ivory" : "border-border bg-background"}`}>
                  <div className="flex h-full min-w-0 flex-col">
                    <p className={`text-xs font-bold uppercase tracking-[0.18em] ${dark ? "text-primary" : "text-coral-ink"}`}>{plan.forWho}</p>
                    <h3 id={`plano-${plan.id}`} className={`mt-3 font-display text-2xl font-extrabold tracking-tight ${dark ? "text-ivory" : "text-foreground"}`}>Plano {plan.name}</h3>
                    <p className={`mt-7 font-display font-extrabold tracking-tight ${dark ? "text-5xl text-ivory sm:text-6xl" : "text-4xl text-foreground"}`}>{formatBRL(plan.setup)}</p>
                    <p className={`mt-2 text-sm ${dark ? "text-ivory/70" : "text-muted-foreground"}`}>
                      Taxa única{plan.installments ? ` ou ${plan.installments.count}x de ${formatBRL(plan.installments.amount)}` : ""}
                    </p>
                    {plan.id === "vitrine" && plan.salesCommissionPercent === 0 && (
                      <p className="mt-5 flex gap-2 text-sm font-semibold leading-relaxed text-primary">
                        <Lightbulb aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                        <span>Menos de R$ 0,42 por dia no primeiro ano • Sem taxas sobre suas vendas.</span>
                      </p>
                    )}
                    <ul className={`mt-7 flex-1 space-y-3 text-sm ${dark ? "text-ivory/85" : "text-foreground"}`}>
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex gap-2">
                          <Check aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${dark ? "text-primary" : "text-coral-ink"}`} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button asChild variant={dark ? "default" : "outline"} className={`group/btn mt-8 h-auto min-h-12 w-full whitespace-normal rounded-full px-4 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5 active:scale-95 motion-reduce:transition-none ${dark ? "kq-shimmer shadow-coral" : "bg-background hover:border-primary"}`}>
                      <a href={getPlanWhatsappUrl(plan)} target="_blank" rel="noopener noreferrer">
                        <MessageCircle aria-hidden="true" className="size-4 transition-transform duration-200 group-hover/btn:-rotate-6" />
                        Quero o plano {plan.name}
                      </a>
                    </Button>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={180}>
          <p className="mx-auto mt-8 flex max-w-3xl items-start justify-center gap-2 text-center text-sm leading-relaxed text-muted-foreground">
            <Server aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-whatsapp" />
            <span>Hospedagem inclusa. Suporte e alterações sob demanda ou mensalidades opcionais a partir de R$ {OPTIONAL_SUPPORT_MONTHLY}/mês.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
