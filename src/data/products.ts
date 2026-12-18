/**
 * Hard-coded product data (Figma Handoff "Data" + Notes · 02). No API: everything is mocked locally.
 * Order = "Needs attention first" = stock ascending, as in the design.
 */

export type Category = 'Toys' | 'Books' | 'Clothing' | 'Baby care'

/** Colour of the thumbnail placeholder (Figma "Product thumbnail" 4:153). */
export type ThumbnailTone = 'blue' | 'teal' | 'amber' | 'green'

export interface Product {
  sku: string
  name: string
  category: Category
  ageRange: string
  /** Price in euros. */
  price: number
  stock: number
  soldLast4Weeks: number
  suggestedOrder: number
  /** Overrides the category's thumbnail tone. */
  thumbnailTone?: ThumbnailTone
}

export const products: Product[] = [
  {
    sku: 'BOK-2210',
    name: 'Bedtime stories box set',
    category: 'Books',
    ageRange: '3–6 years',
    price: 34.5,
    stock: 0,
    soldLast4Weeks: 30,
    suggestedOrder: 32,
  },
  {
    sku: 'TOY-1042',
    name: 'Rainbow stacking rings',
    category: 'Toys',
    ageRange: '6–18 months',
    price: 18.95,
    stock: 4,
    soldLast4Weeks: 38,
    suggestedOrder: 36,
  },
  {
    sku: 'TOY-2087',
    name: 'Sky Hopper biplane',
    category: 'Toys',
    ageRange: '3+ years',
    price: 24.95,
    stock: 54,
    soldLast4Weeks: 72,
    suggestedOrder: 20,
    thumbnailTone: 'green', // green on every Figma screen, though Toys are blue (DECISIONS D1)
  },
]
