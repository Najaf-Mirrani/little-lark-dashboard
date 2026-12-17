import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Icon } from './Icon'
import styles from './TableHeaderCell.module.css'

interface TableHeaderCellProps {
  children?: ReactNode
  /** Numbers are right-aligned. */
  align?: 'left' | 'right'
  /** Marks the column the table is sorted by (sorting itself is out of scope, DECISIONS D16). */
  sorted?: 'ascending' | 'descending'
  className?: string
}

/**
 * Figma "Table header cell" (4:144): 40 high, Caption/Medium, text/tertiary.
 * Sorted: label in text/primary + 14px arrow-up-down icon, and aria-sort on the th.
 */
export function TableHeaderCell({
  children,
  align = 'left',
  sorted,
  className,
}: TableHeaderCellProps) {
  return (
    <th
      scope="col"
      aria-sort={sorted}
      className={cn(
        styles.cell,
        align === 'right' && styles.right,
        sorted && styles.sorted,
        className,
      )}
    >
      <span className={styles.content}>
        {children}
        {sorted && <Icon name="arrow-up-down" size={14} className={styles.sortIcon} />}
      </span>
    </th>
  )
}
