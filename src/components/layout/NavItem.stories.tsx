import type { Meta, StoryObj } from '@storybook/react-vite'
import { StateGrid } from '@/stories/StateGrid'
import { pseudoStateParameters } from '@/stories/states'
import { NavItem } from './NavItem'

const meta = {
  title: 'Layout/NavItem',
  component: NavItem,
  args: { icon: 'package', label: 'Inventory', href: '#', active: false },
  decorators: [(Story) => <div style={{ width: 206 }}>{Story()}</div>],
} satisfies Meta<typeof NavItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { icon: 'layout-dashboard', label: 'Overview' } }

/** Current page: accent colours and aria-current="page". The count pill turns white. */
export const Active: Story = {
  args: { active: true, count: 7, countLabel: 'low-stock products' },
}

export const States: Story = {
  parameters: pseudoStateParameters,
  decorators: [(Story) => Story()],
  render: () => (
    <StateGrid
      states={['default', 'hover', 'pressed', 'focus']}
      rows={[
        {
          label: 'default',
          render: () => (
            <div style={{ width: 206 }}>
              <NavItem icon="layout-dashboard" label="Overview" href="#" />
            </div>
          ),
        },
        {
          label: 'active',
          render: () => (
            <div style={{ width: 206 }}>
              <NavItem icon="package" label="Inventory" href="#" active count={7} />
            </div>
          ),
        },
      ]}
    />
  ),
}
