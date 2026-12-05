import { useEffect, useId, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, Check, MessageCircle, Plus, Rocket, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  HERO_SEGMENTS,
  getHeroSegment,
  getHeroWhatsappUrl,
  type HeroSegmentId,
} from "@/lib/hero-segments";
import { Reveal } from "@/hooks/use-reveal";
import { SquiggleText } from "@/components/squiggle-text";
import shakeImage from "@/assets/shakes-preview.webp.asset.json";
import toysImage from "@/assets/toys-preview.webp.asset.json";

const AUTOPLAY_MS = 5000;

const money = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

type NicheQuickSelectorProps = {
  selectedSegment: HeroSegmentId;
  onSelect: (segment: HeroSegmentId) => void;
  previewId: string;
};

export function NicheQuickSelector({ selectedSegment, onSelect, previewId }: NicheQuickSelectorProps) {
  function handleSelect(id: HeroSegmentId) {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate?.(10);
    onSelect(id);
  }

  return (
    <fieldset className="w-full min-w-0 border-0 p-0">
      <legend className="mb-3 w-full text-center text-sm font-semibold text-muted-foreground md:text-left">
        Qual é o seu negócio?
      </legend>
      <div className="grid grid-cols-2 gap-2">
        {HERO_SEGMENTS.map((segment) => {
          const selected = segment.id === selectedSegment;
          return (
            <Button
              key={segment.id}
              type="button"
              variant="outline"
              aria-pressed={selected}
              aria-controls={previewId}
              onClick={() => handleSelect(segment.id)}
              className="h-auto min-h-12 min-w-0 gap-1.5 rounded-2xl border-border bg-card px-3 py-3 text-xs text-foreground shadow-none transition-transform duration-150 active:scale-95 hover:border-primary hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-coral-ink motion-reduce:active:scale-100 sm:text-sm lg:justify-start"
            >
              <Check aria-hidden="true" className={selected ? "size-4 text-coral-ink" : "invisible size-4"} />
              <span className="whitespace-normal text-left leading-snug">{segment.label}</span>
            </Button>
          );
        })}
      </div>
    </fieldset>
  );
}

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[320px] rounded-[2.25rem] border-[3px] border-navy bg-navy p-1.5 shadow-soft">
      <div className="relative h-[560px] overflow-hidden rounded-[1.75rem] bg-card text-foreground sm:h-[590px]">
        <div className="flex h-7 items-center justify-between border-b border-border/60 px-4 text-[10px] font-semibold text-muted-foreground">
          <span>9:41</span>
          <span aria-hidden="true">● ● ●</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function PreviewMessage({ text, show = true }: { text: string; show?: boolean }) {
  if (!show) return null;
  return (
    <div className="mx-3 mt-3 flex animate-in items-start gap-2 rounded-2xl rounded-bl-sm bg-accent p-3 text-[11px] leading-relaxed text-foreground fade-in slide-in-from-bottom-2 duration-[250ms] motion-reduce:animate-none">
      <MessageCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-whatsapp" />
      <p>{text}</p>
    </div>
  );
}

function MockButton({ children, onClick, pressed, label }: { children: ReactNode; onClick?: () => void; pressed?: boolean; label?: string }) {
  return (
    <Button
      type="button"
      variant="ghost"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      className="mock-action min-h-11 rounded-xl px-3 text-xs font-bold transition-transform duration-150 active:scale-95 focus-visible:ring-2 motion-reduce:transition-none"
    >
      {children}
    </Button>
  );
}

function DeliveryPreview() {
  const [count, setCount] = useState(0);
  const total = count * 25;
  const message = `Olá! Quero ${count} Ultra ${count === 1 ? "Shake" : "Shakes"} de Napolitano com Nutella para entrega. Total: ${money(total)}`;
  const items = ["Napolitano com Nutella", "Napolitano com morango"];

  return (
    <div>
      <div className="px-4 pb-3 pt-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: "var(--mock-accent)" }}>Ultra Shake • Angatuba</p>
        <h2 className="mt-1 font-display text-xl font-extrabold">Seu shake, do seu jeito.</h2>
      </div>
      <div className="space-y-2 px-3">
        {items.map((item) => (
          <div key={item} className="flex items-center gap-3 rounded-2xl border border-border bg-background p-3">
            <img src={shakeImage.url} alt="" loading="lazy" width={44} height={56} className="h-14 w-11 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold leading-snug">{item}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">500 ml • R$ 25,00</p>
            </div>
            <Button
              variant="ghost"
              type="button"
              onClick={() => setCount((value) => value + 1)}
              aria-label={`Adicionar ${item}`}
              className="grid size-11 shrink-0 place-items-center rounded-full text-mock-foreground transition-transform active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              data-mock-action="true"
            >
              <Plus aria-hidden="true" className="size-5" />
            </Button>
          </div>
        ))}
      </div>
      {count > 0 && (
        <div className="mx-3 mt-3 flex animate-in items-center justify-between rounded-2xl bg-navy px-4 py-3 text-ivory slide-in-from-bottom-3 fade-in duration-[250ms] motion-reduce:animate-none">
          <span className="flex items-center gap-2 text-xs font-semibold"><ShoppingBag aria-hidden="true" className="size-4" />{count} {count === 1 ? "item" : "itens"}</span>
          <strong className="text-sm tabular-nums">{money(total)}</strong>
        </div>
      )}
      <PreviewMessage text={message} show={count > 0} />
    </div>
  );
}

