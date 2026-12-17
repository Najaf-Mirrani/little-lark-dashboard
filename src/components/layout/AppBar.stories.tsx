import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { AppBar } from './AppBar'

const meta = {
  title: 'Layout/AppBar',
  component: AppBar,
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div style={{ width: 393 }}>{Story()}</div>],
} satisfies Meta<typeof AppBar>

export default meta
type Story = StoryObj<typeof meta>

/** Mobile app bar (Figma 14:922), at the 393 design width. */
export const Default: Story = {}

// ── Tests ────────────────────────────────────────────────────────────────

/** A banner with the store name; the menu button is named, the logo tile is decorative. */
export const Content: Story = {
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('banner')).toHaveTextContent('Little Lark')
    await expect(canvas.getByRole('button', { name: 'Open menu' })).toBeInTheDocument()
    const logo = canvasElement.querySelector('header > span')
    await expect(logo).toHaveAttribute('aria-hidden', 'true')
  },
}
