import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'
import styles from './Card.module.css'

/**
 * Card surface used by the KPI, chart, best seller and products cards:
 * bg/surface, 1px border/default, radius/lg, Elevation/Card.
 * Padding differs per card, so the caller sets it.
 */
export function Card({ className, ...rest }: ComponentPropsWithoutRef<'section'>) {
  return <section className={cn(styles.card, className)} {...rest} />
}
