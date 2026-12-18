# Build plan

Small, reviewable steps. Each step ends with a visual check against Figma and a commit.
Compare at **1440×1024** and **1280×800** (desktop), **393** and **320** wide (mobile) in Chrome DevTools, against the renders in `docs/figma/`.
Decisions in `DECISIONS.md` must be settled before the step that needs them (noted per step).

---

### 0 · Clean the boilerplate

Remove react-router, `apiClient`, the env example and (if agreed) Vitest. Rename the brand to Little Lark. Copy `toy-biplane.glb` and the 8 renders from the zip into `public/models/` and `public/renders/`.
Needs: DECISIONS §C.
**Check:** `npm run build` and `npm run lint` pass; the app shows an empty page.

### 1 · Tokens and fonts

Write every token from `TOKENS.md` into `src/styles/tokens.css` (colour, type, spacing, radius, elevation, motion, size), plus type utility classes. Load Playfair Display 600 and Lato 400/700 from Google Fonts (`preconnect` + `display=swap`). Add a global focus-ring style and the `prefers-reduced-motion` reset.
**Check:** on a temporary swatch/type test page (deleted afterwards), headings render in Playfair and body text in Lato at the exact sizes and line heights; compare with `foundations-typography.png`. Body bg is `#f6f6fa`.

### 2 · Icon and primitive components

`Icon` (SVGs switched to `currentColor`), `Button`, `IconButton`, `Badge`/`StatusBadge`, `Avatar`, `ProductThumbnail`, `Card`. Use `src/lib/status.ts` for the status rule (0 / ≤10 / >10).
Needs: D1 (thumbnail tone), D6 (pressed).
**Check:** each state against `component-button.png`, `component-icon-button.png`, `component-badge.png`: the hover colour, the 2px focus ring outside, 45% opacity when disabled, the badge meter bars (3/1/0 filled, empty bars at 30%).

### 3 · Layout shell (desktop)

`DashboardLayout`: 12px inset, sticky `Sidebar` (232), main column (padding 16/20, gap 16). `NavItem` states, Inventory active with count 7, account row. Page header.
Needs: D13.
**Check:** sidebar against `component-sidebar.png` (brand spacing, STORE overline tracking, nav 36px rows, divider above the account). Nav hover, focus and pressed states. At 1280×800 the sidebar stays fixed and main scrolls.

### 3a · Remaining components, all states (added 2026-12-17)

Finish every component from the Figma Components page before assembling sections:
`Select` (customisable native select, D7), `SegmentedControl` (radio group, sliding selection), `InputField` (default / focus / error / disabled), `StatTile`, `KpiCard` (3 tones), `TableHeaderCell` (left/right, sorted), `ProductRow` + `ProductTable` (default / hover / pressed / focus / selected), `ProductListItem` (default / hover / pressed / focus / selected), `ChartTooltip`.
**Check:** each state against its `docs/figma/component-*.png`.

### 3b · Storybook (added 2026-12-17)

Set up Storybook (React + Vite) and write a story per component with every variant and state, so each one can be reviewed in isolation.
**Check:** `npm run storybook` shows every component; the stories match the Figma component renders.

### 4 · KPI cards (done 2026-12-17)

The KPI row (4 equal columns, 16 gap) built from `KpiCard`.
**Check:** against `component-kpi-card.png` and the dashboard: 28px icon tile colours per tone, Metric/Large tabular numbers, 16/20 padding, card shadow. Same row height at 1280.

### 5 · Sales chart (done 2026-12-17)

`SalesChart` in custom SVG (or as decided in L1): scales for 250–450, gridlines, y and x labels, smooth line, area, dashed average at 346, points (W48 larger), legend. Keyboard-focusable weeks, tooltip on hover or focus (`role="tooltip"`, `aria-describedby`), first-draw animation (duration/slow). Resizes with the card.
Needs: L1, D8, D12.
**Check:** overlay against `screen-01-dashboard.png`: point positions (W48 point near the top, W43 near the bottom), average line slightly below the 350 gridline, the "W48 · this week" label in bold, tooltip position and content, legend dash pattern. Reduced motion turns off the draw animation.

