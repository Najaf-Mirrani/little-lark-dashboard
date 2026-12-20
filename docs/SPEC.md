# Little Lark: inventory dashboard spec

This is the single source of requirements. It merges the assignment brief (PDF summary), the Figma **📐 Handoff** page, the notes placed beside each screen, and the Figma component descriptions.
Figma is the source of truth for visual values (see `TOKENS.md`). The PDF screenshots are approximate.

Reference renders: `docs/figma/screen-01-dashboard.png`, `screen-02-side-panel.png`, `screen-03-mobile.png`.

---

## 1. Grading criteria (from the brief)

- **Fidelity:** spacing, type, colour and states match the design.
- **Responsiveness:** desktop down to mobile.
- **Polish:** microinteractions.
- **Thinking:** a clear explanation of the process.

## 2. Figma notes, quoted in full

### Read me (`9:539`)

> Little Lark — Inventory dashboard. Front-end assignment. One screen for a children's store: stock overview, weekly sales chart, a best seller you can rotate and zoom in 3D, a product table and a side panel to reorder stock for desktop and mobile. Built on its own design system in this file.
> Screens: Desktop: 01 default · 02 side panel. Mobile: 03 inventory (auto layout). Clickable in Present mode.
> Start on the Handoff page. All names, data and the store are fictional.

### Handoff page: "Developer handoff" (`18:1283`)

> Build screens 01–03 from the Screens page as one working page, with your own components, matching this file as closely as you can. Notes with sizes, data and behaviour are beside each frame.

**What to build**

> - The desktop dashboard (01) at 1440×1024 (also fits 1280×800)
> - Clicking a product opens the side panel (02); ✕, Cancel and Esc close it
> - The best seller 3D viewer: drag to rotate the toy 360°, rotate buttons turn it 45°, zoom with scroll, pinch or + and −. It never rotates on its own.
> - Responsive design. Refer to the mobile layout.
> - Colours, spacing and text from the variables and styles in this file

**Data**

> - Bedtime stories box set · BOK-2210 · Books · 3–6 years · stock 0 · €34.50 · Out of stock
> - Rainbow stacking rings · TOY-1042 · Toys · 6–18 months · stock 4 · €18.95 · Low stock
> - Sky Hopper biplane · TOY-2087 · Toys · 3+ years · stock 54 · €24.95 · In stock
> - Best seller 3D model: toy-biplane.glb (sent with this file).
> - Chart and summary-card numbers are in the notes beside the frames. Mock everything locally; no API needed.

**Not needed**

> - Working filters, search, and sorting
> - Other pages and a dark theme

**Please send**

> - A link to your repository with a short README: how to run it and any choices you made

### Notes · 01 (beside the desktop dashboard)

> 1. Frame 1440×1024.
> 2. Use the colour, spacing and text variables and styles from this file.
> 3. Chart data (weeks 43–48): 274, 322, 348, 336, 381, 412. Y axis 250–450. Dashed line = average (346).
> 4. Best seller: load toy-biplane.glb. Dragging should rotate it 360° and the buttons turn it 45°. Zoom with scroll, pinch or + and − (1x to 2x). It never rotates on its own.
> 5. The tooltip on the graph shows on hover on dekstop, on tap for mobile.
> 6. Clicking a table row (Products table) opens the side panel.
> 7. Status: stock 0 → Out of stock · stock ≤ 10 → Low stock · otherwise In stock.
> 8. No need to develop these: search, filters, notifications, sorting and the Revenue tab.

### Notes · 02 (beside the side panel screen)

> 1. Supplier dropdown options: Tiny Steps Toys BV (default) · Happy Hands Trading · Nordic Play Supply. A native select is fine.
> 2. The panel shows the product clicked. The prototype opens Rainbow stacking rings. Other products: Bedtime stories box set – in stock 0, sold 30 in 4 weeks, suggested 32. Sky Hopper biplane – in stock 54, sold 72 in 4 weeks, suggested 20.

### Notes · 03 (beside the mobile screen)

> 1. Use this layout below 1280px. It stretches from 320 to 480px; the page may scroll.
> 2. The table becomes a list. Tapping a product opens the same side panel, full width.
> 3. The menu button is visual only.
> 4. Best seller: drag with one finger to rotate the toy, pinch to zoom. The rotate and zoom buttons work too.

### Component descriptions (behaviour rules from the Components page)

