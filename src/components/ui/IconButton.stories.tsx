import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { StateGrid } from '@/stories/StateGrid'
import { pseudoStateParameters } from '@/stories/states'
import { IconButton } from './IconButton'

const meta = {
  title: 'UI/IconButton',
  component: IconButton,
  args: { icon: 'x', label: 'Close' },
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** The icon buttons used in the app: panel close, viewer controls and the mobile menu. */
export const InUse: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
      <IconButton icon="x" label="Close" />
      <IconButton icon="zoom-in" label="Zoom in" />
      <IconButton icon="zoom-out" label="Zoom out" disabled />
      <IconButton icon="rotate-ccw" label="Rotate left" />
      <IconButton icon="rotate-cw" label="Rotate right" />
      <IconButton icon="menu" label="Open menu" />
    </div>
  ),
}

export const States: Story = {
  parameters: pseudoStateParameters,
  render: () => (
    <StateGrid
      rows={[
        {
          label: 'icon button',
          render: (state) => <IconButton icon="x" label="Close" disabled={state === 'disabled'} />,
        },
      ]}
    />
  ),
}

// ── Tests ────────────────────────────────────────────────────────────────

/** The label becomes the accessible name; the button works with the mouse and keyboard. */
export const AccessibleNameAndClick: Story = {
  args: { onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Close' })
    await expect(button).toHaveAttribute('type', 'button')
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalledTimes(2)
  },
}

/** Disabled (the zoom-out button at 1×): no click. */
export const DisabledDoesNothing: Story = {
  args: { icon: 'zoom-out', label: 'Zoom out', disabled: true, onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Zoom out' })
    await expect(button).toBeDisabled()
    await userEvent.click(button)
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}
