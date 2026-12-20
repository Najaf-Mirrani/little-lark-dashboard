import type { Meta, StoryObj } from '@storybook/react-vite'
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
