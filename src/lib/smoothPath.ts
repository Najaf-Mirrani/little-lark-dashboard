export interface Point {
  x: number
  y: number
}

/**
 * SVG path through the points as a monotone cubic curve (Fritsch–Carlson, like d3's
 * curveMonotoneX): smooth, but it never overshoots the data, so a peak in the line is
 * always a real value. Points must be sorted by x.
 */
export function monotonePath(points: Point[]): string {
  const n = points.length
  if (n === 0) return ''
  if (n === 1) return `M${points[0].x},${points[0].y}`

  // Slopes of the segments, then a tangent per point.
  const secants: number[] = []
  for (let i = 0; i < n - 1; i++) {
    secants.push((points[i + 1].y - points[i].y) / (points[i + 1].x - points[i].x))
  }
  const tangents = points.map((_, i) => {
    if (i === 0) return secants[0]
    if (i === n - 1) return secants[n - 2]
    const [before, after] = [secants[i - 1], secants[i]]
    // Flat at local peaks and valleys keeps the curve monotone between points.
    if (before * after <= 0) return 0
    return (2 * before * after) / (before + after)
  })

  let d = `M${points[0].x},${points[0].y}`
  for (let i = 0; i < n - 1; i++) {
    const [p0, p1] = [points[i], points[i + 1]]
    const third = (p1.x - p0.x) / 3
    d += `C${p0.x + third},${p0.y + tangents[i] * third} ${p1.x - third},${p1.y - tangents[i + 1] * third} ${p1.x},${p1.y}`
  }
  return d
}
