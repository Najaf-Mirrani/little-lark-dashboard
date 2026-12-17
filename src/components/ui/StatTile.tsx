import styles from './StatTile.module.css'

interface StatTileProps {
  label: string
  value: number
  caption?: string
}

/** Stat tile from the side panel (Figma 7:185, 23:322): label, big number, optional caption. */
export function StatTile({ label, value, caption }: StatTileProps) {
  return (
    <div className={styles.tile}>
      <p className={`text-small-medium ${styles.label}`}>{label}</p>
      <p className="text-metric-large">{value}</p>
      {caption && <p className={`text-caption ${styles.caption}`}>{caption}</p>}
    </div>
  )
}
