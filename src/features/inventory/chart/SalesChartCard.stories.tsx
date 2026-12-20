import type { Meta, StoryObj } from '@storybook/react-vite'
import { SalesChartCard } from './SalesChartCard'

const meta = {
  title: 'Inventory/SalesChartCard',
  component: SalesChartCard,
} satisfies Meta<typeof SalesChartCard>

export default meta
type Story = StoryObj<typeof meta>

/** Desktop card width (796 in Figma, next to the best seller). Hover or Tab to the weeks. */
export const Desktop: Story = {
  decorators: [(Story) => <div style={{ width: 796, display: 'flex' }}>{Story()}</div>],
}

/** Mobile card (361 wide). Below 1280px the plot is 158 high, labels are short, no legend. */
export const Mobile: Story = {
  decorators: [(Story) => <div style={{ width: 361 }}>{Story()}</div>],
}
