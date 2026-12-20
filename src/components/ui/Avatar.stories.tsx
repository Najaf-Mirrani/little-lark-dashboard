import type { Meta, StoryObj } from '@storybook/react-vite'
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
