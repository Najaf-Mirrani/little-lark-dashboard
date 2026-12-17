import { KpiRow } from './KpiRow'
import { PageHeader } from './PageHeader'
import { SalesChartCard } from './SalesChartCard'

/** The inventory dashboard page. Sections are added step by step (docs/PLAN.md). */
export function InventoryPage() {
  return (
    <>
      <PageHeader />
      <KpiRow />
      <SalesChartCard />
    </>
  )
}
