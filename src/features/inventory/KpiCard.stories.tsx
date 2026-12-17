import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { KpiCard } from './KpiCard'

const meta = {
  title: 'Inventory/KpiCard',
  component: KpiCard,
  args: {
    icon: 'package',
    label: 'Products',
    value: 128,
    caption: 'Across 4 categories',
    tone: 'accent',
  },
  argTypes: { tone: { control: 'inline-radio', options: ['accent', 'warning', 'danger'] } },
  decorators: [(Story) => <div style={{ width: 260 }}>{Story()}</div>],
} satisfies Meta<typeof KpiCard>

export default meta
type Story = StoryObj<typeof meta>

export const Accent: Story = {}

export const Warning: Story = {
  args: {
    icon: 'alert-triangle',
    label: 'Low stock',
    value: 7,
    caption: 'At or below reorder point',
    tone: 'warning',
  },
}

export const Danger: Story = {
  args: {
    icon: 'alert-triangle',
    label: 'Out of stock',
    value: 3,
    caption: 'Not available to sell',
    tone: 'danger',
  },
}

/** The dashboard's KPI row. */
export const Row: Story = {
  decorators: [(Story) => Story()],
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 'var(--space-4)',
        width: 1160,
      }}
    >
      <KpiCard icon="package" label="Products" value={128} caption="Across 4 categories" />
      <KpiCard
        icon="alert-triangle"
        tone="warning"
        label="Low stock"
        value={7}
        caption="At or below reorder point"
      />
      <KpiCard
        icon="alert-triangle"
        tone="danger"
        label="Out of stock"
        value={3}
        caption="Not available to sell"
      />
      <KpiCard
        icon="shopping-bag"
        label="Units sold this week"
        value={412}
        caption="+8% vs last week"
      />
    </div>
  ),
}

// ── Tests ────────────────────────────────────────────────────────────────

/** Label as a heading, the value with tabular figures, and the caption. */
export const Content: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Products' })).toBeInTheDocument()
    const value = canvas.getByText('128')
    await expect(getComputedStyle(value).fontVariantNumeric).toContain('tabular-nums')
    await expect(canvas.getByText('Across 4 categories')).toBeInTheDocument()
  },
}
