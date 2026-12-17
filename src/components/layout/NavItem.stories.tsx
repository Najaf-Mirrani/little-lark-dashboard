import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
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

// ── Tests ────────────────────────────────────────────────────────────────

/** The current page is marked aria-current; the count is announced with its meaning. */
export const ActiveIsCurrentPage: Story = {
  args: { active: true, count: 7, countLabel: 'low-stock products' },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Inventory 7 low-stock products' })
    await expect(link).toHaveAttribute('aria-current', 'page')
    await expect(link).toHaveAttribute('href', '#')
  },
}

/** Other items are plain links, reachable with Tab. */
export const InactiveIsALink: Story = {
  args: { icon: 'layout-dashboard', label: 'Overview' },
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: 'Overview' })
    await expect(link).not.toHaveAttribute('aria-current')
    await userEvent.tab()
    await expect(link).toHaveFocus()
  },
}
