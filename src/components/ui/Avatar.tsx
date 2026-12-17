import styles from './Avatar.module.css'

interface AvatarProps {
  initials: string
  /** Accessible name. Leave it out when a visible name sits next to the avatar (then it's decorative). */
  label?: string
}

/** Figma "Avatar" (3:110): 32px circle with initials. */
export function Avatar({ initials, label }: AvatarProps) {
  return (
    <span
      className={styles.avatar}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {initials}
    </span>
  )
}
