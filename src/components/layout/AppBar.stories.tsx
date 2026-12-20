import type { Meta, StoryObj } from '@storybook/react-vite'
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
