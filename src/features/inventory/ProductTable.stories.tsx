import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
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

// ── Tests ────────────────────────────────────────────────────────────────

/** Header + one row per product; stock is sorted ascending (needs attention first). */
export const Structure: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('row')).toHaveLength(4)
    await expect(canvas.getByRole('columnheader', { name: 'Stock' })).toHaveAttribute(
      'aria-sort',
      'ascending',
    )
    const rows = canvas.getAllByRole('row').slice(1)
    await expect(within(rows[0]).getByText('0')).toBeInTheDocument()
    await expect(within(rows[0]).getByText('Out of stock')).toBeInTheDocument()
    await expect(within(rows[1]).getByText('Low stock')).toBeInTheDocument()
    await expect(within(rows[2]).getByText('In stock')).toBeInTheDocument()
  },
}

/** Clicking a product selects its row (and only that row). */
export const ClickSelectsRow: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Sky Hopper biplane' })
    await expect(button).toHaveAttribute('aria-haspopup', 'dialog')
    await userEvent.click(button)
    await expect(button.closest('tr')).toHaveAttribute('data-selected', 'true')
    const selectedRows = canvas
      .getAllByRole('row')
      .filter((row) => row.hasAttribute('data-selected'))
    await expect(selectedRows).toHaveLength(1)
  },
}

/** Keyboard: Tab reaches each row, Enter selects it. */
export const KeyboardSelectsRow: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await userEvent.tab()
    const button = canvas.getByRole('button', { name: 'Rainbow stacking rings' })
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(button.closest('tr')).toHaveAttribute('data-selected', 'true')
  },
}
