import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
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

// ── Tests ────────────────────────────────────────────────────────────────

/** The label names the input, the helper describes it, and typing updates the value. */
export const LabelHelperAndTyping: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Quantity to order')
    await expect(input).toHaveAccessibleDescription('Suggested: 36 units.')
    await expect(input).not.toHaveAttribute('aria-invalid')

    await userEvent.clear(input)
    await userEvent.type(input, '48')
    await expect(input).toHaveValue(48)
  },
}

/** Error: aria-invalid, and the error message replaces the helper as the description. */
export const ErrorIsAnnounced: Story = {
  args: { defaultValue: 0, error: 'Enter a quantity of at least 1.' },
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText('Quantity to order')
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(input).toHaveAccessibleDescription('Enter a quantity of at least 1.')
    await expect(canvas.queryByText('Suggested: 36 units.')).not.toBeInTheDocument()
  },
}

/** Disabled: can't be focused or typed in. */
export const DisabledCannotType: Story = {
  args: { disabled: true },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Quantity to order')
    await expect(input).toBeDisabled()
    await userEvent.type(input, '9')
    await expect(input).toHaveValue(36)
  },
}

/** The unit suffix is visual only; the label already says what the number means. */
export const SuffixIsDecorative: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('units')).toHaveAttribute('aria-hidden', 'true')
  },
}
