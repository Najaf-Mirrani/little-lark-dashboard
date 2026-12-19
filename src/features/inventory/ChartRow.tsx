import { BestSellerCard } from './best-seller/BestSellerCard'
import { SalesChartCard } from './chart/SalesChartCard'
import styles from './ChartRow.module.css'

/** Figma "Chart row" (42:722): chart card (fluid) + best seller (320), stacked on mobile. */
export function ChartRow() {
  return (
    <div className={styles.row}>
      <SalesChartCard />
      <BestSellerCard />
    </div>
  )
}
