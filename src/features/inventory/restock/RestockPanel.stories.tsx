import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor, within } from 'storybook/test'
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

// ── Tests ────────────────────────────────────────────────────────────────

const dialog = () => within(document.body).getByRole('dialog', { hidden: true })

async function openRow(
  canvas: Parameters<NonNullable<Story['play']>>[0]['canvas'],
  userEvent: Parameters<NonNullable<Story['play']>>[0]['userEvent'],
  name: string,
) {
  const row = canvas.getByRole('button', { name })
  await userEvent.click(row)
  await waitFor(() => expect(dialog()).toHaveAttribute('open'))
  return row
}

/** A row opens a modal dialog named after the product, with Figma's numbers; the row stays selected. */
export const OpensFromRow: Story = {
  play: async ({ canvas, userEvent }) => {
    const row = await openRow(canvas, userEvent, 'Rainbow stacking rings')
    const panel = within(dialog())
    await expect(dialog()).toHaveAccessibleName('Rainbow stacking rings')
    await expect(dialog()).toHaveAccessibleDescription('Order more stock from the supplier.')
    await expect(dialog().matches(':modal')).toBe(true)
    await expect(panel.getByText('SKU TOY-1042 · Toys · 6–18 months')).toBeInTheDocument()
    await expect(panel.getByText('About 10 a week')).toBeInTheDocument()
    await expect(panel.getByRole('textbox', { name: 'Quantity to order' })).toHaveValue('36')
    await expect(panel.getByText('Suggested: 36 units.')).toBeInTheDocument()
    await expect(panel.getByRole('combobox', { name: 'Supplier' })).toHaveDisplayValue(
      'Tiny Steps Toys BV · delivers in 5–7 days',
    )
    await expect(row.closest('tr')).toHaveAttribute('data-selected', 'true')
  },
}

/** Suggested quantities per product (Figma Handoff): 32, 36 and 20. */
export const SuggestedQuantities: Story = {
  play: async ({ canvas, userEvent }) => {
    for (const [name, suggested] of [
      ['Bedtime stories box set', '32'],
      ['Rainbow stacking rings', '36'],
      ['Sky Hopper biplane', '20'],
    ]) {
      await openRow(canvas, userEvent, name)
      const panel = within(dialog())
      await expect(panel.getByRole('textbox', { name: 'Quantity to order' })).toHaveValue(suggested)
      await userEvent.click(panel.getByRole('button', { name: 'Cancel' }))
      await waitFor(() => expect(dialog()).not.toHaveAttribute('open'))
    }
  },
}

/** ✕, Cancel and Place reorder close it; focus goes back to the row, which is no longer selected. */
export const ClosesAndReturnsFocus: Story = {
  play: async ({ canvas, userEvent }) => {
    for (const button of ['Close', 'Cancel', 'Place reorder']) {
      const row = await openRow(canvas, userEvent, 'Sky Hopper biplane')
      await userEvent.click(within(dialog()).getByRole('button', { name: button }))
      await waitFor(() => expect(dialog()).not.toHaveAttribute('open'))
      await expect(row).toHaveFocus()
      await expect(row.closest('tr')).not.toHaveAttribute('data-selected')
    }
  },
}

/** A click on the scrim (the dialog element itself, outside the panel content) closes it. */
export const ScrimClickCloses: Story = {
  play: async ({ canvas, userEvent }) => {
    await openRow(canvas, userEvent, 'Bedtime stories box set')
    await userEvent.click(dialog())
    await waitFor(() => expect(dialog()).not.toHaveAttribute('open'))
  },
}

/** A close event that arrives late, after another row reopened the panel, doesn't close it again. */
export const LateCloseEventIsIgnored: Story = {
  play: async ({ canvas, userEvent }) => {
    const row = await openRow(canvas, userEvent, 'Rainbow stacking rings')
    dialog().dispatchEvent(new Event('close'))
    await expect(dialog()).toHaveAttribute('open')
    await expect(row.closest('tr')).toHaveAttribute('data-selected', 'true')
  },
}

/** Quantity must be a whole number ≥ 1 (DECISIONS D10); otherwise the panel stays open. */
export const QuantityValidation: Story = {
  play: async ({ canvas, userEvent }) => {
    await openRow(canvas, userEvent, 'Rainbow stacking rings')
    const panel = within(dialog())
    const quantity = panel.getByRole('textbox', { name: 'Quantity to order' })
    await userEvent.clear(quantity)
    await userEvent.type(quantity, '0')
    await userEvent.click(panel.getByRole('button', { name: 'Place reorder' }))
    await expect(dialog()).toHaveAttribute('open')
    await expect(quantity).toHaveAttribute('aria-invalid', 'true')
    await expect(quantity).toHaveAccessibleDescription('Enter a quantity of at least 1.')

    await userEvent.clear(quantity)
    await userEvent.type(quantity, '12')
    await expect(quantity).not.toHaveAttribute('aria-invalid')
    await userEvent.click(panel.getByRole('button', { name: 'Place reorder' }))
    await waitFor(() => expect(dialog()).not.toHaveAttribute('open'))
  },
}

/** Only the default supplier has a delivery time (DECISIONS D9). */
export const SupplierOptions: Story = {
  play: async ({ canvas, userEvent }) => {
    await openRow(canvas, userEvent, 'Rainbow stacking rings')
    const options = within(dialog()).getAllByRole('option', { hidden: true })
    await expect(options.map((option) => option.textContent)).toEqual([
      'Tiny Steps Toys BV · delivers in 5–7 days',
      'Happy Hands Trading',
      'Nordic Play Supply',
    ])
  },
}
