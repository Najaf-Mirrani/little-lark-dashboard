import { Icon } from '@/components/ui/Icon'
import { ProductThumbnail } from '@/components/ui/ProductThumbnail'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { Product } from '@/data/products'
import { cn } from '@/lib/cn'
import { formatPrice } from '@/lib/format'
import { getStockStatus } from '@/lib/stockStatus'
import styles from './ProductListItem.module.css'

interface ProductListItemProps {
  product: Product
  selected?: boolean
  onSelect: (product: Product) => void
}

/**
 * Figma "Product list item" (12:230): the mobile replacement for the table row.
 * The whole item is one button that opens the restock panel.
 * Stock text: text/warning when low, hidden when out of stock (the badge says it).
 */
export function ProductListItem({ product, selected = false, onSelect }: ProductListItemProps) {
  const status = getStockStatus(product.stock)

  return (
    <li>
      <button
        type="button"
        className={cn(styles.item, selected && styles.selected)}
        data-selected={selected || undefined}
        aria-haspopup="dialog"
        onClick={() => onSelect(product)}
      >
        <ProductThumbnail
          name={product.name}
          category={product.category}
          tone={product.thumbnailTone}
        />
        <span className={styles.body}>
          <span className={`text-body-medium ${styles.name}`}>{product.name}</span>
          <span className={`text-caption ${styles.meta}`}>
            {product.sku} · {product.category} · {formatPrice(product.price)}
          </span>
          <span className={styles.statusLine}>
            <StatusBadge stock={product.stock} />
            {status !== 'out-of-stock' && (
              <span className={cn('text-caption', styles.stockText, styles[status])}>
                {product.stock} in stock
              </span>
            )}
          </span>
        </span>
        <Icon name="chevron-right" size={16} className={styles.chevron} />
      </button>
    </li>
  )
}
