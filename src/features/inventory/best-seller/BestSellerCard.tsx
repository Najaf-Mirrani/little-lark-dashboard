import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { StatusBadge } from '@/features/inventory/products/StatusBadge'
import { bestSeller } from '@/data/dashboard'
import { products } from '@/data/products'
import { ModelViewer } from './ModelViewer'
import styles from './BestSellerCard.module.css'

const product = products.find((item) => item.sku === bestSeller.sku)!

/** Figma "Best seller card" (42:170): 320 wide next to the chart, full width on mobile. */
export function BestSellerCard() {
  return (
    <Card aria-labelledby="best-seller-title" className={styles.card}>
      <header className={styles.header}>
        <div className={styles.titleGroup}>
          <h2 id="best-seller-title" className="text-heading-card">
            Best seller
          </h2>
          <p className={`text-small ${styles.subtitle}`}>This week · by units sold</p>
        </div>
        <Badge tone="info">360° view</Badge>
      </header>

      <ModelViewer alt={product.name} />

      <div className={styles.info}>
        <div className={styles.text}>
          <p className="text-body-medium">{product.name}</p>
          <p className={`text-small ${styles.meta}`}>
            {product.sku} · {bestSeller.soldThisWeek} sold this week
          </p>
        </div>
        <StatusBadge stock={product.stock} />
      </div>
    </Card>
  )
}
