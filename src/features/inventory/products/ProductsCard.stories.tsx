import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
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

// ── Tests ────────────────────────────────────────────────────────────────

const rowNames = (canvas: Parameters<NonNullable<Story['play']>>[0]['canvas']) =>
  Array.from(
    canvas.getByRole('table', { name: 'Products' }).querySelectorAll('tbody tr'),
    (row) => row.querySelector('button')?.textContent,
  )

/** All products, needs-attention first (stock ascending), as in Figma. */
export const ShowsAllByDefault: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radio', { name: 'All' })).toBeChecked()
    await expect(rowNames(canvas)).toEqual([
      'Bedtime stories box set',
      'Rainbow stacking rings',
      'Sky Hopper biplane',
    ])
    await expect(canvas.getByRole('status')).toHaveTextContent('3 products shown')
  },
}

/** The filter works (DECISIONS D2) and is announced; arrow keys move between options. */
export const FilterByStock: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'Low stock' }))
    await expect(rowNames(canvas)).toEqual(['Rainbow stacking rings'])
    await expect(canvas.getByRole('status')).toHaveTextContent('1 product shown')

    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('radio', { name: 'Out of stock' })).toBeChecked()
    await expect(rowNames(canvas)).toEqual(['Bedtime stories box set'])

    await userEvent.click(canvas.getByRole('radio', { name: 'All' }))
    await expect(rowNames(canvas)).toHaveLength(3)
  },
}

/** A row opens the restock panel with Enter, and stays marked as selected. */
export const SelectRowWithKeyboard: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas, userEvent }) => {
    const row = canvas.getByRole('button', { name: 'Rainbow stacking rings' })
    row.focus()
    await userEvent.keyboard('{Enter}')
    await expect(row.closest('tr')).toHaveAttribute('data-selected', 'true')
  },
}
