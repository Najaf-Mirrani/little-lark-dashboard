export interface Point {
  x: number
  y: number
}

/**
 * Smooth SVG path through the points, the same curve as Figma's line (18:960): each segment
 * leaves and arrives horizontally, with both control points halfway between the two points.
 * It never overshoots the data, so a peak in the line is always a real value.
 */
export function smoothPath(points: Point[]): string {
  return points
    .map((point, index) => {
      if (index === 0) return `M${point.x},${point.y}`
      const previous = points[index - 1]
      const middle = (previous.x + point.x) / 2
      return `C${middle},${previous.y} ${middle},${point.y} ${point.x},${point.y}`
    })
    .join('')
}
