import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";
import { Button } from "@/components/ui/button";
import { SquiggleText } from "@/components/squiggle-text";
import { buildWhatsappUrl } from "@/lib/whatsapp";
import ultraPreview from "@/assets/ultra-site-preview.webp.asset.json";

type ProjectId = "ultra" | "gelmaq" | "graciella" | "boy";

type Project = {
  id: ProjectId;
  name: string;
  status: string;
  description: string;
  highlight: string;
  url?: string;
  layout: string;
  theme: string;
};

const projects: Project[] = [
  {
    id: "ultra",
    name: "Ultra Shake",
    status: "No ar • Angatuba",
    description: "Cardápio de delivery direto ao ponto, sem etapas escondidas.",
    highlight: "Pedido com adicionais calculado sozinho e enviado ao WhatsApp.",
    url: "https://ultra-shake-a-a.vercel.app",
    layout: "min-h-[500px] md:col-span-7 md:row-span-2",
    theme: "bg-project-ultra text-ivory",
  },
  {
    id: "gelmaq",
    name: "GELMAQ Refrigeração",
    status: "Prévia • Angatuba",
    description: "Refrigeração com atendimento guiado.",
    highlight: "Diagnóstico em 3 toques que vira mensagem pronta para o técnico.",
    layout: "min-h-[330px] md:col-span-5",
    theme: "bg-project-gelmaq text-ivory",
  },
  {
    id: "graciella",
    name: "Espaço Graciella Silva",
    status: "Em desenvolvimento",
    description: "Beleza e cuidado em uma agenda simples.",
    highlight: "Agendamento de atendimento direto pelo WhatsApp.",
    layout: "min-h-[330px] md:col-span-5",
    theme: "bg-project-graciella text-ivory",
  },
  {
    id: "boy",
    name: "Loja do Boy",
    status: "Em desenvolvimento",
    description: "Comércio local com apresentação moderna.",
    highlight: "Vitrine de bebidas e importados.",
    layout: "min-h-[270px] md:col-span-12 md:min-h-[240px]",
    theme: "bg-project-boy text-ivory",
  },
];

const additionalProjects = [
  {
    name: "Brinquedos & Cia",
    description: "Catálogo com busca e filtros por idade.",
    url: "https://brinquedos-cia.vercel.app",
  },
  {
    name: "Confeitaria Marina Vitória",
    description: "Doces, bolos e encomendas pelo WhatsApp.",
    url: "https://marina-vit-ria-confeitaria.vercel.app/",
  },
];