### 6 · Best seller card (static shell) (done 2026-12-17)

Card header with the "360° view" chip, viewer stage (bg/accent-subtle, radius/md) showing the 0° render as a placeholder, rotate and zoom buttons in their positions, "Drag to rotate" hint, product info row with badge. The chart row is the chart card (fluid) + this card (320).
**Check:** against `component-best-seller-card.png`: button positions (zoom stack top-right, rotate buttons bottom corners, hint centred at the bottom), zoom-out at 40% opacity at 1×.

### 7 · Products table (done 2026-12-17)

Table card header + `SegmentedControl` (radio group, arrow keys, animated selection), `TableHeaderCell` (Stock sorted, `aria-sort`), `ProductRow` with hover, focus, pressed and selected states. Rows are focusable and activate with Enter/Space. Column widths from the component description.
Needs: D2, D16.
**Check:** against `component-product-row.png`: column widths, right-aligned Stock and Price, the stock colours (0 in danger, 4 in warning with an alert icon), the selected 3px accent bar, the header row bg/subtle with top and bottom borders.

### 8 · Restock side panel (done 2026-12-17)

Native `<dialog>` (as decided in L3): scrim, slide-in and slide-out (duration/base, ease-in to enter, ease-out to leave), header, `StatTile`s, `InputField` (suffix, helper, error), supplier `Select` (D7), footer buttons. Opens from a row with the product; the row stays selected; closes via ✕ / Cancel / Esc / scrim / Place reorder; focus returns to the row.
Needs: D7, D9, D10, L3, L4.
**Check:** against `screen-02-side-panel.png` and `component-side-panel.png`: 440 width, 12 inset, radius/xl, Elevation/Panel; "About 10 a week" for TOY-1042; suggested quantities 32 / 36 / 20; Tab cycles inside the panel; focus returns to the row on close.

### 9 · Mobile layout (< 1280) (done 2026-12-17)

App bar (sticky), 2×2 KPI grid (12 gap, 16 padding), stacked chart card (no legend, short x labels, tap tooltip), best seller full width, products card with a stacked header, full-width segmented control and `ProductListItem` list. The panel opens full width.
Needs: D3, D4, D5, D14.
**Check:** against `screen-03-mobile.png` at 393; nothing overflows at 320; correct behaviour at 480 and at 1279 (D3). Tapping a list item opens the panel; tapping a chart week shows its tooltip.

### 10 · 3D viewer (done 2026-12-17, pulled forward into step 6)

Replace the placeholder with the real viewer (as decided in L2), lazy-loaded with the poster. Drag rotates horizontally through 360°; the buttons rotate ±45° (animated); zoom 1×–2× via scroll, pinch and ±; the zoom buttons disable at their limits; no auto-rotate; the orbit ring fades out when zoomed. Buttons have accessible names, and the stage has an `alt`/label.
Needs: L2.
**Check:** against the `component-viewer-3d.png` variants: the 0° framing looks like the `Angle=0°, Zoom=Fit` render, 2× zoom framing like `Zoom=2x`. Mouse drag, trackpad pinch and DevTools touch emulation all work. It never rotates on its own.

### 11 · Microinteraction and accessibility pass (done 2026-12-18)

Go through SPEC §6 row by row: hover, focus-visible and pressed on every interactive element; transition durations and easings from the tokens; `prefers-reduced-motion`; keyboard-only walkthrough (Tab order, Enter/Space on rows, arrows in the segmented control, Esc on the panel); a Lighthouse accessibility check; colour contrast of status text.
**Check:** record a short screen capture of the interactions for the README (`docs/media/`).

### 12 · README and write-up (done 2026-12-18)

Run instructions, stack and the decisions made (link to DECISIONS.md), known gaps, next improvements, and the 1–2 paragraph write-up including how Claude Code was used. Optional: deploy to Vercel or Netlify for a live demo.
**Check:** a fresh clone, then `npm install && npm run dev`, works.