- **Sidebar:** "App navigation. 232 wide, full height minus 12px inset, radius/xl, 1px border. Active link = current page. Inventory count = number of low-stock products."
- **Nav item:** "208×36, padding-x 12, gap 12, radius/md. Active = current page (aria-current="page"). Count is optional."
- **Button:** "Height 36, padding-x 16, gap 8, radius/md, label Body/Medium. Primary: one per view (main action). Secondary: other actions. Ghost: low-emphasis. States: Hover changes background (duration/fast). Focus-visible: 2px border/focus ring outside. Disabled: 45% opacity, not focusable. Loading: label stays, icon becomes a spinner, button disabled."
- **Icon button:** "Square 36×36 button with one icon (18px). Always needs an accessible name. The badge dot is decorative; the count goes in the name."
- **Badge:** "Status tag. Stock tones show a 3-bar stock meter (3 = in stock, 1 = low, 0 = out). Info and Neutral show an icon instead. Radius sm, 22 high."
- **Avatar:** "32px circle with initials. Decorative next to a visible name; on its own it needs an accessible name."
- **Select:** "Select trigger (height 36). A native select element is fine. The open menu uses Elevation/Popover and is not part of this assignment."
- **Segment:** "One option of a segmented control. Container: bg/muted, padding 3, radius/md, gap 2. Behaves as a radio group: arrow keys move the selection." (The screens use padding 4. See DECISIONS.md.)
- **Input field:** "Text or number input with label, optional unit suffix and helper text. Control 36px high, radius/md, 1px border/control (3.2:1). Focus: 2px border/focus. Error: 2px border/danger, helper turns into the error message (text/danger) and is linked to the input. Disabled: bg/muted, text/disabled."
- **Table header cell:** "Height 40, Caption/Medium, text/tertiary. Numbers are right-aligned. Sorted column: label in text/primary + sort icon, aria-sort on the th."
- **Product thumbnail:** "Placeholder for a product photo: first letter of the product name on a tone per category (Toys = Blue, Books = Teal, Clothing = Amber, Baby care = Green). Decorative."
- **Product row:** "Height 52, padding-left 20, cell gap 16, 1px bottom border. Columns: Product (fills) · Category 140 · Age 110 · Stock 100 right · Price 100 right · Status 150 · chevron 40. The whole row opens the side panel. Hover → bg/hover. Selected → bg/selected + 3px border/accent bar."
- **Product list item (mobile):** "Mobile replacement for the Product row (below 1280px). Fluid width; works down to 320px. Layout: thumbnail · name (max 2 lines) / meta (SKU · category · price) / status badge + stock text · chevron. The whole item is one tap target and opens the Restock side panel (full width on mobile). Stock text: text/warning when low, hidden when out of stock (the badge says it)."
- **KPI card:** "Summary number. Padding 16/20, gap 8, radius/lg, Elevation/Card. Tone only changes the icon tile (Accent = neutral info, Warning = needs attention soon, Danger = needs action now). Value uses tabular figures."
- **Chart tooltip:** "Shows on hover and keyboard focus of a week on the line chart, next to the point. Fade in duration/fast. role="tooltip"."
- **Side panel · Restock product:** "Restock panel for one product: current stock, sales and one quantity field. Opens from a table row. 440 wide, full height minus 12px inset, radius/xl, Elevation/Panel. Behaves as a modal dialog."
- **Best seller card:** "Best seller of the week with an interactive 3D viewer: drag to rotate 360°, or use the rotate buttons (45° steps); zoom with scroll, pinch or + and − (1x to 2x). No auto-rotate. Fixed 320 wide on desktop; full width on mobile."
- **Icons:** Lucide (ISC licence), 24 grid, 1.75 stroke, shown at 20px. "Colour comes from the icon/* tokens — export as SVG with currentColor."

## 3. Global rules

