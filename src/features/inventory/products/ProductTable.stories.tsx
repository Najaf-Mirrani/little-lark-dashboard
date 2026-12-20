import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from '@/components/ui/Card'
import { products } from '@/data/products'
import { pseudoStateParameters } from '@/stories/states'
import { ProductTable } from './ProductTable'

/** Keeps the selected row in story state; click a row (or Tab + Enter) to select it. */
function InteractiveTable({ initialSku }: { initialSku?: string }) {
  const [selectedSku, setSelectedSku] = useState(initialSku)
  return (
    <Card style={{ overflow: 'hidden', width: 1130 }}>
      <ProductTable
        products={products}
        selectedSku={selectedSku}
        onSelect={(product) => setSelectedSku(product.sku)}
      />
    </Card>
  )
}

const meta = {
  title: 'Inventory/ProductTable',
  component: InteractiveTable,
} satisfies Meta<typeof InteractiveTable>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Selected: bg/selected and a 3px accent bar on the left. */
export const Selected: Story = { args: { initialSku: 'TOY-1042' } }

/** Row 1 hover, row 2 pressed, row 3 keyboard focus (forced with the pseudo-states add-on). */
export const RowStates: Story = {
  parameters: {
    pseudo: {
      ...pseudoStateParameters.pseudo,
      hover: ['tbody tr:nth-child(1)'],
      active: ['tbody tr:nth-child(2)'],
      focusVisible: ['tbody tr:nth-child(3) button'],
    },
  },
}
