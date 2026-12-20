import type { Meta, StoryObj } from '@storybook/react-vite'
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
