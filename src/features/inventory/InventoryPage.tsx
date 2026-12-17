import { useState } from 'react'
import { ChartRow } from './ChartRow'
import { KpiRow } from './KpiRow'
import { PageHeader } from './PageHeader'
import { ProductsCard } from './ProductsCard'

/** The inventory dashboard page. Sections are added step by step (docs/PLAN.md). */
export function InventoryPage() {
  // The product whose restock panel is open; the panel itself comes in step 8.
  const [selectedSku, setSelectedSku] = useState<string>()

  return (
    <>
      <PageHeader />
      <KpiRow />
      <ChartRow />
      <ProductsCard selectedSku={selectedSku} onSelect={(product) => setSelectedSku(product.sku)} />
    </>
  )
}
