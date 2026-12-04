import { buildWhatsappUrl } from "@/lib/whatsapp";

export const HERO_SEGMENTS = [
  {
    id: "delivery",
    label: "Delivery & Comida",
    preview: "Olá! Quero 2 Ultra Shakes de Napolitano com Nutella para entrega. Total: R$ 50,00",
    accent: "var(--segment-delivery)",
  },
  {
    id: "lojas",
    label: "Lojas & Produtos",
    preview: "Olá! Quero 1 pacote de fralda Huggies M. Tem pronta entrega?",
    accent: "var(--segment-lojas)",
  },
  {
    id: "servicos",
    label: "Serviços & Autônomos",
    preview: "Olá! Quero agendar sobrancelha para quinta à tarde.",
    accent: "var(--segment-servicos)",
  },
  {
    id: "blogs",
    label: "Blogs & Sites Pessoais",
    preview: "Olá! Vi seu site e quero um orçamento.",
    accent: "var(--segment-blogs)",
  },
] as const;

export type HeroSegmentId = (typeof HERO_SEGMENTS)[number]["id"];

export function getHeroSegment(id: HeroSegmentId) {
  return HERO_SEGMENTS.find((segment) => segment.id === id) ?? HERO_SEGMENTS[0];
}

export function getHeroPreview(id: HeroSegmentId) {
  return getHeroSegment(id).preview;
}

export function getHeroWhatsappUrl(id: HeroSegmentId) {
  return buildWhatsappUrl(getHeroPreview(id));
}
