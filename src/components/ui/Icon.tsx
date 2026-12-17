import { cn } from '@/lib/cn'
import { iconPaths, type IconName } from './iconPaths'
import styles from './Icon.module.css'

export type { IconName }

/** Sizes used in the design: 20 (default), 18 (nav, icon buttons), 16 (buttons, select), 14 (badges, table). */
export type IconSize = 14 | 16 | 18 | 20

interface IconProps {
  name: IconName
  size?: IconSize
  className?: string
}

/**
 * Decorative Lucide icon from the Figma icon set (2:2).
 * Colour comes from `currentColor`: set `color` (a --color-icon-* token) on the icon or its parent.
 * The stroke stays 1.75px at every size, as in Figma (non-scaling stroke).
 * Interactive parents provide the accessible name.
 */
export function Icon({ name, size = 20, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      className={cn(styles.icon, className)}
    >
      {iconPaths[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
