import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { SegmentedControl, type SegmentOption } from '@/components/ui/SegmentedControl'
import { products, type Product } from '@/data/products'
import { getStockStatus, type StockStatus } from '@/lib/stockStatus'
import { ProductList } from './ProductList'
import { ProductTable } from './ProductTable'
import styles from './ProductsCard.module.css'

type StockFilter = 'all' | Exclude<StockStatus, 'in-stock'>

const FILTERS: SegmentOption<StockFilter>[] = [
  { value: 'all', label: 'All' },
  { value: 'low-stock', label: 'Low stock' },
  { value: 'out-of-stock', label: 'Out of stock' },
]

const matches = (product: Product, filter: StockFilter) =>
  filter === 'all' || getStockStatus(product.stock) === filter

interface ProductsCardProps {
  selectedSku?: string
  /** Opens the restock panel for a product (step 8). */
  onSelect: (product: Product) => void
}

/**
 * Figma "Table card · Products" (6:301) and mobile "Products card" (14:1035). The filter
 * works (DECISIONS D2). Desktop shows the table, mobile the list; the other is hidden in CSS.
 */
export function ProductsCard({ selectedSku, onSelect }: ProductsCardProps) {
  const [filter, setFilter] = useState<StockFilter>('all')
  const visible = products.filter((product) => matches(product, filter))

  return (
    <Card aria-labelledby="products-title" className={styles.card}>
      <header className={styles.header}>
        <div className={styles.titleGroup}>
          <h2 id="products-title" className="text-heading-card">
            Products
          </h2>
          <p className={`text-small ${styles.subtitle}`}>
            Needs attention first ·{' '}
            <span className={styles.desktopOnly}>select a product to restock it</span>
            <span className={styles.mobileOnly}>tap to restock</span>
          </p>
        </div>
        <SegmentedControl
          label="Filter products by stock"
          options={FILTERS}
          value={filter}
          onChange={setFilter}
          fullWidth="mobile"
        />
      </header>

      <p className="visually-hidden" role="status">
        {visible.length} {visible.length === 1 ? 'product' : 'products'} shown
      </p>

      <div className={styles.desktopOnly}>
        <ProductTable
          products={visible}
          selectedSku={selectedSku}
          onSelect={onSelect}
          labelledBy="products-title"
        />
      </div>
      <ProductList
        products={visible}
        selectedSku={selectedSku}
        onSelect={onSelect}
        labelledBy="products-title"
        className={`${styles.mobileOnly} ${styles.list}`}
      />
    </Card>
  )
}
