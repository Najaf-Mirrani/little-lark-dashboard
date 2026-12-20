import type { Meta, StoryObj } from '@storybook/react-vite'
import type { Category } from '@/data/products'
import { ProductThumbnail } from './ProductThumbnail'

const categories: Category[] = ['Toys', 'Books', 'Clothing', 'Baby care']

const meta = {
  title: 'Inventory/ProductThumbnail',
  component: ProductThumbnail,
  args: { name: 'Rainbow stacking rings', category: 'Toys', size: 'md' },
  argTypes: {
    category: { control: 'inline-radio', options: categories },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
  },
} satisfies Meta<typeof ProductThumbnail>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Tone per category: Toys blue, Books teal, Clothing amber, Baby care green. 32px and 44px. */
export const Tones: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, max-content)',
        gap: 'var(--space-3)',
      }}
    >
      {(['md', 'lg'] as const).flatMap((size) =>
        categories.map((category) => (
          <ProductThumbnail key={size + category} name={category} category={category} size={size} />
        )),
      )}
    </div>
  ),
}
