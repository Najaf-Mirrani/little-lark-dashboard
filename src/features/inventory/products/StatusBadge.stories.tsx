import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { StatusBadge } from './StatusBadge'

const meta = {
  title: 'Inventory/StatusBadge',
  component: StatusBadge,
  args: { stock: 4 },
} satisfies Meta<typeof StatusBadge>

export default meta
type Story = StoryObj<typeof meta>

/** StatusBadge derives the badge from a stock count: 0 → out, 1–10 → low, more → in stock. */
export const FromStock: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
      <StatusBadge stock={0} />
      <StatusBadge stock={4} />
      <StatusBadge stock={10} />
      <StatusBadge stock={11} />
      <StatusBadge stock={54} />
    </div>
  ),
}

// ── Tests ────────────────────────────────────────────────────────────────

/** The stock rule at its boundaries: 0 → out, 1 and 10 → low, 11 → in stock. */
export const StockRuleBoundaries: Story = {
  render: () => (
    <ul style={{ display: 'flex', gap: 'var(--space-3)' }}>
      {[0, 1, 10, 11].map((stock) => (
        <li key={stock} data-testid={`stock-${stock}`}>
          <StatusBadge stock={stock} />
        </li>
      ))}
    </ul>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('stock-0')).toHaveTextContent('Out of stock')
    await expect(canvas.getByTestId('stock-1')).toHaveTextContent('Low stock')
    await expect(canvas.getByTestId('stock-10')).toHaveTextContent('Low stock')
    await expect(canvas.getByTestId('stock-11')).toHaveTextContent('In stock')
  },
}
