import { useId } from 'react'
import { cn } from '@/lib/cn'
import { Icon, type IconName } from './Icon'
import styles from './Select.module.css'

export interface SelectOption {
  value: string
  label: string
}

interface SelectProps {
  label: string
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
  /** Optional 16px icon before the value. */
  icon?: IconName
  disabled?: boolean
  className?: string
}

/**
 * Figma "Select" (4:76): 36px trigger, optional leading icon, chevron.
 * A native <select> (Figma: "A native select is fine"), styled as a customisable select
 * in Chrome so the open list can be styled and animated (DECISIONS D7).
 */
export function Select({
  label,
  options,
  value,
  onChange,
  icon,
  disabled,
  className,
}: SelectProps) {
  const id = useId()

  return (
    <div className={cn(styles.field, className)}>
      <label htmlFor={id} className="text-small-medium">
        {label}
      </label>
      <div className={styles.control} data-has-icon={Boolean(icon)}>
        {icon && <Icon name={icon} size={16} className={styles.leadingIcon} />}
        <select
          id={id}
          className={styles.select}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} className={styles.option}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon name="chevron-down" size={16} className={styles.chevron} />
      </div>
    </div>
  )
}
