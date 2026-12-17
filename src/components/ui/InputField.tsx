import { useId, type ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'
import styles from './InputField.module.css'

interface InputFieldProps extends Omit<ComponentPropsWithoutRef<'input'>, 'id'> {
  label: string
  /** Unit shown inside the control, e.g. "units". */
  suffix?: string
  /** Helper text below the control. Replaced by `error` when there is one. */
  helper?: string
  error?: string
}

/**
 * Figma "Input field" (4:106): label, 36px control with optional suffix, helper text.
 * States: default, focus (2px border/focus), error (2px border/danger, helper becomes the
 * message and is linked to the input), disabled (bg/muted, text/disabled).
 */
export function InputField({
  label,
  suffix,
  helper,
  error,
  disabled,
  className,
  ...rest
}: InputFieldProps) {
  const id = useId()
  const helperId = `${id}-helper`
  const message = error ?? helper

  return (
    <div className={cn(styles.field, className)}>
      <label htmlFor={id} className="text-small-medium">
        {label}
      </label>
      <div className={styles.control} data-invalid={Boolean(error)} data-disabled={disabled}>
        <input
          id={id}
          className={styles.input}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? helperId : undefined}
          {...rest}
        />
        {suffix && (
          <span className={styles.suffix} aria-hidden="true">
            {suffix}
          </span>
        )}
      </div>
      {message && (
        <p id={helperId} className={cn('text-small', styles.helper, error && styles.error)}>
          {message}
        </p>
      )}
    </div>
  )
}
