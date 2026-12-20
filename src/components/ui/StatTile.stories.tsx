import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatTile } from './StatTile'

const meta = {
  title: 'UI/StatTile',
  component: StatTile,
  args: { label: 'Sold, last 4 weeks', value: 38, caption: 'About 10 a week' },
  decorators: [(Story) => <div style={{ width: 189 }}>{Story()}</div>],
} satisfies Meta<typeof StatTile>

export default meta
type Story = StoryObj<typeof meta>

export const WithCaption: Story = {}

export const WithoutCaption: Story = { args: { label: 'In stock', value: 4, caption: undefined } }

/** As in the side panel: two tiles side by side, equal height. */
export const Pair: Story = {
  decorators: [(Story) => <div style={{ width: 390 }}>{Story()}</div>],
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
      <div style={{ flex: 1, display: 'grid' }}>
        <StatTile label="In stock" value={4} />
      </div>
      <div style={{ flex: 1, display: 'grid' }}>
        <StatTile label="Sold, last 4 weeks" value={38} caption="About 10 a week" />
      </div>
    </div>
  ),
}
