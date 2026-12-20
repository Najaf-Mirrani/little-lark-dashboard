import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { products, type Product } from '@/data/products'
import { ProductsCard } from '@/features/inventory/products/ProductsCard'
import { RestockPanel } from './RestockPanel'

/** The products card and the panel, wired as on the page: a row opens its product. */
function TableWithPanel({ initialSku }: { initialSku?: string }) {
  const [product, setProduct] = useState(products.find((item) => item.sku === initialSku))
  const [open, setOpen] = useState(Boolean(initialSku))
  return (
    <>
      <ProductsCard
        selectedSku={open ? product?.sku : undefined}
        onSelect={(next: Product) => {
          setProduct(next)
          setOpen(true)
        }}
      />
      <RestockPanel product={product} open={open} onClose={() => setOpen(false)} />
    </>
  )
}

const meta = {
  title: 'Inventory/RestockPanel',
  component: TableWithPanel,
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div style={{ padding: 16 }}>{Story()}</div>],
} satisfies Meta<typeof TableWithPanel>

export default meta
type Story = StoryObj<typeof meta>

/** Figma 7:565: the panel open for Rainbow stacking rings. Click any row to open it. */
export const Open: Story = { args: { initialSku: 'TOY-1042' } }

/** Closed: click a row to slide the panel in. */
export const FromTheTable: Story = {}
