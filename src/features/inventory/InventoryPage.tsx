import { KpiRow } from './KpiRow'
import { PageHeader } from './PageHeader'

/** The inventory dashboard page. Sections are added step by step (docs/PLAN.md). */
export function InventoryPage() {
  return (
    <>
      <PageHeader />
      <KpiRow />
    </>
  )
}
