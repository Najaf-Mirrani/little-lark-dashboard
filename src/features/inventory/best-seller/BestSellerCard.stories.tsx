import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { BestSellerCard } from './BestSellerCard'

const meta = {
  title: 'Inventory/BestSellerCard',
  component: BestSellerCard,
} satisfies Meta<typeof BestSellerCard>

export default meta
type Story = StoryObj<typeof meta>

/** Desktop: 320 × 466, as in the chart row. */
export const Desktop: Story = {
  decorators: [
    (Story) => <div style={{ width: 320, height: 466, display: 'grid' }}>{Story()}</div>,
  ],
}

/** Mobile: full width (361 at 393). */
export const Mobile: Story = {
  decorators: [(Story) => <div style={{ width: 361 }}>{Story()}</div>],
}

// ── Tests ────────────────────────────────────────────────────────────────

/** A named region with the product, its stock status and the 360° chip. */
export const Content: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Best seller' })).toBeInTheDocument()
    await expect(canvas.getByText('Sky Hopper biplane')).toBeInTheDocument()
    await expect(canvas.getByText('TOY-2087 · 18 sold this week')).toBeInTheDocument()
    await expect(canvas.getByText('In stock')).toBeInTheDocument()
    await expect(canvas.getByText('360° view')).toBeInTheDocument()
  },
}

/**
 * The rotate buttons turn the toy 45° each way and wrap around 360°. Checked through the
 * status line, which works the same with the 3D model, while it loads, or on the renders.
 */
export const RotateButtons: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas, userEvent }) => {
    const status = canvas.getByRole('status')
    await expect(status).toHaveTextContent('0°, zoom fit')
    await userEvent.click(canvas.getByRole('button', { name: 'Rotate right 45°' }))
    await expect(status).toHaveTextContent('45°, zoom fit')
    await userEvent.click(canvas.getByRole('button', { name: 'Rotate left 45°' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Rotate left 45°' }))
    await expect(status).toHaveTextContent('315°, zoom fit')
  },
}

/** The toy has a text alternative: the 3D model's alt, or the render's while it loads. */
export const ToyHasTextAlternative: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvasElement }) => {
    const model = canvasElement.querySelector('model-viewer')
    await expect(model).toHaveAttribute(
      'alt',
      expect.stringContaining('Sky Hopper biplane, 3D model'),
    )
    const render = canvasElement.querySelector('img')
    await expect(render?.getAttribute('alt') === '' || render?.alt.includes('seen from 0°')).toBe(
      true,
    )
  },
}

/** Zoom-out is disabled at Fit, zoom-in at 2×; both stay focusable (aria-disabled). */
export const ZoomLimits: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas, userEvent }) => {
    const zoomIn = canvas.getByRole('button', { name: 'Zoom in' })
    const zoomOut = canvas.getByRole('button', { name: 'Zoom out' })
    await expect(zoomOut).toHaveAttribute('aria-disabled', 'true')
    await expect(zoomIn).toHaveAttribute('aria-disabled', 'false')

    await userEvent.click(zoomIn)
    // With the 3D model the camera eases to 2×, so wait for it.
    await waitFor(() => expect(zoomIn).toHaveAttribute('aria-disabled', 'true'), { timeout: 3000 })
    await expect(zoomOut).toHaveAttribute('aria-disabled', 'false')
    await expect(zoomIn).toHaveFocus()
    await expect(canvas.getByRole('status')).toHaveTextContent('0°, zoom 2×')

    await userEvent.click(zoomOut)
    await waitFor(() => expect(zoomOut).toHaveAttribute('aria-disabled', 'true'), { timeout: 3000 })
  },
}
