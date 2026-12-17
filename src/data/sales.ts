/**
 * Weekly units sold, all categories (Figma Notes · 01 #3). ISO weeks of 2026 (DECISIONS D8).
 * The last week is the current one.
 */

export interface WeekSales {
  /** ISO week number. */
  week: number
  units: number
}

export const SALES_YEAR = 2026

export const weeklySales: WeekSales[] = [
  { week: 43, units: 274 },
  { week: 44, units: 322 },
  { week: 45, units: 348 },
  { week: 46, units: 336 },
  { week: 47, units: 381 },
  { week: 48, units: 412 },
]

/** Fixed y-axis range and labelled ticks (Figma: 250–450). */
export const SALES_AXIS = { min: 250, max: 450, ticks: [250, 350, 450] } as const