function ProjectMockup({ id }: { id: ProjectId }) {
  const horizontal = id === "boy";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -bottom-8 -right-5 overflow-hidden rounded-t-2xl border border-ivory/25 bg-card text-navy shadow-soft transition-transform duration-300 ease-out group-hover:-translate-y-3 motion-reduce:transition-none ${
        horizontal ? "h-40 w-[72%] md:-right-2 md:h-48 md:w-[43%]" : id === "ultra" ? "h-72 w-[90%] md:h-[430px] md:w-[94%]" : "h-40 w-[75%]"
      }`}
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-border px-3">
        <span className="size-1.5 rounded-full bg-primary" />
        <span className="size-1.5 rounded-full bg-border" />
        <span className="size-1.5 rounded-full bg-border" />
      </div>
      {id === "ultra" && (
        <img src={ultraPreview.url} alt="" loading="lazy" width={1100} height={800} className="h-full w-full object-cover object-top" />
      )}
      {id === "gelmaq" && (
        <div className="p-4">
          <p className="text-xs font-extrabold text-project-gelmaq">GELMAQ</p>
          <p className="mt-1 text-[10px] font-semibold">Qual equipamento precisa de cuidado?</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["Geladeira", "Freezer", "Ar-condicionado"].map((item) => <div key={item} className="grid h-12 place-items-center rounded-lg bg-project-ice p-1 text-center text-[8px] font-semibold">{item}</div>)}
          </div>
          <div className="mt-3 h-7 w-28 rounded-full bg-project-gelmaq" />
        </div>
      )}
      {id === "graciella" && (
        <div className="p-4">
          <p className="text-xs font-extrabold text-project-graciella">Graciella Silva</p>
          <p className="mt-1 text-[10px]">Um momento só seu.</p>
          <div className="mt-3 flex gap-2"><div className="flex h-8 flex-1 items-center justify-center rounded-lg bg-surface text-[10px]">Manhã</div><div className="flex h-8 flex-1 items-center justify-center rounded-lg bg-project-graciella text-[10px] text-ivory">Tarde</div></div>
        </div>
      )}
      {id === "boy" && (
        <div className="p-4">
          <div className="flex items-center justify-between"><p className="text-xs font-extrabold">Loja do Boy</p><span className="rounded-full bg-primary px-2 py-1 text-[9px]">WhatsApp</span></div>
          <div className="mt-4 grid grid-cols-3 gap-2">{["Bebidas", "Importados", "Ofertas"].map((item) => <div key={item} className="grid h-20 place-items-center rounded-lg bg-surface text-[10px] font-bold">{item}</div>)}</div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const href = project.url ?? buildWhatsappUrl(`Olá, Klique! Vi a prévia de ${project.name} no portfólio e quero criar uma solução para o meu negócio.`);
  const horizontal = project.id === "boy";

  return (
    <article
      className={`group relative w-[86vw] max-w-[390px] shrink-0 snap-center overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:transform-none md:w-auto md:max-w-none ${project.layout} ${project.theme}`}
    >
      <div className={`relative z-10 flex h-full flex-col p-7 ${horizontal ? "pb-48 md:max-w-[52%] md:pb-8" : "pb-44"} ${project.id === "ultra" ? "sm:p-9 pb-72 sm:pb-[460px]" : ""}`}>
        <span className="w-fit rounded-full border border-ivory/25 bg-ivory/10 px-3 py-1.5 text-xs font-semibold text-ivory">{project.status}</span>
        <h3 className="mt-6 max-w-md font-display text-2xl font-extrabold leading-tight sm:text-3xl">{project.name}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/75">{project.description}</p>
        <p className="mt-4 max-w-md font-display text-lg font-bold leading-snug text-ivory">{project.highlight}</p>
        <Button asChild variant="link" className="mt-6 h-auto min-h-11 w-fit rounded-full bg-ivory px-5 py-2.5 text-sm font-bold text-navy transition-transform hover:bg-ivory hover:no-underline active:scale-95">
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${project.url ? "Ver projeto" : "Conversar sobre"} ${project.name} (abre em nova aba)`}>
            {project.url ? "Ver projeto" : "Quero uma solução assim"}
            {project.url ? <ArrowUpRight aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
          </a>
        </Button>
      </div>
      <ProjectMockup id={project.id} />
    </article>
  );
}

export function Portfolio() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="overflow-hidden bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal stagger className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral-ink">Projetos de Angatuba</p>
          <h2 id="portfolio-title" className="mt-4 text-balance font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            Cada negócio pede uma <SquiggleText>solução diferente.</SquiggleText>
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">Projetos no ar, prévias e novas vitrines em construção — todos pensados para facilitar o próximo contato.</p>
        </Reveal>

        <div className="kq-no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-5 md:mx-0 md:grid md:grid-cols-12 md:grid-rows-2 md:overflow-visible md:px-0 md:pb-0">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>

        <div className="mt-10 border-y border-border py-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Também no portfólio</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {additionalProjects.map((project) => (
              <a key={project.name} href={project.url} target="_blank" rel="noopener noreferrer" className="group flex min-h-11 items-center justify-between gap-4 rounded-xl py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="min-w-0">
                  <strong className="block font-display text-base text-foreground">{project.name}</strong>
                  <span className="mt-1 block text-sm text-muted-foreground">{project.description}</span>
                </span>
                <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-coral-ink transition-transform group-hover:translate-x-1" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
