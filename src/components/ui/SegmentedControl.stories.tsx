import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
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

// ── Tests ────────────────────────────────────────────────────────────────

/** A named radio group; clicking an option selects it and only it. */
export const ClickSelects: Story = {
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole('radiogroup', { name: 'Filter products' })
    await expect(group).toBeInTheDocument()
    await expect(canvas.getByRole('radio', { name: 'All' })).toBeChecked()

    await userEvent.click(canvas.getByText('Low stock'))
    await expect(canvas.getByRole('radio', { name: 'Low stock' })).toBeChecked()
    await expect(canvas.getByRole('radio', { name: 'All' })).not.toBeChecked()
  },
}

/** Keyboard: Tab enters the group on the selected option, arrow keys move the selection. */
export const ArrowKeysMoveSelection: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('radio', { name: 'All' })).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('radio', { name: 'Low stock' })).toBeChecked()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('radio', { name: 'Out of stock' })).toBeChecked()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('radio', { name: 'Low stock' })).toBeChecked()
  },
}
