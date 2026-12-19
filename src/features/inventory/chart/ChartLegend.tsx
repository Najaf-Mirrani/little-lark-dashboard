import styles from './ChartLegend.module.css'

/** Figma "Legend" (23:969): solid line = units sold, dashed = 6-week average. Desktop only. */
export function ChartLegend() {
  return (
    <ul className={styles.legend}>
      <li className={styles.item}>
        <svg className={styles.swatch} aria-hidden="true">
          <line className={styles.solid} x1="0" x2="16" y1="2" y2="2" />
        </svg>
        Units sold
      </li>
      <li className={styles.item}>
        <svg className={styles.swatch} aria-hidden="true">
          <line className={styles.dashed} x1="0" x2="16" y1="2" y2="2" />
        </svg>
        6-week average
      </li>
    </ul>
  )
}
