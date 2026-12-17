import { Card } from '@/components/ui/Card'
import { Icon, type IconName } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import styles from './KpiCard.module.css'

/** Accent = neutral info, Warning = needs attention soon, Danger = needs action now. */
export type KpiTone = 'accent' | 'warning' | 'danger'

interface KpiCardProps {
  icon: IconName
  label: string
  /** Shorter label below 1280px, where the card is half as wide (Figma 23:1138). */
  mobileLabel?: string
  value: number
  caption: string
  tone?: KpiTone
  /** Draw the icon in icon/primary instead of the tone colour (Products card, Figma 6:220; DECISIONS D17). */
  neutralIcon?: boolean
}

/**
 * Figma "KPI card" (5:185): padding 16/20, gap 8. The tone only changes the 28px icon tile.
 * The value uses tabular figures (Metric/Large).
 */
export function KpiCard({
  icon,
  label,
  mobileLabel,
  value,
  caption,
  tone = 'accent',
  neutralIcon = false,
}: KpiCardProps) {
  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <span className={cn(styles.iconTile, styles[tone], neutralIcon && styles.neutralIcon)}>
          <Icon name={icon} size={16} />
        </span>
        <h3 className={`text-small-medium ${styles.label}`}>
          {mobileLabel ? (
            <>
              <span className={styles.desktopOnly}>{label}</span>
              <span className={styles.mobileOnly}>{mobileLabel}</span>
            </>
          ) : (
            label
          )}
        </h3>
      </div>
      <p className="text-metric-large">{value}</p>
      <p className={`text-small ${styles.caption}`}>{caption}</p>
    </Card>
  )
}
