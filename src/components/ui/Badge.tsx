import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Icon, type IconName } from './Icon'
import styles from './Badge.module.css'

export type BadgeTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral'

/** Number of filled bars in the stock meter (3 = in stock, 1 = low, 0 = out). */
export type MeterLevel = 0 | 1 | 2 | 3

interface BadgeProps {
  tone: BadgeTone
  /** Stock tones show a 3-bar meter before the label. */
  meter?: MeterLevel
  /** Info and Neutral tones can show an icon instead. */
  icon?: IconName
  children: ReactNode
  className?: string
}

const METER_BARS = [1, 2, 3] as const

/** Figma "Badge" (3:109): status tag, 22 high, radius/sm. */
export function Badge({ tone, meter, icon, children, className }: BadgeProps) {
  return (
    <span className={cn(styles.badge, styles[tone], className)}>
      {meter !== undefined && (
        <span className={styles.meter} aria-hidden="true">
          {METER_BARS.map((bar) => (
            <span key={bar} className={styles.bar} data-filled={bar <= meter} />
          ))}
        </span>
      )}
      {icon && <Icon name={icon} size={14} />}
      {children}
    </span>
  )
}
