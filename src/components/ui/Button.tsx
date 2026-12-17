import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'
import { Icon, type IconName } from './Icon'
import styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  /** Primary: the one main action per view. Secondary: other actions. Ghost: low emphasis. */
  variant?: ButtonVariant
  icon?: IconName
}

/** Figma "Button" (3:74). */
export function Button({
  variant = 'secondary',
  icon,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={cn(styles.button, styles[variant], className)} {...rest}>
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  )
}
