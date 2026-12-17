import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { TableHeaderCell } from './TableHeaderCell'

const meta = {
  title: 'UI/TableHeaderCell',
  component: TableHeaderCell,
  args: { children: 'Column', align: 'left' },
  argTypes: {
    align: { control: 'inline-radio', options: ['left', 'right'] },
    sorted: { control: 'inline-radio', options: [undefined, 'ascending', 'descending'] },
  },
  // A th needs a table around it.
  decorators: [
    (Story) => (
      <table style={{ width: 120 }}>
        <thead>
          <tr>{Story()}</tr>
        </thead>
      </table>
    ),
  ],
} satisfies Meta<typeof TableHeaderCell>

export default meta
type Story = StoryObj<typeof meta>

export const LeftNotSorted: Story = {}
export const LeftSorted: Story = { args: { sorted: 'ascending' } }
export const RightNotSorted: Story = { args: { align: 'right' } }
export const RightSorted: Story = { args: { align: 'right', sorted: 'ascending' } }

// ── Tests ────────────────────────────────────────────────────────────────

/** A sorted column says so to assistive technology (aria-sort) and shows the sort icon. */
export const SortedIsAnnounced: Story = {
  args: { sorted: 'ascending', children: 'Stock', align: 'right' },
  play: async ({ canvas }) => {
    const header = canvas.getByRole('columnheader', { name: 'Stock' })
    await expect(header).toHaveAttribute('aria-sort', 'ascending')
    await expect(header).toHaveAttribute('scope', 'col')
    await expect(header.querySelector('svg')).toBeInTheDocument()
  },
}

/** An unsorted column has no aria-sort and no icon. */
export const UnsortedHasNoSort: Story = {
  args: { children: 'Price' },
  play: async ({ canvas }) => {
    const header = canvas.getByRole('columnheader', { name: 'Price' })
    await expect(header).not.toHaveAttribute('aria-sort')
    await expect(header.querySelector('svg')).not.toBeInTheDocument()
  },
}
