import type { Meta, StoryObj } from '@storybook/react-vite'
import { StateGrid } from '@/stories/StateGrid'
import { pseudoStateParameters } from '@/stories/states'
import { InputField } from './InputField'

const meta = {
  title: 'UI/InputField',
  component: InputField,
  args: {
    label: 'Quantity to order',
    suffix: 'units',
    helper: 'Suggested: 36 units.',
    type: 'number',
    defaultValue: 36,
  },
  decorators: [(Story) => <div style={{ width: 360 }}>{Story()}</div>],
} satisfies Meta<typeof InputField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** 2px border/danger; the helper becomes the error message, linked with aria-describedby. */
export const WithError: Story = {
  args: { defaultValue: 0, error: 'Enter a quantity of at least 1.' },
}

export const Disabled: Story = { args: { disabled: true } }

/** Default, focus (forced with the pseudo-states add-on), error and disabled. */
export const States: Story = {
  parameters: pseudoStateParameters,
  decorators: [(Story) => Story()],
  render: () => (
    <StateGrid
      states={['default', 'focus', 'disabled']}
      rows={[
        {
          label: 'field',
          render: (state) => (
            <InputField
              label="Label"
              suffix="units"
              helper="Helper text"
              defaultValue="Value"
              disabled={state === 'disabled'}
            />
          ),
        },
        {
          label: 'error',
          render: (state) => (
            <InputField
              label="Label"
              suffix="units"
              error="Helper text"
              defaultValue="Value"
              disabled={state === 'disabled'}
            />
          ),
        },
      ]}
    />
  ),
}
