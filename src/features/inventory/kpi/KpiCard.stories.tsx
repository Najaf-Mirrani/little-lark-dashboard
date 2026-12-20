import type { Meta, StoryObj } from '@storybook/react-vite'
import { KpiCard } from './KpiCard'

const meta = {
  title: 'Inventory/KpiCard',
  component: KpiCard,
  args: {
    icon: 'package',
    label: 'Products',
    value: 128,
    caption: 'Across 4 categories',
    tone: 'accent',
  },
  argTypes: { tone: { control: 'inline-radio', options: ['accent', 'warning', 'danger'] } },
  decorators: [(Story) => <div style={{ width: 260 }}>{Story()}</div>],
} satisfies Meta<typeof KpiCard>

export default meta
type Story = StoryObj<typeof meta>

export const Accent: Story = {}

/** As the Products card on the dashboard: blue tile, icon in icon/primary (Figma 6:220). */
export const NeutralIcon: Story = { args: { neutralIcon: true } }

export const Warning: Story = {
  args: {
    icon: 'alert-triangle',
    label: 'Low stock',
    value: 7,
    caption: 'At or below reorder point',
    tone: 'warning',
  },
}

export const Danger: Story = {
  args: {
    icon: 'alert-triangle',
    label: 'Out of stock',
    value: 3,
    caption: 'Not available to sell',
    tone: 'danger',
  },
}
