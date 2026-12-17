import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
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

// ── Tests ────────────────────────────────────────────────────────────────

/** Every icon renders a decorative, non-focusable SVG at the requested size. */
export const RendersEveryIcon: Story = {
  render: AllIcons.render,
  play: async ({ canvasElement }) => {
    const svgs = canvasElement.querySelectorAll('svg')
    await expect(svgs).toHaveLength(names.length)
    for (const svg of svgs) {
      await expect(svg).toHaveAttribute('aria-hidden', 'true')
      await expect(svg).toHaveAttribute('focusable', 'false')
      await expect(svg.querySelectorAll('path').length).toBeGreaterThan(0)
    }
  },
}

/** The stroke stays 1.75px at 14px (non-scaling stroke), as in Figma. */
export const StrokeDoesNotScale: Story = {
  args: { name: 'truck', size: 14 },
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector('svg')!
    await expect(svg).toHaveAttribute('width', '14')
    await expect(getComputedStyle(svg).strokeWidth).toBe('1.75px')
    await expect(getComputedStyle(svg.querySelector('path')!).vectorEffect).toBe(
      'non-scaling-stroke',
    )
  },
}
