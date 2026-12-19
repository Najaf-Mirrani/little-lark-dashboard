import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { ChartTooltip } from './ChartTooltip'

const meta = {
  title: 'Inventory/ChartTooltip',
  component: ChartTooltip,
  args: { id: 'tooltip', title: 'Week 48 · 23–29 Nov', value: '412 units sold · +8%' },
} satisfies Meta<typeof ChartTooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** First week: no change to compare with (DECISIONS D8). */
export const FirstWeek: Story = { args: { title: 'Week 43 · 19–25 Oct', value: '268 units sold' } }

// ── Tests ────────────────────────────────────────────────────────────────

/** role="tooltip" with the id the focused week points to via aria-describedby. */
export const IsATooltip: Story = {
  play: async ({ canvas }) => {
    const tooltip = canvas.getByRole('tooltip')
    await expect(tooltip).toHaveAttribute('id', 'tooltip')
    await expect(tooltip).toHaveTextContent('Week 48 · 23–29 Nov412 units sold · +8%')
  },
}
