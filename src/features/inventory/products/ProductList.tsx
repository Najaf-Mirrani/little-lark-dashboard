import type { Product } from '@/data/products'
import { ProductListItem } from './ProductListItem'

interface ProductListProps {
  products: Product[]
  selectedSku?: string
  onSelect: (product: Product) => void
  /** Id of the heading that names the list. */
  labelledBy?: string
  className?: string
}

/** Mobile products list (below 1280px): one ProductListItem per product. */
export function ProductList({
  products,
  selectedSku,
  onSelect,
  labelledBy,
  className,
}: ProductListProps) {
  return (
    <ul aria-labelledby={labelledBy} className={className}>
      {products.map((product) => (
        <ProductListItem
          key={product.sku}
          product={product}
          selected={product.sku === selectedSku}
          onSelect={onSelect}
        />
      ))}
    </ul>
  )
}
