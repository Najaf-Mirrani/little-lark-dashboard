const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })

/** 18.95 → "€18.95" (the format used in Figma). */
export function formatPrice(value: number): string {
  return euro.format(value)
}