function ProductsPreview() {
  const [size, setSize] = useState("M");
  return (
    <div>
      <div className="px-4 pb-3 pt-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: "var(--mock-accent)" }}>Loja & Cia</p>
        <h2 className="mt-1 font-display text-xl font-extrabold">Escolha sem sair do WhatsApp.</h2>
      </div>
      <ul className="grid grid-cols-3 gap-2 px-3">
        {["Fralda Huggies", "Kit presente", "Carrinho"].map((product, index) => (
          <li key={product} className="rounded-xl border border-border bg-background p-2 text-center">
            <img src={toysImage.url} alt="" loading="lazy" width={72} height={56} className="h-14 w-full rounded-lg object-cover" />
            <p className="mt-2 text-[10px] font-bold leading-tight">{product}</p>
            <p className="mt-1 text-[10px] text-muted-foreground">R$ {["89,90", "59,90", "79,90"][index]}</p>
          </li>
        ))}
      </ul>
      <fieldset className="mt-4 px-3">
        <legend className="text-xs font-bold">Tamanho da fralda</legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {["P", "M", "G"].map((option) => (
            <MockButton key={option} pressed={size === option} onClick={() => setSize(option)}>{option}</MockButton>
          ))}
        </div>
      </fieldset>
      <PreviewMessage text={`Olá! Quero 1 pacote de fralda Huggies ${size}. Tem pronta entrega?`} />
    </div>
  );
}

function ServicesPreview() {
  const [period, setPeriod] = useState("tarde");
  const [service, setService] = useState("sobrancelha");
  return (
    <div>
      <div className="px-4 pb-3 pt-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: "var(--mock-accent)" }}>Graciella Silva</p>
        <h2 className="mt-1 font-display text-xl font-extrabold">Seu horário, sem espera.</h2>
      </div>
      <div className="grid grid-cols-2 gap-2 px-3">
        {["manhã", "tarde"].map((option) => (
          <MockButton key={option} pressed={period === option} onClick={() => setPeriod(option)}>{option === "manhã" ? "Manhã" : "Tarde"}</MockButton>
        ))}
      </div>
      <div className="mt-3 space-y-2 px-3">
        {["sobrancelha", "escova", "manicure"].map((option) => (
          <Button
            variant="ghost"
            key={option}
            type="button"
            aria-pressed={service === option}
            onClick={() => setService(option)}
            className="flex min-h-11 w-full items-center justify-between rounded-xl border border-border bg-background px-3 text-left text-xs font-semibold capitalize aria-pressed:border-primary aria-pressed:bg-accent"
          >
            {option}<Check aria-hidden="true" className={service === option ? "size-4 text-coral-ink" : "invisible size-4"} />
          </Button>
        ))}
      </div>
      <PreviewMessage text={`Olá! Quero agendar ${service} para quinta à ${period}.`} />
    </div>
  );
}

function BlogPreview() {
  const [contacted, setContacted] = useState(false);
  return (
    <div>
      <div className="px-4 pb-4 pt-5 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: "var(--mock-accent)" }}>Marina escreve</p>
        <h2 className="mt-1 font-display text-2xl font-extrabold">Ideias para uma vida mais leve.</h2>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Textos, projetos e notas sobre criatividade.</p>
      </div>
      <div className="space-y-2 px-3">
        {["Como organizar sua rotina criativa", "Um guia simples para começar"].map((article, index) => (
          <article key={article} className="rounded-2xl border border-border bg-background p-3">
            <p className="text-[10px] font-semibold text-muted-foreground">ARTIGO 0{index + 1} • 4 MIN</p>
            <h3 className="mt-1 text-xs font-bold leading-snug">{article}</h3>
          </article>
        ))}
      </div>
      <div className="mx-3 mt-3">
        <MockButton onClick={() => setContacted(true)}>Falar comigo</MockButton>
      </div>
      <PreviewMessage text="Olá! Vi seu site e quero um orçamento." show={contacted} />
    </div>
  );
}

