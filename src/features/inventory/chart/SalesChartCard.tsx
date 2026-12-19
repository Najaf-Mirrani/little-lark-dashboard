import { Card } from '@/components/ui/Card'
import { weeklySales } from '@/data/sales'
import { ChartLegend } from './ChartLegend'
import { SalesChart } from './SalesChart'
import styles from './SalesChartCard.module.css'

const average = weeklySales.reduce((sum, week) => sum + week.units, 0) / weeklySales.length

/** Figma "Chart card · Units sold per week" (6:300 desktop, 14:1025 mobile). */
export function SalesChartCard() {
  return (
    <Card aria-labelledby="sales-title" className={styles.card}>
      <header className={styles.header}>
        <div>
          <h2 id="sales-title" className="text-heading-card">
            Units sold per week
          </h2>
          <p className={`text-small ${styles.subtitle}`}>Last 6 weeks · all categories</p>
        </div>
        <ChartLegend />
      </header>
      <p className="visually-hidden">
        6-week average: {Math.round(average)} units. Use the arrow keys to move between weeks.
      </p>
      <SalesChart data={weeklySales} average={average} />
    </Card>
  )
}
