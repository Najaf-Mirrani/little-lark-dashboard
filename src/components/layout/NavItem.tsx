import { Icon, type IconName } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import styles from './NavItem.module.css'

interface NavItemProps {
  icon: IconName
  label: string
  href: string
  active?: boolean
  /** Icon colour when not active. Figma draws Overview's icon darker than the others. */
  iconTone?: 'primary' | 'secondary'
  /** Optional count, e.g. the number of low-stock products. */
  count?: number
  countLabel?: string
}

/** Figma "Nav item" (3:142): 36 high, padding-x 12, gap 12, radius/md. */
export function NavItem({
  icon,
  label,
  href,
  active = false,
  iconTone = 'secondary',
  count,
  countLabel,
}: NavItemProps) {
  return (
    <a
      href={href}
      className={cn(styles.navItem, active && styles.active)}
      aria-current={active ? 'page' : undefined}
    >
      <Icon name={icon} size={18} className={cn(styles.icon, styles[iconTone])} />
      <span className={styles.label}>{label}</span>
      {count !== undefined && (
        <span className={styles.count}>
          {count}
          {countLabel && <span className="visually-hidden"> {countLabel}</span>}
        </span>
      )}
    </a>
  )
}
