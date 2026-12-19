import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Badge } from './Badge'

const meta = {
  title: 'UI/Badge',
  component: Badge,
  args: { tone: 'success', meter: 3, children: 'In stock' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['success', 'warning', 'danger', 'info', 'neutral'] },
    meter: { control: 'inline-radio', options: [undefined, 0, 1, 2, 3] },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** All tones. Stock tones show the 3-bar meter; empty bars are at 30% opacity. */
export const Tones: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
      <Badge tone="success" meter={3}>
        Status
      </Badge>
      <Badge tone="warning" meter={1}>
        Status
      </Badge>
      <Badge tone="danger" meter={0}>
        Status
      </Badge>
      <Badge tone="info" icon="rotate-3d">
        Status
      </Badge>
      <Badge tone="neutral" icon="rotate-3d">
        Status
      </Badge>
      <Badge tone="info">360° view</Badge>
    </div>
  ),
}

// ── Tests ────────────────────────────────────────────────────────────────

/** The meter is decorative: the label alone carries the meaning. */
export const MeterIsDecorative: Story = {
  play: async ({ canvasElement }) => {
    const hidden = canvasElement.querySelectorAll('[aria-hidden="true"]')
    await expect(hidden.length).toBeGreaterThan(0)
    await expect(canvasElement).toHaveTextContent('In stock')
  },
}
