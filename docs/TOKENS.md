# Design tokens

Source: Figma **🎨 Foundations** page (node `18:1070` colours, `9:209` type, `9:244` spacing/radius/elevation/motion/size).
Values were read with the Figma MCP `get_variable_defs` and cross-checked against the REST API file JSON on 2026-12-17.

Figma already names the CSS variables (each colour swatch is labelled `var(--color-…)`), so code uses **those exact names**.
Everything lives in `src/styles/tokens.css`. No raw hex, px or ms values in component CSS; if a value isn't here, it's `TODO(verify)`.

## Colour (collection "Color", mode Light)

The hidden "Primitives" collection only feeds these. Use the semantic tokens only.

| Figma name        | CSS variable                | Value                           |
| ----------------- | --------------------------- | ------------------------------- |
| bg/page           | `--color-bg-page`           | `#f6f6fa`                       |
| bg/surface        | `--color-bg-surface`        | `#ffffff`                       |
| bg/subtle         | `--color-bg-subtle`         | `#fbfbfd`                       |
| bg/muted          | `--color-bg-muted`          | `#eeeef4`                       |
| bg/hover          | `--color-bg-hover`          | `#f6f6fa`                       |
| bg/selected       | `--color-bg-selected`       | `#eff6ff`                       |
| bg/accent         | `--color-bg-accent`         | `#2563eb`                       |
| bg/accent-hover   | `--color-bg-accent-hover`   | `#1d4ed8`                       |
| bg/accent-subtle  | `--color-bg-accent-subtle`  | `#eff6ff`                       |
| bg/info-subtle    | `--color-bg-info-subtle`    | `#ccfbf1`                       |
| bg/success-subtle | `--color-bg-success-subtle` | `#ecfdf3`                       |
| bg/warning-subtle | `--color-bg-warning-subtle` | `#fff7e6`                       |
| bg/danger-subtle  | `--color-bg-danger-subtle`  | `#fef2f2`                       |
| bg/inverse        | `--color-bg-inverse`        | `#16161f`                       |
| bg/scrim          | `--color-bg-scrim`          | `#16161f52` (≈32% alpha)        |
| bg/highlight      | `--color-bg-highlight`      | `#ffd54a` (logo yellow)         |
| border/default    | `--color-border-default`    | `#e2e2eb`                       |
| border/strong     | `--color-border-strong`     | `#cbcbd8`                       |
| border/control    | `--color-border-control`    | `#8f8fa3` (3.2:1 against white) |
| border/focus      | `--color-border-focus`      | `#3b82f6`                       |
| border/accent     | `--color-border-accent`     | `#2563eb`                       |
| border/danger     | `--color-border-danger`     | `#dc2626`                       |
| chart/line        | `--color-chart-line`        | `#2563eb`                       |
| chart/area        | `--color-chart-area`        | `#eff6ff`                       |
| chart/average     | `--color-chart-average`     | `#686880`                       |
| chart/grid        | `--color-chart-grid`        | `#eeeef4`                       |
| chart/axis        | `--color-chart-axis`        | `#e2e2eb`                       |
| effect/shadow     | `--color-effect-shadow`     | `#16161f14` (≈8% alpha)         |
| icon/primary      | `--color-icon-primary`      | `#36364a`                       |
| icon/secondary    | `--color-icon-secondary`    | `#686880`                       |
| icon/accent       | `--color-icon-accent`       | `#2563eb`                       |
| icon/on-accent    | `--color-icon-on-accent`    | `#ffffff`                       |
| icon/warning      | `--color-icon-warning`      | `#b45309`                       |
| icon/danger       | `--color-icon-danger`       | `#b91c1c`                       |
| icon/on-highlight | `--color-icon-on-highlight` | `#16161f`                       |
| status/success    | `--color-status-success`    | `#16a34a`                       |
| status/warning    | `--color-status-warning`    | `#f59e0b`                       |
| status/danger     | `--color-status-danger`     | `#dc2626`                       |
| text/primary      | `--color-text-primary`      | `#16161f`                       |
| text/secondary    | `--color-text-secondary`    | `#4c4c62`                       |
| text/tertiary     | `--color-text-tertiary`     | `#686880`                       |
| text/disabled     | `--color-text-disabled`     | `#8f8fa3`                       |
| text/on-accent    | `--color-text-on-accent`    | `#ffffff`                       |
| text/inverse      | `--color-text-inverse`      | `#ffffff`                       |
| text/accent       | `--color-text-accent`       | `#1d4ed8`                       |
| text/info         | `--color-text-info`         | `#0f766e`                       |
| text/success      | `--color-text-success`      | `#15803d`                       |
| text/warning      | `--color-text-warning`      | `#b45309`                       |
| text/danger       | `--color-text-danger`       | `#b91c1c`                       |

