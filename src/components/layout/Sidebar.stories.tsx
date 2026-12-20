import type { Meta, StoryObj } from '@storybook/react-vite'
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
