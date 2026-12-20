import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProductsCard } from './ProductsCard'

/** Keeps the selected product in story state (the page opens the restock panel instead). */
function InteractiveCard() {
  const [selectedSku, setSelectedSku] = useState<string>()
  return (
    <ProductsCard selectedSku={selectedSku} onSelect={(product) => setSelectedSku(product.sku)} />
  )
}

const meta = {
  title: 'Inventory/ProductsCard',
  component: InteractiveCard,
} satisfies Meta<typeof InteractiveCard>

export default meta
type Story = StoryObj<typeof meta>

/** Desktop: header with the filter on the right, then the table (1132 wide in Figma). */
export const Desktop: Story = {
  decorators: [(Story) => <div style={{ width: 1132 }}>{Story()}</div>],
}

/** Mobile (below 1280px): stacked header, full-width filter, product list. */
export const Mobile: Story = {
  decorators: [(Story) => <div style={{ width: 361 }}>{Story()}</div>],
}
