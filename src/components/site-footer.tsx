import { useState } from "react";
import { Instagram, Mail, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_DIRECT_URL, WHATSAPP_NUMBER_LABEL, WHATSAPP_QUOTE_URL } from "@/lib/whatsapp";
const EMAIL = "klique.sites@gmail.com";
const INSTAGRAM_HANDLE = "@klique.sites";
const INSTAGRAM_URL = "https://instagram.com/klique.sites";

const quickLinks = [
  { label: "Início", href: "#" },
  { label: "Planos", href: "#orcamento" },
  { label: "Portfólio", href: "#portfolio" },
];

const contactLinks = [
  {
    label: "WhatsApp",
    text: `WhatsApp ${WHATSAPP_NUMBER_LABEL}`,
    href: WHATSAPP_DIRECT_URL,
    icon: MessageCircle,
    external: true,
  },
  {
    label: "E-mail",
    text: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: Mail,
    external: false,
  },
  {
    label: "Instagram",
    text: INSTAGRAM_HANDLE,
    href: INSTAGRAM_URL,
    icon: Instagram,
    external: true,
  },
];

const socials = [
  { label: "Instagram da Klique", href: INSTAGRAM_URL, icon: Instagram },
  { label: "WhatsApp da Klique", href: WHATSAPP_QUOTE_URL, icon: MessageCircle },
];

export function SiteFooter() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  return (
    <footer
      id="contato"
      className="klique-footer relative border-t border-border bg-navy text-ivory"
    >
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Coluna 1 — Marca */}
          <div className="min-w-0 space-y-4">
            <div className="flex items-center font-logo text-2xl font-bold tracking-tight">
              <span className="text-foreground">Klique</span>
              <span className="ml-0.5 text-primary">.</span>
            </div>
            <p className="max-w-xs text-sm text-muted-foreground">
              <strong className="font-semibold text-foreground">Klique • Soluções Digitais em Angatuba.</strong>{" "}
              Transformando o comércio local com tecnologia humana.
            </p>
            <p className="text-xs text-muted-foreground">
              © 2026 Klique. Todos os direitos reservados.
            </p>
          </div>

          {/* Coluna 2 — Links */}
          <div className="min-w-0 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-foreground/80">
              Navegação
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3 — Contato */}
          <div className="min-w-0 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-foreground/80">
              Contato
            </h3>
            <ul className="space-y-3">
              {contactLinks.map(({ label, text, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-label={`${label}: ${text}${external ? " (abre em nova aba)" : ""}`}
                    className="group inline-flex min-h-11 max-w-full items-center gap-2 break-all text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-hover:scale-110" />
                    {text}
                  </a>
                </li>
              ))}
            </ul>
            <div>
              <Button asChild className="h-auto min-h-11 rounded-full"><a
                href={WHATSAPP_QUOTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="kq-shimmer inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:shadow-[0_0_28px_-4px_var(--neon-green)] active:scale-[0.98]"
              >
                Solicitar Orçamento
              </a></Button>
            </div>
            <div className="flex items-center gap-3 pt-1">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/10 bg-foreground/[0.02] text-muted-foreground transition-transform hover:-translate-y-0.5 hover:border-cyan/40 hover:text-foreground hover:shadow-[0_0_24px_-6px_var(--cyan)] active:scale-95"
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-foreground/5 pt-6 md:flex-row md:items-center">
          <p className="text-xs text-muted-foreground">
            Feito com cuidado para negócios que querem crescer.
          </p>
          <div className="grid w-full grid-cols-2 items-center gap-4 sm:flex sm:w-auto sm:gap-6">
            <a
              href="#"
              className="inline-flex min-h-11 items-center text-xs text-muted-foreground hover:text-foreground"
            >
              Termos de Uso
            </a>
            <Button
              variant="ghost"
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="h-auto min-h-11 justify-start whitespace-normal px-0 text-left text-xs text-muted-foreground hover:bg-transparent"
            >
              Política de Privacidade
            </Button>
          </div>
        </div>
      </div>

      {privacyOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-navy/80 backdrop-blur-sm"
            onClick={() => setPrivacyOpen(false)}
          />
          <div className="relative max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-foreground/10 bg-navy p-7 shadow-[0_0_60px_-20px_var(--cyan)]">
            <Button
              variant="ghost"
              type="button"
              onClick={() => setPrivacyOpen(false)}
              aria-label="Fechar"
              className="absolute right-3 top-3 h-11 w-11 text-muted-foreground hover:bg-transparent hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </Button>
            <h2
              id="privacy-title"
              className="font-display text-xl font-bold text-foreground"
            >
              Política de Privacidade
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                A Klique respeita a sua privacidade e trata os dados pessoais de
                acordo com a Lei Geral de Proteção de Dados (LGPD — Lei nº
                13.709/2018).
              </p>
              <p>
                <strong className="text-foreground/90">Dados coletados:</strong>{" "}
                nome, e-mail, telefone/WhatsApp e informações do projeto enviadas
                voluntariamente pelo formulário de orçamento.
              </p>
              <p>
                <strong className="text-foreground/90">Finalidade:</strong> os
                dados são usados exclusivamente para contato comercial, envio de
                propostas e atendimento. Não vendemos nem compartilhamos suas
                informações com terceiros para fins publicitários.
              </p>
              <p>
                <strong className="text-foreground/90">Seus direitos:</strong>{" "}
                você pode solicitar a qualquer momento o acesso, a correção ou a
                exclusão dos seus dados pelo e-mail{" "}
                <a href={`mailto:${EMAIL}`} className="text-primary">
                  {EMAIL}
                </a>{" "}
                ou pelo WhatsApp{" "}
                <a
                  href={WHATSAPP_DIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary"
                >
                  {WHATSAPP_NUMBER_LABEL}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </footer>
  );
}
