import type { CSSProperties } from 'react'
import styles from './ChartTooltip.module.css'

interface ChartTooltipProps {
  /** Referenced by the focused week's aria-describedby. */
  id: string
  title: string
  value: string
  /** Position inside the chart, set by the chart. */
  style?: CSSProperties
}

/**
 * Figma "Chart tooltip" (5:186): bg/inverse, padding 8/12, gap 2, radius/md, Elevation/Popover.
 * Fades in over duration/fast when it appears.
 */
export function ChartTooltip({ id, title, value, style }: ChartTooltipProps) {
  return (
    <div id={id} role="tooltip" className={styles.tooltip} style={style}>
      <p className={`text-caption ${styles.title}`}>{title}</p>
      <p className="text-small-medium">{value}</p>
    </div>
  )
}
