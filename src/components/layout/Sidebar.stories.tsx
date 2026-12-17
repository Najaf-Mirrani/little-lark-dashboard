import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Sidebar } from './Sidebar'

const meta = {
  title: 'Layout/Sidebar',
  component: Sidebar,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div style={{ width: 232, height: 800, padding: 'var(--space-3)', boxSizing: 'content-box' }}>
        {Story()}
      </div>
    ),
  ],
} satisfies Meta<typeof Sidebar>

export default meta
type Story = StoryObj<typeof meta>

/** At the 1280×800 viewport height (DECISIONS D13). */
export const Default: Story = {}

// ── Tests ────────────────────────────────────────────────────────────────

/** A labelled nav landmark with the four links; Inventory is the current page. */
export const Landmarks: Story = {
  play: async ({ canvas }) => {
    const nav = canvas.getByRole('navigation', { name: 'Main' })
    const links = within(nav).getAllByRole('link')
    await expect(links.map((link) => link.textContent)).toEqual([
      'Overview',
      'Inventory7 low-stock products',
      'Orders',
      'Settings',
    ])
    await expect(within(nav).getByRole('link', { current: 'page' })).toHaveTextContent('Inventory')
    await expect(canvas.getByRole('button', { name: 'Account options' })).toBeInTheDocument()
  },
}
