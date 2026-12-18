import { Icon } from '@/components/ui/Icon'
import { ProductThumbnail } from '@/components/ui/ProductThumbnail'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { Product } from '@/data/products'
import { formatPrice } from '@/lib/format'
import { getStockStatus } from '@/lib/stockStatus'
import { cn } from '@/lib/cn'
import styles from './ProductTable.module.css'

interface ProductRowProps {
  product: Product
  selected?: boolean
  onSelect: (product: Product) => void
}

/**
 * Figma "Product row" (5:148). The whole row opens the restock panel: the product name is a
 * real button whose hit area is stretched over the row, so rows work with Tab + Enter/Space.
 */
export function ProductRow({ product, selected = false, onSelect }: ProductRowProps) {
  const status = getStockStatus(product.stock)

  return (
    <tr
      className={cn(styles.row, selected && styles.selected)}
      data-selected={selected || undefined}
    >
      <td>
        <div className={styles.productCell}>
          <ProductThumbnail
            name={product.name}
            category={product.category}
            tone={product.thumbnailTone}
          />
          <div className={styles.nameGroup}>
            <button
              type="button"
              className={cn('text-body-medium', styles.rowButton)}
              aria-haspopup="dialog"
              onClick={() => onSelect(product)}
            >
              {product.name}
            </button>
            <p className={`text-caption ${styles.sku}`}>SKU {product.sku}</p>
          </div>
        </div>
      </td>
      <td className={styles.secondary}>{product.category}</td>
      <td className={styles.secondary}>{product.ageRange}</td>
      <td className={styles.numeric}>
        <span className={cn('text-body-medium', styles.stock, styles[status])}>
          {status === 'low-stock' && <Icon name="alert-triangle" size={14} />}
          {product.stock}
        </span>
      </td>
      <td className={styles.numeric}>{formatPrice(product.price)}</td>
      <td>
        <StatusBadge stock={product.stock} />
      </td>
      <td>
        <Icon name="chevron-right" size={16} className={styles.chevron} />
      </td>
    </tr>
  )
}
