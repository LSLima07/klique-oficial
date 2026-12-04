export const WHATSAPP_NUMBER = "55159981308533";
export const WHATSAPP_NUMBER_LABEL = "(15) 998130853";
export const WHATSAPP_DIRECT_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function buildWhatsappUrl(message: string) {
  return `${WHATSAPP_DIRECT_URL}?text=${encodeURIComponent(message)}`;
}

export const QUOTE_MESSAGE = "Olá! Gostaria de um orçamento para um projeto na Klique.";
export const WHATSAPP_QUOTE_URL = buildWhatsappUrl(QUOTE_MESSAGE);

export const DIAGNOSIS_MESSAGE = "Olá! Gostaria de agendar o diagnóstico gratuito para a minha empresa com os especialistas da Klique.";
export const WHATSAPP_DIAGNOSIS_URL = buildWhatsappUrl(DIAGNOSIS_MESSAGE);

export const SUPPORT_MESSAGE = "Olá! Estava navegando no site da Klique e gostaria de tirar uma dúvida sobre os serviços de vocês.";
export const WHATSAPP_SUPPORT_URL = buildWhatsappUrl(SUPPORT_MESSAGE);
