/**
 * Stock status rule (Figma Notes · 01 #7):
 * stock 0 → Out of stock · stock ≤ 10 → Low stock · otherwise In stock.
 */

export type StockStatus = 'out-of-stock' | 'low-stock' | 'in-stock'

export const LOW_STOCK_THRESHOLD = 10

export function getStockStatus(stock: number): StockStatus {
  if (stock <= 0) return 'out-of-stock'
  if (stock <= LOW_STOCK_THRESHOLD) return 'low-stock'
  return 'in-stock'
}

export const STOCK_STATUS_LABEL: Record<StockStatus, string> = {
  'out-of-stock': 'Out of stock',
  'low-stock': 'Low stock',
  'in-stock': 'In stock',
}
