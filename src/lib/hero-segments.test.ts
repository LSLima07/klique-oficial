import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { getHeroPreview, getHeroWhatsappUrl, HERO_SEGMENTS } from "./hero-segments";

describe("Hero WhatsApp segment context", () => {
  test("oferece exatamente os quatro ramos da demonstração", () => {
    assert.deepEqual(HERO_SEGMENTS.map((segment) => segment.id), ["delivery", "lojas", "servicos", "blogs"]);
  });

  for (const segment of HERO_SEGMENTS) {
    test(`CTA de ${segment.label} usa a mensagem viva do mockup`, () => {
      const url = new URL(getHeroWhatsappUrl(segment.id));
      assert.equal(url.origin + url.pathname, "https://wa.me/55159981308533");
      assert.equal(url.searchParams.get("text"), getHeroPreview(segment.id));
    });
  }

  test("Delivery usa o pedido de dois shakes com total de R$ 50", () => {
    assert.equal(getHeroPreview("delivery"), "Olá! Quero 2 Ultra Shakes de Napolitano com Nutella para entrega. Total: R$ 50,00");
  });

  test("Lojas usa a fralda Huggies tamanho M", () => {
    assert.equal(getHeroPreview("lojas"), "Olá! Quero 1 pacote de fralda Huggies M. Tem pronta entrega?");
  });
});
