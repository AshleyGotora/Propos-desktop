export const STOCK_TYPES = ["ENTRADA", "SAÍDA", "AJUSTE"] as const;
export type StockType = (typeof STOCK_TYPES)[number];