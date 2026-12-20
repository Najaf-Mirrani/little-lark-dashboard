import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from '@/components/ui/Card'
import { products } from '@/data/products'
import { ProductList } from './ProductList'

/** Keeps the selected item in story state; tap an item to select it. */
function InteractiveList({ initialSku, width = 361 }: { initialSku?: string; width?: number }) {
  const [selectedSku, setSelectedSku] = useState(initialSku)
  return (
    <Card style={{ overflow: 'hidden', width }}>
      <ProductList
        products={products}
        selectedSku={selectedSku}
        onSelect={(product) => setSelectedSku(product.sku)}
      />
    </Card>
  )
}

const meta = {
  title: 'Inventory/ProductList',
  component: InteractiveList,
  argTypes: { width: { control: { type: 'range', min: 288, max: 448 } } },
} satisfies Meta<typeof InteractiveList>

export default meta
type Story = StoryObj<typeof meta>

/** Mobile list at 393 (361 inside the page padding). Low stock text is amber; out of stock has none. */
export const Default: Story = {}

export const Selected: Story = { args: { initialSku: 'TOY-1042' } }

/** Narrowest phone (320): long names wrap to two lines. */
export const Narrow: Story = { args: { width: 288 } }