- **Tokens only:** colour, spacing, type, radius, elevation and motion from `TOKENS.md`. No invented values; mark unknowns `TODO(verify)`.
- **Fonts:** Playfair Display (headings) and Lato (body), from Google Fonts.
- **Status rule:** stock `0` → **Out of stock** (danger), `1–10` → **Low stock** (warning), `> 10` → **In stock** (success).
- **Suppliers:** Tiny Steps Toys BV (default) · Happy Hands Trading · Nordic Play Supply. The selected label reads "Tiny Steps Toys BV · delivers in 5–7 days" (the other two show the name only: their delivery times aren't in Figma, see DECISIONS D9).
- **Breakpoint:** `≥ 1280px` desktop, `< 1280px` mobile layout.
- **Browser:** latest Chrome only.
- **Accessibility is polish:** semantic HTML, visible focus rings (2px `border/focus`, outside), keyboard support for rows, panel and dropdown, `prefers-reduced-motion`.

## 4. Data (hard-coded, `src/data/`)

### Products

| Product                 | SKU      | Category | Price  | Age         | Stock | Sold 4 wk | Suggested | Status       | Thumbnail                                                            |
| ----------------------- | -------- | -------- | ------ | ----------- | ----- | --------- | --------- | ------------ | -------------------------------------------------------------------- |
| Bedtime stories box set | BOK-2210 | Books    | €34.50 | 3–6 years   | 0     | 30        | 32        | Out of stock | B · Teal                                                             |
| Rainbow stacking rings  | TOY-1042 | Toys     | €18.95 | 6–18 months | 4     | 38        | 36        | Low stock    | R · Blue                                                             |
| Sky Hopper biplane      | TOY-2087 | Toys     | €24.95 | 3+ years    | 54    | 72        | 20        | In stock     | S · **Green** in Figma (see DECISIONS.md: the rule says Toys = Blue) |

- Table order = "Needs attention first" = stock ascending (0, 4, 54). That's also the Figma order.
- Side panel "About N a week" = round(sold4wk / 4): 30 → 8, 38 → 10 (matches Figma), 72 → 18.
- Quantity input default = suggested value.

### KPI cards

| Label (desktop)      | Label (mobile)     | Value | Caption                   | Tone    | Icon           |
| -------------------- | ------------------ | ----- | ------------------------- | ------- | -------------- |
| Products             | Products           | 128   | Across 4 categories       | Accent  | package        |
| Low stock            | Low stock          | 7     | At or below reorder point | Warning | alert-triangle |
| Out of stock         | Out of stock       | 3     | Not available to sell     | Danger  | alert-triangle |
| Units sold this week | **Sold this week** | 412   | +8% vs last week          | Accent  | shopping-bag   |

### Chart: "Units sold per week", "Last 6 weeks · all categories"

| Week  | W43 | W44 | W45 | W46 | W47 | W48 |
| ----- | --- | --- | --- | --- | --- | --- |
| Units | 274 | 322 | 348 | 336 | 381 | 412 |

- Y axis 250–450, labels 250 / 350 / 450, gridlines at the same values.
- 6-week average line at **346**, dashed. Legend: "Units sold" (solid) and "6-week average" (dashed).
- X labels desktop: `W43 … W47`, and `W48 · this week` in Caption/Medium text/primary. Mobile: `43 … 48`, with 48 in bold.
- Tooltip (W48 as designed): title "Week 48 · 23–29 Nov" (Caption/Regular, text/disabled), value "412 units sold · +8%" (Small/Medium, text/inverse).
  The date ranges and % change for the other weeks aren't in Figma: they're derived from the 2026 ISO weeks and the sales data, in the same format as W48 (DECISIONS D8).
- The current week's point is larger (10px, filled chart/line, 2.5px white ring). Other points are 6px white fill with a 2px chart/line stroke. The line is a smooth curve with a chart/area fill under it, running from W43 to W48.

### Best seller

"Best seller", "This week · by units sold", chip "360° view". Product: **Sky Hopper biplane**, meta "TOY-2087 · 18 sold this week", badge "In stock".

### Page

Title "Inventory". Subtitle desktop "128 products · Last synced today at 09:41", mobile "128 products · Synced today at 09:41".
Sidebar: "Little Lark" / "Kids store · Utrecht", section "STORE", nav Overview / Inventory (active, count 7) / Orders, then Settings, account "Rosa Kramer" / "Store manager" (avatar "RK", "more" icon).

## 5. Screens

### 01 · Desktop dashboard (`6:3`, 1440×1024, must also fit 1280×800)

Layout: page bg `bg/page`, 12px inset, 12px gap.

- **Sidebar** (232 × full height minus 24, sticky). Brand (32px logo tile, `bg/highlight`, smile icon) → "STORE" overline → nav items → spacer → Settings → account row (top border).
- **Main** (fluid; padding 16 top/bottom, 20 left/right; 16 gap between sections):
  1. **Page header:** h1 "Inventory" (Heading/Page) + subtitle (Small/Regular, text/tertiary), 2px gap.
  2. **KPI row:** 4 equal cards, 16 gap.
  3. **Chart row:** chart card (fluid) + best seller card (320 fixed), 16 gap, both 466 high on desktop.
  4. **Products table card:** header (title + subtitle, segmented control on the right) → table with header row (`bg/subtle`, top and bottom border) → 3 rows.
- At 1280×800 the main column is narrower (chart card shrinks, best seller stays 320) and the page scrolls vertically. The sidebar stays put.

### 02 · Side panel open (`7:565`)

- Scrim `bg/scrim` covers the whole viewport (sidebar included). Clicking it closes the panel.
- Panel 440 wide, inset 12 from the top, right and bottom, radius/xl, Elevation/Panel. Slides in from the right (duration/base, ease-in). The scrim fades.
- The clicked row stays **Selected** (bg/selected + 3px border/accent bar on the left) while the panel is open.
- **Header** (padding 20/24, bottom border, 16 gap): 44px thumbnail · text column (Caption "SKU TOY-1042 · Toys · 6–18 months" / Heading/Panel product name / Small "Order more stock from the supplier.") · close icon button (✕).
- **Body** (padding 20/24, 20 gap):
  - Two tiles side by side (bg/subtle, border/default, radius/lg, padding 12/16, 4 gap): "In stock" / value, and "Sold, last 4 weeks" / value / "About N a week".
  - Input field "Quantity to order", suffix "units", helper "Suggested: N units." (Figma shows the focus state.)
  - Select "Supplier" with a truck icon and chevron: "Tiny Steps Toys BV · delivers in 5–7 days".
- **Footer** (padding 16/24, top border, right-aligned, 8 gap): Secondary "Cancel", Primary "Place reorder".
- Closes on: ✕, Cancel, Esc, scrim click, and **Place reorder** (it just closes; no real ordering).
- Behaves as a modal dialog: `role="dialog"`, `aria-modal`, labelled by the product name, focus moves into the panel on open, focus is trapped inside, focus returns to the row on close, background scroll is locked.

### 03 · Mobile (`14:921`, 393 wide, fluid 320–480, used below 1280)

- **App bar** (sticky, bg/surface, bottom border, padding 8/12, 8 gap): menu icon button (visual only, but still needs an accessible name) · 28px logo tile · "Little Lark" (Heading/Card).
- **Content** (padding 16, 16 gap):
  1. Title group (same as desktop, with the mobile subtitle).
  2. KPI grid: 2×2, 12 gap, card padding 16/16. In Figma the cards keep their own heights ("Low stock" is 150 because its caption wraps). See DECISIONS.md.
  3. Chart card (padding 16): header without a legend, plot 158 high, short x labels, average line, area. No tooltip is drawn, but note 05 says **tap** shows it.
  4. Best seller card (full width, padding 16).
  5. Products card: header stacks the title, then a full-width segmented control (3 equal segments). Then the list of product items (91px each), with a top border on the list.
- Tapping a list item opens the same side panel at **full width**. Figma has no mobile panel frame, so it fills the screen, without the 12px inset and radius (DECISIONS D5).

## 6. Microinteractions (required)

| Element            | States / motion                                                                                                         | Source                                |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Nav item           | default / hover (bg/hover, text/primary) / active (bg/selected, text/accent) / focus-visible ring                       | Nav item component                    |
| Buttons            | default / hover / focus / disabled (45% opacity); colour transitions over duration/fast                                 | Button component                      |
| Icon buttons       | default / hover (bg/hover) / focus (2px border/focus)                                                                   | Icon button component                 |
| Table row          | default / hover (bg/hover) / selected (bg/selected + accent bar) / focus-visible                                        | Product row component                 |
| List item (mobile) | default / selected; hover (bg/hover) and pressed (bg/muted) aren't in Figma (DECISIONS D6)                              | Product list item component           |
| Segmented control  | selected segment (bg/surface + Elevation/Card) moves, duration/base; arrow-key navigation                               | Segment component, Foundations motion |
| Side panel         | slides in and out, scrim fades, duration/base, ease-in to enter and ease-out to leave                                   | Foundations motion                    |
| Chart              | line first draw (duration/slow); tooltip fades in (duration/fast) on hover or keyboard focus per week; tap on mobile    | Chart tooltip, Notes 01 #5            |
| Supplier select    | hover (bg/hover), focus (2px border/focus); open and close                                                              | Select component, brief               |
| Input              | focus (2px border/focus); error state available                                                                         | Input field component                 |
| 3D viewer          | drag rotate, 45° buttons, zoom 1×–2× (scroll, pinch, +/−), zoom buttons disabled at their limits (40% opacity in Figma) | Best seller card, 3D viewer variants  |
| **Pressed** states | The brief asks for them, but Figma defines none. See DECISIONS.md.                                                      | —                                     |

## 7. Out of scope

Backend, API or database · auth · working filters (built anyway, DECISIONS D2), search or sorting · notifications · the Revenue tab · Overview, Orders and Settings pages · real ordering · dark theme · automated tests · old browsers (latest Chrome only). The mobile menu button is visual only.

## 8. Deliverables

GitHub repo · README with run instructions and the choices made · a 1–2 paragraph write-up (process, choices, next improvements, how Claude Code was used: what was asked, what was checked or changed, and why) · optional live demo.
