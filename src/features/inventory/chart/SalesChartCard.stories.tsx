import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { SalesChartCard } from './SalesChartCard'

const meta = {
  title: 'Inventory/SalesChartCard',
  component: SalesChartCard,
} satisfies Meta<typeof SalesChartCard>

export default meta
type Story = StoryObj<typeof meta>

/** Desktop card width (796 in Figma, next to the best seller). Hover or Tab to the weeks. */
export const Desktop: Story = {
  decorators: [(Story) => <div style={{ width: 796, display: 'flex' }}>{Story()}</div>],
}

/** Mobile card (361 wide). Below 1280px the plot is 158 high, labels are short, no legend. */
export const Mobile: Story = {
  decorators: [(Story) => <div style={{ width: 361 }}>{Story()}</div>],
}

// ── Tests ────────────────────────────────────────────────────────────────

const weekButtons = (canvas: Parameters<NonNullable<Story['play']>>[0]['canvas']) =>
  canvas.getAllByRole('button', { name: /^Week \d+/ })

/** Six weeks; only one is in the tab order (the current week), as a roving tab stop. */
export const OneTabStop: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas }) => {
    const weeks = weekButtons(canvas)
    await expect(weeks).toHaveLength(6)
    await expect(weeks.filter((week) => week.tabIndex === 0)).toHaveLength(1)
    await expect(weeks[5]).toHaveAccessibleName('Week 48, this week')
    await expect(weeks[5]).toHaveAttribute('tabindex', '0')
  },
}

/** Tab focuses W48 and shows its tooltip, exactly as in Figma. */
export const FocusShowsTooltip: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(weekButtons(canvas)[5]).toHaveFocus()
    const tooltip = await canvas.findByRole('tooltip')
    await expect(tooltip).toHaveTextContent('Week 48 · 23–29 Nov')
    await expect(tooltip).toHaveTextContent('412 units sold · +8%')
    // The tooltip's two lines join into the button's description.
    await expect(weekButtons(canvas)[5]).toHaveAccessibleDescription(
      /^Week 48 · 23–29 Nov\s*412 units sold · \+8%$/,
    )
  },
}

/** Arrow keys and Home/End move between weeks; the tooltip follows. W43 has no % change. */
export const ArrowKeysMoveBetweenWeeks: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(weekButtons(canvas)[4]).toHaveFocus()
    await expect(await canvas.findByRole('tooltip')).toHaveTextContent(
      'Week 47 · 16–22 Nov381 units sold · +13%',
    )

    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('tooltip')).toHaveTextContent('336 units sold · −3%')

    await userEvent.keyboard('{Home}')
    await expect(weekButtons(canvas)[0]).toHaveFocus()
    await expect(canvas.getByRole('tooltip')).toHaveTextContent('Week 43 · 19–25 Oct274 units sold')
    await expect(canvas.getByRole('tooltip')).not.toHaveTextContent('%')

    await userEvent.keyboard('{End}')
    await expect(weekButtons(canvas)[5]).toHaveFocus()
    // The roving tab stop follows focus.
    await expect(weekButtons(canvas)[5]).toHaveAttribute('tabindex', '0')
  },
}

/** Escape hides the tooltip without moving focus (WCAG 1.4.13: dismissible). */
export const EscapeHidesTooltip: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    // Present (it may still be fading in, so not checked with toBeVisible).
    await expect(await canvas.findByRole('tooltip')).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('tooltip')).not.toBeInTheDocument()
    await expect(weekButtons(canvas)[5]).toHaveFocus()
  },
}

/** Hovering a week shows its tooltip; leaving the plot hides it. */
export const HoverShowsTooltip: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(weekButtons(canvas)[2])
    await expect(await canvas.findByRole('tooltip')).toHaveTextContent(
      'Week 45 · 2–8 Nov348 units sold · +8%',
    )
    await userEvent.unhover(weekButtons(canvas)[2])
    await waitFor(() => expect(canvas.queryByRole('tooltip')).not.toBeInTheDocument())
  },
}

/** A click doesn't pin the tooltip: it still closes when the mouse leaves the chart. */
export const ClickDoesNotPinTooltip: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas, userEvent }) => {
    const week = weekButtons(canvas)[2]
    await userEvent.click(week)
    await expect(await canvas.findByRole('tooltip')).toHaveTextContent('Week 45')
    await userEvent.unhover(week)
    await waitFor(() => expect(canvas.queryByRole('tooltip')).not.toBeInTheDocument())
  },
}

/** The card is a named region with the legend and an average for screen readers. */
export const Structure: Story = {
  decorators: Desktop.decorators,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Units sold per week' })).toBeInTheDocument()
    await expect(
      canvas.getByText('6-week average: 346 units.', { exact: false }),
    ).toBeInTheDocument()
    // The legend is hidden below 1280px, so include hidden elements.
    const legendItems = canvas.getAllByRole('listitem', { hidden: true })
    await expect(legendItems.map((item) => item.textContent)).toEqual([
      'Units sold',
      '6-week average',
    ])
  },
}
