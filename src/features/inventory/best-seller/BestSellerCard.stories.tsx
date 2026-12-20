import type { Meta, StoryObj } from '@storybook/react-vite'
import { BestSellerCard } from './BestSellerCard'

const meta = {
  title: 'Inventory/BestSellerCard',
  component: BestSellerCard,
} satisfies Meta<typeof BestSellerCard>

export default meta
type Story = StoryObj<typeof meta>

/** Desktop: 320 × 466, as in the chart row. */
export const Desktop: Story = {
  decorators: [
    (Story) => <div style={{ width: 320, height: 466, display: 'grid' }}>{Story()}</div>,
  ],
}

/** Mobile: full width (361 at 393). */
export const Mobile: Story = {
  decorators: [(Story) => <div style={{ width: 361 }}>{Story()}</div>],
}
