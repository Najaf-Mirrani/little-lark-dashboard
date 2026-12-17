import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { cn } from '@/lib/cn'
import styles from './SegmentedControl.module.css'

export interface SegmentOption<T extends string> {
  value: T
  label: string
}

interface SegmentedControlProps<T extends string> {
  /** Accessible name of the group. */
  label: string
  options: SegmentOption<T>[]
  value: T
  onChange: (value: T) => void
  /** Stretch to the container with equal segments: always, or only below 1280px ('mobile'). */
  fullWidth?: boolean | 'mobile'
  className?: string
}

interface IndicatorBox {
  x: number
  width: number
}

/**
 * Figma "Segment" (4:81) in its container (23:986). Behaves as a radio group: native radio
 * inputs give arrow-key navigation. The selected background slides between options
 * (duration/base).
 */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
  fullWidth = false,
  className,
}: SegmentedControlProps<T>) {
  const name = useId()
  const groupRef = useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = useState<IndicatorBox | null>(null)

  // Measure the selected segment so the indicator can slide to it. Re-measure when the
  // group resizes (fluid width on mobile, web font loading).
  useLayoutEffect(() => {
    const group = groupRef.current
    if (!group) return

    const measure = () => {
      const selected = group.querySelector<HTMLElement>('[data-selected="true"]')
      if (selected) setIndicator({ x: selected.offsetLeft, width: selected.offsetWidth })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(group)
    return () => observer.disconnect()
  }, [value])

  const indicatorStyle = indicator
    ? ({
        '--indicator-x': `${indicator.x}px`,
        '--indicator-width': `${indicator.width}px`,
      } as CSSProperties)
    : undefined

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={label}
      className={cn(
        styles.group,
        fullWidth === true && styles.fullWidth,
        fullWidth === 'mobile' && styles.fullWidthMobile,
        className,
      )}
    >
      {indicator && <span className={styles.indicator} style={indicatorStyle} aria-hidden="true" />}
      {options.map((option) => {
        const selected = option.value === value
        return (
          <label key={option.value} className={styles.segment} data-selected={selected}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selected}
              onChange={() => onChange(option.value)}
              className="visually-hidden"
            />
            {option.label}
          </label>
        )
      })}
    </div>
  )
}
