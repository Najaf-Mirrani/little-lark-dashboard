import type { Category } from '@/data/products'
import { cn } from '@/lib/cn'
import styles from './ProductThumbnail.module.css'

/** Tone per category (Figma "Product thumbnail" description; DECISIONS D1: the rule wins). */
const TONE_BY_CATEGORY: Record<Category, 'blue' | 'teal' | 'amber' | 'green'> = {
  Toys: 'blue',
  Books: 'teal',
  Clothing: 'amber',
  'Baby care': 'green',
}

interface ProductThumbnailProps {
  name: string
  category: Category
  /** 32px in rows and list items, 44px in the side panel header. */
  size?: 'md' | 'lg'
}

/** Figma "Product thumbnail" (4:153): placeholder for a product photo. Decorative. */
export function ProductThumbnail({ name, category, size = 'md' }: ProductThumbnailProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(styles.thumbnail, styles[size], styles[TONE_BY_CATEGORY[category]])}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  )
}
