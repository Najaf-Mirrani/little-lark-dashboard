import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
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
