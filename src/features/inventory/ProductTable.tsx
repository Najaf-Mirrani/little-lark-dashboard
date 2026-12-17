import { TableHeaderCell } from '@/components/ui/TableHeaderCell'
import type { Product } from '@/data/products'
import { ProductRow } from './ProductRow'
import styles from './ProductTable.module.css'

interface ProductTableProps {
  products: Product[]
  selectedSku?: string
  onSelect: (product: Product) => void
  /** Id of the heading that names the table. */
  labelledBy?: string
}

/** Desktop products table (Figma 6:322): header row on bg/subtle, then one ProductRow each. */
export function ProductTable({ products, selectedSku, onSelect, labelledBy }: ProductTableProps) {
  return (
    <table className={styles.table} aria-labelledby={labelledBy}>
      <colgroup>
        <col />
        <col className={styles.colCategory} />
        <col className={styles.colAge} />
        <col className={styles.colStock} />
        <col className={styles.colPrice} />
        <col className={styles.colStatus} />
        <col className={styles.colOpen} />
      </colgroup>
      <thead>
        <tr className={styles.headerRow}>
          <TableHeaderCell>Product</TableHeaderCell>
          <TableHeaderCell>Category</TableHeaderCell>
          <TableHeaderCell>Age</TableHeaderCell>
          <TableHeaderCell align="right" sorted="ascending">
            Stock
          </TableHeaderCell>
          <TableHeaderCell align="right">Price</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell>
          <TableHeaderCell>
            <span className="visually-hidden">Open</span>
          </TableHeaderCell>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <ProductRow
            key={product.sku}
            product={product}
            selected={product.sku === selectedSku}
            onSelect={onSelect}
          />
        ))}
      </tbody>
    </table>
  )
}
