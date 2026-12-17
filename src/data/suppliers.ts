/**
 * Suppliers for the restock panel (Figma Handoff). Only the default supplier's delivery
 * time is known; the others show their name only (DECISIONS D9).
 */
export interface Supplier {
  id: string
  name: string
  delivery?: string
}

export const suppliers: Supplier[] = [
  { id: 'tiny-steps', name: 'Tiny Steps Toys BV', delivery: 'delivers in 5–7 days' },
  { id: 'happy-hands', name: 'Happy Hands Trading' },
  { id: 'nordic-play', name: 'Nordic Play Supply' },
]

export const DEFAULT_SUPPLIER_ID = 'tiny-steps'
