import { useState } from 'react'
import type { Product } from '@/data/products'
import { ChartRow } from './ChartRow'
import { KpiRow } from './kpi/KpiRow'
import { PageHeader } from './PageHeader'
import { ProductsCard } from './products/ProductsCard'
import { RestockPanel } from './restock/RestockPanel'

/** The inventory dashboard page. */
export function InventoryPage() {
  const [panelProduct, setPanelProduct] = useState<Product>()
  const [panelOpen, setPanelOpen] = useState(false)

  function openPanel(product: Product) {
    setPanelProduct(product)
    setPanelOpen(true)
  }

  return (
    <>
      <PageHeader />
      <KpiRow />
      <ChartRow />
      {/* The row stays selected while its panel is open (Figma 7:565). */}
      <ProductsCard selectedSku={panelOpen ? panelProduct?.sku : undefined} onSelect={openPanel} />
      <RestockPanel product={panelProduct} open={panelOpen} onClose={() => setPanelOpen(false)} />
    </>
  )
}
