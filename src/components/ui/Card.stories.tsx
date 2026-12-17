import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Card } from './Card'

const meta = {
  title: 'UI/Card',
  component: Card,
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

/** The shared card surface. Padding differs per card, so the caller sets it. */
export const Default: Story = {
  render: () => (
    <Card style={{ width: 320, padding: 'var(--space-4) var(--space-5)' }}>
      <h2 className="text-heading-card">Card title</h2>
      <p className="text-small" style={{ color: 'var(--color-text-tertiary)' }}>
        bg/surface · border/default · radius/lg · Elevation/Card
      </p>
    </Card>
  ),
}

// ── Tests ────────────────────────────────────────────────────────────────

/** A card is a section with the card shadow. */
export const IsASection: Story = {
  render: Default.render,
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('section')!
    await expect(card).toBeInTheDocument()
    await expect(getComputedStyle(card).boxShadow).not.toBe('none')
  },
}
