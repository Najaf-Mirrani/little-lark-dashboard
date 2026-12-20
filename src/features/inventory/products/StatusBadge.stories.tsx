import type { Meta, StoryObj } from '@storybook/react-vite'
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
