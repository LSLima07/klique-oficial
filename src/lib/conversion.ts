export const ORDERS_MIN = 5;
export const ORDERS_MAX = 50;
export const DEFAULT_DAILY_ORDERS = 30;
export const MINUTES_SAVED_PER_ORDER = 5;
export const AVERAGE_TICKET = 30;
export const APP_FEE_PERCENT = 27;

export function getConversionEstimate(orders: number) {
  const safeOrders = Math.min(ORDERS_MAX, Math.max(ORDERS_MIN, Math.round(orders)));
  return {
    orders: safeOrders,
    minutesSaved: safeOrders * MINUTES_SAVED_PER_ORDER,
    appFeesAvoided: Math.round(safeOrders * AVERAGE_TICKET * APP_FEE_PERCENT) / 100,
  };
}

export function formatMinutes(minutes: number) {
  const rounded = Math.round(minutes);
  const hours = Math.floor(rounded / 60);
  const rest = rounded % 60;
  return hours > 0 ? `${hours}h${String(rest).padStart(2, "0")}` : `${rest} min`;
}

export function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
