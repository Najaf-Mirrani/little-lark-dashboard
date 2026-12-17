import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'
import { Icon, type IconName } from './Icon'
import styles from './IconButton.module.css'

interface IconButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'children'> {
  icon: IconName
  /** Accessible name. Required: the button has no visible text. */
  label: string
}

/** Figma "Icon button" (3:93): 36×36, one 18px icon. */
export function IconButton({ icon, label, type = 'button', className, ...rest }: IconButtonProps) {
  return (
    <button type={type} aria-label={label} className={cn(styles.iconButton, className)} {...rest}>
      <Icon name={icon} size={18} />
    </button>
  )
}
