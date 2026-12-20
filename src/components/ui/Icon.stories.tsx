import type { Meta, StoryObj } from '@storybook/react-vite'
import { Icon, type IconName } from './Icon'
import { iconPaths } from './iconPaths'

const names = Object.keys(iconPaths) as IconName[]

const meta = {
  title: 'UI/Icon',
  component: Icon,
  args: { name: 'package', size: 20 },
  argTypes: {
    name: { control: 'select', options: names },
    size: { control: 'inline-radio', options: [14, 16, 18, 20] },
  },
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Every icon from the Figma set (2:2). The stroke stays 1.75px at all sizes. */
export const AllIcons: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
        gap: 'var(--space-4)',
        color: 'var(--color-icon-primary)',
      }}
    >
      {names.map((name) => (
        <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <Icon name={name} />
          <span className="text-caption">{name}</span>
        </div>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
      {([20, 18, 16, 14] as const).map((size) => (
        <Icon key={size} name="truck" size={size} />
      ))}
    </div>
  ),
}
