import { stockSummary } from '@/data/dashboard'
import { KpiCard } from './KpiCard'
import styles from './KpiRow.module.css'

/**
 * Figma "KPI row" (6:219): four equal cards. Below 1280px a 2×2 grid (14:959) whose rows
 * share one height (DECISIONS D4).
 */
export function KpiRow() {
  const { products, categories, lowStock, outOfStock, soldThisWeek, soldChangePercent } =
    stockSummary
  const change = `${soldChangePercent > 0 ? '+' : ''}${soldChangePercent}%`

  return (
    <section aria-labelledby="kpi-title" className={styles.row}>
      <h2 id="kpi-title" className="visually-hidden">
        Stock summary
      </h2>
      <KpiCard
        icon="package"
        neutralIcon
        label="Products"
        value={products}
        caption={`Across ${categories} categories`}
      />
      <KpiCard
        icon="alert-triangle"
        tone="warning"
        label="Low stock"
        value={lowStock}
        caption="At or below reorder point"
      />
      <KpiCard
        icon="alert-triangle"
        tone="danger"
        label="Out of stock"
        value={outOfStock}
        caption="Not available to sell"
      />
      <KpiCard
        icon="shopping-bag"
        label="Units sold this week"
        mobileLabel="Sold this week"
        value={soldThisWeek}
        caption={`${change} vs last week`}
      />
    </section>
  )
}