function LiveStorefrontPreview({ segment, previewId }: { segment: HeroSegmentId; previewId: string }) {
  const current = getHeroSegment(segment);
  return (
    <div
      style={{ "--mock-accent": current.accent } as CSSProperties}
      className="relative"
    >
      <PhoneFrame>
        <div id={previewId} key={segment} aria-label={`Demonstração: ${current.label}`} className="animate-in fade-in slide-in-from-bottom-2 duration-[250ms] motion-reduce:animate-none">
          {segment === "delivery" && <DeliveryPreview />}
          {segment === "lojas" && <ProductsPreview />}
          {segment === "servicos" && <ServicesPreview />}
          {segment === "blogs" && <BlogPreview />}
        </div>
      </PhoneFrame>
    </div>
  );
}

export function Hero() {
  const [selectedSegment, setSelectedSegment] = useState<HeroSegmentId>("delivery");
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const id = useId();
  const previewId = `${id}-preview`;
  const headingId = `${id}-heading`;

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setSelectedSegment((current) => {
        const index = HERO_SEGMENTS.findIndex((segment) => segment.id === current);
        return HERO_SEGMENTS[(index + 1) % HERO_SEGMENTS.length]?.id ?? "delivery";
      });
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const selectSegment = (segment: HeroSegmentId) => {
    setPaused(true);
    setSelectedSegment(segment);
  };

  return (
    <section
      aria-labelledby={headingId}
      onPointerDownCapture={(event) => { if (!(event.target instanceof Element && event.target.closest('[data-playback]'))) setPaused(true); }}
      onFocusCapture={(event) => { if (!(event.target instanceof Element && event.target.closest('[data-playback]'))) setPaused(true); }}
      className="relative isolate overflow-hidden bg-background text-foreground"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-14 pt-24 sm:px-6 md:grid-cols-[1.15fr_.85fr] md:gap-10 lg:gap-16 lg:pb-16">
        <div className="min-w-0 text-center md:text-left">
          <h1
            id={headingId}
            className="text-balance font-display text-4xl font-extrabold leading-[1.08] tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-700 motion-reduce:animate-none sm:text-5xl lg:text-[3.45rem]"
          >
            O estoque ou cardápio da sua loja direto no{" "}
            <span className="text-coral-ink"><SquiggleText>WhatsApp</SquiggleText> do seu cliente.</span>{" "}
            Sem complicação.
          </h1>

          <Reveal as="p" delay={100} className="mt-5 text-sm font-semibold leading-relaxed text-coral-ink sm:text-base">
            Seu negócio no celular do cliente, a um klique de vender.
          </Reveal>

          <Reveal as="p" delay={180} className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
            Criamos sua vitrine em até 5 dias úteis, organizamos seus produtos e deixamos cada pedido pronto para você só responder.
          </Reveal>

          <Reveal delay={260} className="mx-auto mt-8 w-full max-w-xl md:mx-0 lg:max-w-none">
            <NicheQuickSelector selectedSegment={selectedSegment} onSelect={selectSegment} previewId={previewId} />
          </Reveal>

          <Reveal delay={340} className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Button asChild size="lg" className="kq-shimmer h-auto min-h-14 w-full max-w-sm whitespace-normal rounded-full px-6 py-4 text-base font-extrabold shadow-coral transition-transform active:scale-95 sm:w-auto">
              <a href={getHeroWhatsappUrl(selectedSegment)} target="_blank" rel="noopener noreferrer">
                <Rocket aria-hidden="true" className="size-5" />
                Criar Minha Vitrine Virtual
                <ArrowRight aria-hidden="true" className="size-5" />
              </a>
            </Button>
          </Reveal>
        </div>

        <Reveal from="right" delay={180} className="min-w-0">
          <LiveStorefrontPreview segment={selectedSegment} previewId={previewId} />
          <div className="mx-auto mt-4 flex max-w-[320px] items-center justify-between gap-3">
            <p className="text-xs font-semibold text-muted-foreground">{getHeroSegment(selectedSegment).label}</p>
            <Button
              variant="outline"
              data-playback="true"
              disabled={reducedMotion}
              type="button"
              onClick={() => setPaused((value) => !value)}
              className="min-h-11 shrink-0 rounded-full border border-border px-3 text-xs font-semibold text-foreground transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {reducedMotion ? "Manual" : paused ? "Retomar" : "Pausar"}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
