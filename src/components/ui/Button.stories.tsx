import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { StateGrid } from '@/stories/StateGrid'
import { pseudoStateParameters } from '@/stories/states'
import { Button, type ButtonVariant } from './Button'

const meta = {
  title: 'UI/Button',
  component: Button,
  args: { children: 'Place reorder', variant: 'primary', onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] },
    icon: { control: 'select', options: [undefined, 'truck', 'package', 'x'] },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Primary: Story = { args: { variant: 'primary', children: 'Place reorder' } }
export const Secondary: Story = { args: { variant: 'secondary', children: 'Cancel' } }
export const Ghost: Story = { args: { variant: 'ghost', children: 'Ghost' } }
export const WithIcon: Story = { args: { icon: 'truck', children: 'With icon' } }

const variants: ButtonVariant[] = ['primary', 'secondary', 'ghost']

/** Every variant × state. Hover, pressed and focus are forced by the pseudo-states add-on. */
export const States: Story = {
  parameters: pseudoStateParameters,
  render: () => (
    <StateGrid
      rows={variants.map((variant) => ({
        label: variant,
        render: (state) => (
          <Button variant={variant} disabled={state === 'disabled'}>
            Button
          </Button>
        ),
      }))}
    />
  ),
}

// ── Tests (run in the Interactions panel) ───────────────────────────────

/** Click and keyboard (Enter, Space) both fire onClick once each. */
export const ClickAndKeyboard: Story = {
  args: { onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Place reorder' })
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await expect(args.onClick).toHaveBeenCalledTimes(2)

    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalledTimes(3)
  },
}

/** A disabled button can't be clicked or focused. */
export const DisabledDoesNothing: Story = {
  args: { onClick: fn(), disabled: true },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Place reorder' })
    await expect(button).toBeDisabled()
    await userEvent.click(button)
    await userEvent.tab()
    await expect(button).not.toHaveFocus()
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}

/** Defaults to type="button" so it never submits a form by accident; the icon is decorative. */
export const TypeAndIcon: Story = {
  args: { icon: 'truck', children: 'With icon' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'With icon' })
    await expect(button).toHaveAttribute('type', 'button')
    await expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  },
}
