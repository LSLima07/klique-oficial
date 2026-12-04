import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  AVERAGE_TICKET,
  DEFAULT_DAILY_ORDERS,
  MINUTES_SAVED_PER_ORDER,
  APP_FEE_PERCENT,
  getConversionEstimate,
  formatMinutes,
} from "./conversion";

describe("estimativa de conversão", () => {
  test("30 pedidos economizam 2h30 a cinco minutos por pedido", () => {
    const estimate = getConversionEstimate(DEFAULT_DAILY_ORDERS);
    assert.equal(MINUTES_SAVED_PER_ORDER, 5);
    assert.equal(estimate.minutesSaved, 150);
    assert.equal(formatMinutes(estimate.minutesSaved), "2h30");
  });

  test("30 pedidos com ticket de R$ 30 evitam R$ 243 de taxa a 27%", () => {
    assert.equal(AVERAGE_TICKET, 30);
    assert.equal(APP_FEE_PERCENT, 27);
    assert.equal(getConversionEstimate(30).appFeesAvoided, 243);
  });

  test("cinco pedidos respeitam os mesmos critérios transparentes", () => {
    assert.deepEqual(getConversionEstimate(5), { orders: 5, minutesSaved: 25, appFeesAvoided: 40.5 });
  });
});
