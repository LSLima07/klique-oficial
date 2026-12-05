import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "../hooks/use-reveal.tsx";
import { Button } from "@/components/ui/button";

export const faqs = [
  {
    question: "Preciso pagar mensalidade para manter minha vitrine no ar?",
    answer:
      "Não! Você paga apenas uma taxa única para criarmos e publicarmos sua vitrine. A hospedagem já está inclusa e o link é seu para sempre, sem comissões sobre suas vendas.",
  },
  {
    question: "Em quanto tempo meu site fica pronto?",
    answer:
      "Após você nos enviar as fotos, nomes e preços dos seus produtos pelo WhatsApp, entregamos sua vitrine pronta e testada em até 5 dias úteis.",
  },
  {
    question: "Como recebo os pedidos dos meus clientes?",
    answer:
      "O cliente escolhe os produtos na sua vitrine, preenche nome, endereço (ou retirada) e forma de pagamento, e o pedido chega mastigado e organizado direto no seu WhatsApp.",
  },
  {
    question: "Consigo atualizar preços ou marcar produtos como esgotados depois?",
    answer:
      "Sim! Podemos incluir um painel simples com senha onde você mesmo altera preços, adiciona fotos novas ou marca itens como esgotados pelo celular em segundos.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold text-coral-ink mb-3">
              Dúvidas Frequentes
            </span>
            <h2 className="text-3xl font-extrabold text-foreground">
              Tudo o que você precisa saber
            </h2>
          </div>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={idx} delay={idx * 80}>
                <div className="border-b border-border overflow-hidden">
                  <Button
                    variant="ghost"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="h-auto min-h-14 w-full flex items-center justify-between gap-4 whitespace-normal rounded-none py-5 text-left font-semibold text-foreground"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-coral-ink shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Button>
                  {isOpen && (
                    <div id={`faq-answer-${idx}`} className="px-4 pb-5 text-muted-foreground text-sm leading-relaxed pt-3">
                      {item.answer}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
