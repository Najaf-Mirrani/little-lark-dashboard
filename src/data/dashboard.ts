/**
 * Store-level numbers shown on the dashboard (Figma screen 01 and its notes).
 * Mocked locally: these are summary figures for the whole store (128 products),
 * not derived from the three products in products.ts.
 */

export const store = {
  name: 'Little Lark',
  location: 'Kids store · Utrecht',
  productCount: 128,
  lastSynced: '09:41',
  user: { name: 'Rosa Kramer', role: 'Store manager', initials: 'RK' },
} as const

export const stockSummary = {
  products: 128,
  categories: 4,
  lowStock: 7,
  outOfStock: 3,
  soldThisWeek: 412,
  /** Change vs last week, in percent. */
  soldChangePercent: 8,
} as const

/** Best seller this week (Figma 42:170). Name and stock come from the product list. */
export const bestSeller = {
  sku: 'TOY-2087',
  soldThisWeek: 18,
} as const
