import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { SegmentedControl, type SegmentOption } from './SegmentedControl'

type Filter = 'all' | 'low' | 'out'

const filters: SegmentOption<Filter>[] = [
  { value: 'all', label: 'All' },
  { value: 'low', label: 'Low stock' },
  { value: 'out', label: 'Out of stock' },
]

/** Controlled component; the wrapper keeps the selection in story state. */
function FilterControl({ initial = 'all', fullWidth }: { initial?: Filter; fullWidth?: boolean }) {
  const [value, setValue] = useState<Filter>(initial)
  return (
    <SegmentedControl
      label="Filter products"
      options={filters}
      value={value}
      onChange={setValue}
      fullWidth={fullWidth}
    />
  )
}

const meta = {
  title: 'UI/SegmentedControl',
  component: FilterControl,
  args: { initial: 'all', fullWidth: false },
  argTypes: { initial: { control: 'inline-radio', options: ['all', 'low', 'out'] } },
} satisfies Meta<typeof FilterControl>

export default meta
type Story = StoryObj<typeof meta>

/** Click or use the arrow keys: the white background slides to the selected option. */
export const Default: Story = {}

/** Mobile layout: stretches to the container with equal segments. */
export const FullWidth: Story = {
  args: { fullWidth: true },
  decorators: [(Story) => <div style={{ width: 361 }}>{Story()}</div>],
}

/** Left: "Low stock" hovered (label darkens). Right: "Low stock" focused with the keyboard. */
export const HoverAndFocus: Story = {
  parameters: {
    pseudo: {
      hover: ['.state-hover label:nth-of-type(2)'],
      focusVisible: ['.state-focus label:nth-of-type(2) input'],
    },
  },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-6)' }}>
      <div className="state-hover">
        <FilterControl />
      </div>
      <div className="state-focus">
        <FilterControl />
      </div>
    </div>
  ),
}
