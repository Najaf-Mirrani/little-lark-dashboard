import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Avatar } from './Avatar'

const meta = {
  title: 'UI/Avatar',
  component: Avatar,
  args: { initials: 'RK' },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

/** Decorative: a visible name sits next to it. */
export const Default: Story = {}

/** With `label` it becomes an image with an accessible name. */
export const Labelled: Story = { args: { label: 'Rosa Kramer' } }

// ── Tests ────────────────────────────────────────────────────────────────

/** Without a label the avatar is hidden from assistive technology. */
export const DecorativeIsHidden: Story = {
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.queryByRole('img')).not.toBeInTheDocument()
    await expect(canvasElement.firstElementChild).toHaveAttribute('aria-hidden', 'true')
  },
}

/** With a label it is an image with that name. */
export const LabelledIsAnImage: Story = {
  args: { label: 'Rosa Kramer' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Rosa Kramer' })).toHaveTextContent('RK')
  },
}