## Typography (text styles)

Fonts from Google Fonts: **Playfair Display** 600, **Lato** 400 + 700.
Note: the Foundations frame is still named "Typography · Inter" (`9:209`), but its title and every style use Playfair Display + Lato. Ignore "Inter".

Figma letter spacing is in **percent**: Overline 6% of 11px = 0.66px, Metric/Large −1% of 28px = −0.28px. In CSS use `em`: `0.06em` and `-0.01em`.

| Figma style     | Font                      | Size / line height | Weight | Tracking | Case      | Proposed CSS name                                                                 |
| --------------- | ------------------------- | ------------------ | ------ | -------- | --------- | --------------------------------------------------------------------------------- |
| Heading/Page    | Playfair Display SemiBold | 24 / 32            | 600    | 0        |           | `--type-heading-page`                                                             |
| Heading/Panel   | Playfair Display SemiBold | 18 / 26            | 600    | 0        |           | `--type-heading-panel`                                                            |
| Heading/Card    | Playfair Display SemiBold | 16 / 24            | 600    | 0        |           | `--type-heading-card`                                                             |
| Metric/Large    | Lato Bold                 | 28 / 36            | 700    | −1%      |           | `--type-metric-large` (+ `font-variant-numeric: tabular-nums`, per KPI card note) |
| Body/Regular    | Lato Regular              | 14 / 20            | 400    | 0        |           | `--type-body`                                                                     |
| Body/Medium     | Lato Bold                 | 14 / 20            | 700    | 0        |           | `--type-body-medium`                                                              |
| Small/Regular   | Lato Regular              | 13 / 18            | 400    | 0        |           | `--type-small`                                                                    |
| Small/Medium    | Lato Bold                 | 13 / 18            | 700    | 0        |           | `--type-small-medium`                                                             |
| Caption/Regular | Lato Regular              | 12 / 16            | 400    | 0        |           | `--type-caption`                                                                  |
| Caption/Medium  | Lato Bold                 | 12 / 16            | 700    | 0        |           | `--type-caption-medium`                                                           |
| Overline        | Lato Bold                 | 11 / 16            | 700    | 6%       | UPPERCASE | `--type-overline`                                                                 |

"Medium" styles use Lato **Bold** (700). Lato has no 500 weight on Google Fonts.

Proposed implementation: one CSS `font` shorthand variable per style (e.g. `--type-body: 400 14px/20px var(--font-body)`), plus utility classes (`.text-body`, …) or a `<Text variant>` component. Tracking and case go in the class, because they aren't part of the `font` shorthand.

## Spacing (4px base)

| Figma variable | CSS variable  | Value | Bound in the file?                                |
| -------------- | ------------- | ----- | ------------------------------------------------- |
| space/0-5      | `--space-0-5` | 2px   | yes                                               |
| space/1        | `--space-1`   | 4px   | yes                                               |
| space/1-5      | `--space-1-5` | 6px   | yes                                               |
| space/2        | `--space-2`   | 8px   | yes                                               |
| space/3        | `--space-3`   | 12px  | yes                                               |
| space/4        | `--space-4`   | 16px  | yes                                               |
| space/5        | `--space-5`   | 20px  | yes                                               |
| space/6        | `--space-6`   | 24px  | yes                                               |
| space/8        | `--space-8`   | 32px  | Shown on Foundations only, not used in any screen |

## Radius

