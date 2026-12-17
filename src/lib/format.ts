const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })

/** 18.95 → "€18.95" (the format used in Figma). */
export function formatPrice(value: number): string {
  return euro.format(value)
}

/** Whole-percent change: "+8%", "−3%" (minus sign, DECISIONS D8), "0%". */
export function formatPercentChange(current: number, previous: number): string {
  const percent = Math.round(((current - previous) / previous) * 100)
  if (percent > 0) return `+${percent}%`
  if (percent < 0) return `−${Math.abs(percent)}%`
  return '0%'
}
