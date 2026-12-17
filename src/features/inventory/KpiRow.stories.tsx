import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { KpiRow } from './KpiRow'

const meta = {
  title: 'Inventory/KpiRow',
  component: KpiRow,
} satisfies Meta<typeof KpiRow>

export default meta
type Story = StoryObj<typeof meta>

/** Desktop: four equal cards, gap 16. */
export const Desktop: Story = {
  decorators: [(Story) => <div style={{ width: 1132 }}>{Story()}</div>],
}

/** Below 1280px: a 2×2 grid, gap 12, equal row heights. Resize the canvas below 1280 to see it. */
export const Mobile: Story = {
  decorators: [(Story) => <div style={{ width: 361 }}>{Story()}</div>],
}

// ── Tests ────────────────────────────────────────────────────────────────

/** A labelled section with the four store figures from the data. */
export const Content: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas }) => {
    const region = canvas.getByRole('region', { name: 'Stock summary' })
    // The last label is shorter below 1280px; the Storybook canvas can be either width.
    const headings = within(region).getAllByRole('heading', { level: 3 })
    await expect(headings).toHaveLength(4)
    await expect(headings[0]).toHaveAccessibleName('Products')
    await expect(headings[1]).toHaveAccessibleName('Low stock')
    await expect(headings[2]).toHaveAccessibleName('Out of stock')
    await expect(headings[3]).toHaveAccessibleName(/^(Units sold|Sold) this week$/)
    for (const value of ['128', '7', '3', '412']) {
      await expect(within(region).getByText(value)).toBeInTheDocument()
    }
    await expect(within(region).getByText('+8% vs last week')).toBeInTheDocument()
  },
}

/** The four cards have the same height (one grid row). */
export const EqualHeights: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvasElement }) => {
    const cards = [...canvasElement.querySelectorAll('section section')]
    await expect(cards).toHaveLength(4)
    const heights = new Set(cards.map((card) => card.getBoundingClientRect().height))
    await expect(heights.size).toBe(1)
  },
}