| Figma variable | CSS variable    | Value | Used for                                                                  |
| -------------- | --------------- | ----- | ------------------------------------------------------------------------- |
| radius/sm      | `--radius-sm`   | 6px   | Badge, segment                                                            |
| radius/md      | `--radius-md`   | 8px   | Buttons, inputs, nav items, icon tiles, thumbnails, tooltip, viewer stage |
| radius/lg      | `--radius-lg`   | 12px  | Cards, side panel tiles                                                   |
| radius/xl      | `--radius-xl`   | 16px  | Sidebar, side panel                                                       |
| radius/full    | `--radius-full` | 999px | Avatar, nav count pill                                                    |

The status-badge meter bars use radius 1px and the segmented control container uses radius 8 (md). The meter's 1px is a one-off in the component, not a token: keep it as a commented local value.

## Elevation (effect styles)

All shadows use `--color-effect-shadow` (`#16161f14`).

| Figma style       | CSS variable          | Value                                                                                      |
| ----------------- | --------------------- | ------------------------------------------------------------------------------------------ |
| Elevation/Card    | `--elevation-card`    | `0 1px 2px 0 var(--color-effect-shadow), 0 1px 3px 0 var(--color-effect-shadow)`           |
| Elevation/Popover | `--elevation-popover` | `0 8px 24px -6px var(--color-effect-shadow), 0 2px 6px -2px var(--color-effect-shadow)`    |
| Elevation/Panel   | `--elevation-panel`   | `0 16px 48px -12px var(--color-effect-shadow), 0 4px 12px -4px var(--color-effect-shadow)` |

## Motion

From the Foundations text (these are not Figma variables).

| Token         | CSS variable      | Value                        | Use                                                                                                        |
| ------------- | ----------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------- |
| duration/fast | `--duration-fast` | 120ms                        | Hover, press, focus, colour changes, tooltip fade                                                          |
| duration/base | `--duration-base` | 200ms                        | Side panel and scrim enter, segmented control                                                              |
| duration/slow | `--duration-slow` | 280ms                        | Chart first draw. Foundations says "chart bars", but the chart is a line, so we apply it to the line draw. |
| easing in     | `--ease-in`       | `cubic-bezier(0.2, 0, 0, 1)` | Elements entering                                                                                          |
| easing out    | `--ease-out`      | `cubic-bezier(0.4, 0, 1, 1)` | Elements leaving                                                                                           |

Naming note: Figma's "easing in" curve (0.2, 0, 0, 1) is a decelerate curve used for **entering**, and its "easing out" curve (0.4, 0, 1, 1) is an accelerate curve used for **exiting**. Keep Figma's names; the comments in `tokens.css` say which is which.

All motion is disabled or reduced under `prefers-reduced-motion: reduce`.

## Size

From the Foundations text (not Figma variables).

| Token        | CSS variable     | Value                                                   |
| ------------ | ---------------- | ------------------------------------------------------- |
| size/control | `--size-control` | 36px (buttons, inputs, select, icon buttons, nav items) |
| size/row     | `--size-row`     | 52px (table row)                                        |
| size/sidebar | `--size-sidebar` | 232px                                                   |
| size/panel   | `--size-panel`   | 440px                                                   |

These sizes appear in the screens but aren't Foundations tokens. They're component-level constants, kept in component CSS with a comment:

- Page inset (frame padding and gap between sidebar and main): 12px, which equals `--space-3`
- Table header row: 42px (40px cell + border)
- Icon sizes: 20px (icon set), 18px (nav, icon button), 16px (buttons, select, KPI tile), 14px (badge, sort, alert)
- KPI icon tile: 28px. Logo tile: 32px (sidebar), 28px (mobile). Thumbnail: 32px (row), 44px (panel header). Avatar: 32px.
- Chart: y-axis 32px wide (26px on mobile), plot height 356px (158px on mobile), point 6px (current week 10px), line stroke 2.5, average stroke 1.5 with dash 4 3, legend dash 3 2
- Best seller card: 320px wide on desktop

## Breakpoint

- `≥ 1280px`: desktop layout (sidebar, table)
- `< 1280px`: mobile layout (app bar, 2×2 KPI grid, list). Designed at 393px and fluid from 320 to 480px.

CSS custom properties can't be used inside `@media` queries, so the breakpoint lives as a documented constant (`1280px`) in one shared place: a `custom-media`-style comment in `tokens.css`, plus `BREAKPOINT_DESKTOP` in `src/lib/breakpoints.ts` for JS.
