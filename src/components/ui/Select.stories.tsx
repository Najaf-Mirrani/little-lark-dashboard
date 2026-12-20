import { useState, type ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { StateGrid } from '@/stories/StateGrid'
import { pseudoStateParameters } from '@/stories/states'
import { Select, type SelectOption } from './Select'

const suppliers: SelectOption[] = [
  { value: 'tiny-steps', label: 'Tiny Steps Toys BV · delivers in 5–7 days' },
  { value: 'happy-hands', label: 'Happy Hands Trading' },
  { value: 'nordic-play', label: 'Nordic Play Supply' },
]

/** Select is controlled; this wrapper keeps its value in story state. */
function ControlledSelect(props: Omit<ComponentProps<typeof Select>, 'value' | 'onChange'>) {
  const [value, setValue] = useState(props.options[0].value)
  return <Select {...props} value={value} onChange={setValue} />
}

const meta = {
  title: 'UI/Select',
  component: ControlledSelect,
  args: { label: 'Supplier', icon: 'truck', options: suppliers },
  decorators: [(Story) => <div style={{ width: 390 }}>{Story()}</div>],
} satisfies Meta<typeof ControlledSelect>

export default meta
type Story = StoryObj<typeof meta>

/** Open it to see the customisable select list (Chrome): popover shadow, fade and slide. */
export const Default: Story = {}

export const WithoutIcon: Story = { args: { icon: undefined } }

export const Disabled: Story = { args: { disabled: true } }

export const States: Story = {
  parameters: pseudoStateParameters,
  decorators: [(Story) => Story()],
  render: () => (
    <StateGrid
      states={['default', 'hover', 'pressed', 'focus', 'disabled']}
      rows={[
        {
          label: 'select',
          render: (state) => (
            <div style={{ width: 240 }}>
              <ControlledSelect
                label="Supplier"
                icon="truck"
                options={suppliers}
                disabled={state === 'disabled'}
              />
            </div>
          ),
        },
      ]}
    />
  ),
}
