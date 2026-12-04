import { useEffect, useId, useState, type CSSProperties, type ReactNode } from "react";
import { Reveal, useReveal } from "@/hooks/use-reveal";
import { SquiggleText } from "@/components/squiggle-text";
import {
  APP_FEE_PERCENT,
  AVERAGE_TICKET,
  DEFAULT_DAILY_ORDERS,
  MINUTES_SAVED_PER_ORDER,
  ORDERS_MAX,
  ORDERS_MIN,
  formatBRL,
  formatMinutes,
  getConversionEstimate,
} from "@/lib/conversion";

function Counter({
  to,
  active,
  format,
  className = "",
}: {
  to: number;
  active: boolean;
  format: (value: number) => string;
  className?: string;
}) {
  // O valor final é o estado inicial e também o HTML renderizado no servidor.
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }

    const initial = to === 0 ? 0 : to * 0.65;
    const start = performance.now();
    let raf = 0;
    setValue(initial);
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 900, 1);
      setValue(initial + (to - initial) * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, to]);

  return <span className={`tabular-nums ${className}`}>{format(value)}</span>;
}

function Fill({
  percent,
  active,
  className,
  from = "left",
  delay = 0,
}: {
  percent: number;
  active: boolean;
  className: string;
  from?: "left" | "right";
  delay?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-y-0 ${from === "left" ? "left-0 origin-left" : "right-0 origin-right"} rounded-full transition-transform duration-1000 ease-out ${className}`}
      style={{
        width: `${Math.max(percent, 1.5)}%`,
        transform: `scaleX(${active ? 1 : 0})`,
        transitionDelay: `${delay}ms`,
      }}
    />
  );
}

function ChartRow({
  label,
  value,
  active,
  children,
  delay = 0,
}: {
  label: string;
  value: ReactNode;
  active: boolean;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <div
      className="kq-slide"
      data-active={active}
      style={{ "--kq-sx": "-20px", transitionDelay: `${delay}ms` } as CSSProperties}
    >
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="text-sm font-semibold text-ivory/75">{label}</span>
        <span className="font-display text-xl font-extrabold text-ivory sm:text-2xl">{value}</span>
      </div>
      <div className="relative h-3 w-full overflow-hidden rounded-full bg-ivory/15">{children}</div>
    </div>
  );
}

function TimeChart() {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.3 });
  return (
    <article ref={ref} className="rounded-3xl border border-ivory/15 bg-ivory/[0.04] p-6 sm:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Tempo de atendimento</p>
      <h3 className="mt-3 font-display text-2xl font-extrabold text-ivory">Menos conversa repetida, mais pedido pronto.</h3>
      <div className="mt-8 space-y-7">
        <ChartRow
          label="Mandando fotos soltas"
          active={visible}
          value={<Counter to={150} active={visible} format={(value) => `${formatMinutes(value)}/dia`} />}
        >
          <Fill percent={100} active={visible} className="bg-ivory/35" />
        </ChartRow>
        <ChartRow
          label="Com pedido pronto no WhatsApp"
          active={visible}
          delay={150}
          value={<span className="text-primary">0 min/dia</span>}
        >
          <Fill percent={0} active={visible} className="bg-primary" delay={150} />
        </ChartRow>
      </div>
      <p className="mt-7 text-sm leading-relaxed text-ivory/65">2h30/dia antes; 0 min/dia organizando pedidos depois.</p>
    </article>
  );
}

function MarginChart() {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.3 });
  return (
    <article ref={ref} className="rounded-3xl border border-ivory/15 bg-ivory/[0.04] p-6 sm:p-8 lg:mt-16">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Margem preservada</p>
      <h3 className="mt-3 font-display text-2xl font-extrabold text-ivory">Sua venda não paga comissão.</h3>
      <div className="mt-8 space-y-7">
        <ChartRow
          label="Com a Klique"
          active={visible}
          value={<Counter to={100} active={visible} format={(value) => `${Math.round(value)}% do lucro é seu`} className="text-primary" />}
        >
          <Fill percent={100} active={visible} className="bg-primary" />
        </ChartRow>
        <ChartRow
          label="Nos aplicativos"
          active={visible}
          delay={150}
          value={<Counter to={27} active={visible} format={(value) => `até ${Math.round(value)}% de taxa`} />}
        >
          <Fill percent={27} active={visible} className="bg-ivory" from="right" delay={150} />
          <span aria-hidden="true" className="absolute inset-y-0 right-[27%] w-1 bg-primary" />
        </ChartRow>
      </div>
      <p className="mt-7 text-sm leading-relaxed text-ivory/65">Na Klique, 100% do valor do pedido continua com você.</p>
    </article>
  );
}

function SavingsCalculator() {
  const id = useId();
  const [orders, setOrders] = useState(DEFAULT_DAILY_ORDERS);
  const estimate = getConversionEstimate(orders);

  return (
    <div className="mt-8 rounded-3xl border border-ivory/20 bg-ivory/[0.06] p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div>
          <label htmlFor={id} className="font-display text-xl font-extrabold text-ivory">
            Quantos pedidos por dia você recebe?
          </label>
          <div className="mt-5 flex items-center gap-4">
            <input
              id={id}
              type="range"
              min={ORDERS_MIN}
              max={ORDERS_MAX}
              step={1}
              value={orders}
              onChange={(event) => setOrders(Number(event.target.value))}
              aria-valuetext={`${orders} pedidos por dia`}
              className="h-11 min-w-0 flex-1 cursor-pointer accent-primary"
            />
            <output htmlFor={id} className="min-w-20 rounded-2xl bg-primary px-3 py-2 text-center font-display text-xl font-extrabold text-primary-foreground">
              {orders}
            </output>
          </div>
          <div className="flex justify-between text-xs text-ivory/60"><span>{ORDERS_MIN}</span><span>{ORDERS_MAX}</span></div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2" aria-live="polite">
          <div className="border-l-2 border-primary pl-4">
            <p className="text-sm text-ivory/65">Tempo economizado por dia</p>
            <p className="mt-1 font-display text-3xl font-extrabold text-ivory">{formatMinutes(estimate.minutesSaved)}</p>
            <p className="mt-2 text-xs leading-relaxed text-ivory/60">{estimate.orders} pedidos × {MINUTES_SAVED_PER_ORDER} min = {estimate.minutesSaved} min.</p>
          </div>
          <div className="border-l-2 border-primary pl-4">
            <p className="text-sm text-ivory/65">Taxa de app evitada por dia</p>
            <p className="mt-1 font-display text-3xl font-extrabold text-ivory">{formatBRL(estimate.appFeesAvoided)}</p>
            <p className="mt-2 text-xs leading-relaxed text-ivory/60">{estimate.orders} × {formatBRL(AVERAGE_TICKET)} × {APP_FEE_PERCENT}% = {formatBRL(estimate.appFeesAvoided)}.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ConversionCharts() {
  return (
    <section id="antes-depois" className="bg-navy py-20 text-ivory sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal stagger className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Antes e depois</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ivory sm:text-5xl">
            Mais tempo. <SquiggleText>Mais margem.</SquiggleText>
          </h2>
          <p className="mt-4 text-base text-ivory/70 sm:text-lg">O pedido chega organizado e a venda não paga pedágio.</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <TimeChart />
          <MarginChart />
        </div>
        <SavingsCalculator />
        <p className="mt-5 text-xs text-ivory/60">Estimativa baseada em lojas locais. Resultados variam.</p>
      </div>
    </section>
  );
}
