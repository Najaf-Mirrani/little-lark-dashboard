# Decisions

Each item gives the conflict or gap, the options, and a recommendation. All items are decided. The recommended option was chosen unless the heading says otherwise.

## A. Gaps or contradictions between the brief, the Handoff notes and Figma

### D1 · Sky Hopper thumbnail colour (changed 2026-12-18: option (b), follow the screens)

The thumbnail rule says **Toys = Blue**, but every screen draws Sky Hopper (Toys) with the **Green** tone ("S" on bg/success-subtle).

- (a) Follow the rule (Blue). This is consistent, but differs from the screens graders compare against.
- (b) Follow the screens (Green). Matches the screens pixel for pixel, but needs a per-product override.
- **Recommendation:** (a), and say so in the README. Category drives the tone, and a rule beats a one-off. If you'd rather maximise visual match, pick (b).
- **Changed:** (b). All three screens show green, and the screens are what the build is compared with. `thumbnailTone` on the product overrides the category's tone; the rule still applies to every other product.

### D2 · Segmented control: working filter or visual only? (decided 2026-12-17)

The brief says "All / Low stock / Out of stock segmented tabs". The Handoff says working filters are "not needed".

- (a) Visual only: the selection moves (radio group, arrow keys) but the rows don't change.
- (b) Make it filter: about 5 lines of code with 3 rows, and it needs an empty state (not designed).
- **Recommendation:** (b). A control that visibly selects but does nothing feels broken. Each filter still matches one row, so no empty state is needed with this data.

### D3 · Layout between 481 and 1279px (decided 2026-12-17)

The mobile layout is used below 1280 and "stretches from 320 to 480". Nothing says what happens on a 768–1279 tablet.

- (a) Let the mobile layout keep stretching to full width (cards get very wide).
- (b) Cap the content column at 480px and centre it.
- **Recommendation:** (b). 480 comes from the note, so it's not an invented value. The app bar stays full width.

### D4 · Mobile KPI card heights (decided 2026-12-17)

In Figma the 2×2 grid cards keep their own heights ("Low stock" is 150, the others 132), so the first row is uneven.

- (a) Match Figma exactly (uneven).
- (b) Stretch each row to equal height (CSS grid's default).
- **Recommendation:** (b). Probably just a side effect of Figma's wrap layout. It looks tidier and adds no values.

### D5 · Side panel on mobile (decided 2026-12-17)

"Opens the same side panel, full width." There's no mobile panel frame.

- (a) Full width but keep the 12px inset and radius/xl (a floating sheet).
- (b) Full-bleed: 100% width and height, no inset, no radius.
- **Recommendation:** (b). Reads as a native full-screen sheet and makes the most of a 320px screen.

### D6 · Pressed states (decided 2026-12-17)

The brief explicitly wants pressed states on rows, buttons and nav items. Figma only has Default / Hover / Focus / Disabled.

- (a) Pressed = the next-stronger existing token: Secondary buttons, rows, nav and list items → `bg/muted`. Ghost buttons already use `bg/muted` on hover, and Primary already uses `bg/accent-hover` on hover (see below).
- (b) A transform such as `scale(0.98)`. That's an invented value.
- **Recommendation:** (a) for surfaces (`bg/muted` is one step darker than `bg/hover`). Primary and Ghost buttons have no darker token than their hover colour, so pressed keeps the hover colour and drops the transition (the change is instant), so the press still feels distinct. Not in Figma; to confirm with the designer.

### D7 · Supplier dropdown "opening and closing" (decided 2026-12-17)

Figma: "A native select is fine. The open menu … is not part of this assignment." The brief: the dropdown opening and closing is a wanted microinteraction.

- (a) Plain native `<select>`. Accessible for free, but the open menu can't be styled or animated.
- (b) **Customisable native select** (`appearance: base-select`, in current Chrome). Native semantics and keyboard support, plus a picker styled with Elevation/Popover and animated open and close. The brief targets latest Chrome only, so this is in bounds; other browsers fall back to a plain select.
- (c) A custom ARIA listbox. Full control, but much more code and accessibility risk.
- **Recommendation:** (b).

### D8 · Tooltip text for weeks 43–47 (decided 2026-12-17)

Figma only shows W48: "Week 48 · 23–29 Nov / 412 units sold · +8%". The W48 dates match ISO week 48 of **2026**, so the other weeks can be derived:
W43 19–25 Oct (no % because there's no previous week shown), W44 26 Oct–1 Nov +18%, W45 2–8 Nov +8%, W46 9–15 Nov −3%, W47 16–22 Nov +13%, W48 23–29 Nov +8%.

- **Recommendation:** use these, computed in code from the data. Leave out the % for W43. Use "−" (minus sign) for drops.

### D9 · Supplier delivery times (decided 2026-12-17)

Only "Tiny Steps Toys BV · delivers in 5–7 days" is known. The other two suppliers have no delivery time.

- **Recommendation:** label the other options with the name only. Don't invent delivery times.

### D10 · Quantity validation (decided 2026-12-17)

Figma has an Error state for the input, but no rule or message.

- **Recommendation:** whole number ≥ 1. If invalid, show the Error state with the message "Enter a quantity of at least 1." (our wording, not in Figma; to confirm with the designer), and don't let Place reorder close the panel. Light polish only; no other rules.

### D11 · Segment container padding (decided: follow the screens)

The component description says padding 3. The screens use 4 (`space-1`). We follow the screens, because 4 is a token and 3 isn't.

### D12 · "duration/slow · Chart bars first draw" (decided)

The chart is a line, not bars. We apply duration/slow to the line's first draw (stroke-dash reveal) and the area fade.

### D13 · Desktop at 1280×800 (decided)

The design is 1440×1024 and its content fills about 1000px. At 800 high, the main column scrolls and the sidebar stays fixed at full height (sticky). At 1280 wide the chart card shrinks and the best seller stays 320.

### D14 · Chart tooltip on mobile (decided)

Note 01/5: hover on desktop, **tap** on mobile. Tapping a week shows its tooltip; tapping elsewhere or another week moves or hides it. Each week is also focusable with the keyboard (focus shows the tooltip, as the component description says).

### D15 · Non-functional chrome (decided)

The mobile menu button, the account "more" button and the Overview / Orders / Settings links are visual only. They still get accessible names and hover and focus states, but no behaviour. Nav items render as links. Inventory gets `aria-current="page"`.

### D16 · Sorted column (decided)

The Stock header is drawn as **Sorted** (text/primary + sort icon) and the rows are in ascending stock order. Render it statically with `aria-sort="ascending"`. Sorting doesn't work (out of scope).

### D17 · Products KPI icon colour (decided 2026-12-17: follow Figma)

The KPI card component (5:185) colours the icon by tone (Accent → icon/accent, blue). On the dashboard, the **Products** card instance (6:220 desktop, 14:960 mobile) overrides its icon to **icon/primary** (#36364A) on the blue tile. The other three cards keep their tone colour, including "Units sold this week" (also Accent, blue icon). Checked in both the original file and the copy. Built as `KpiCard neutralIcon`. It reads as "neutral info" versus the sales card; if it's an unintended override, removing the prop restores the blue.

### D18 · 3D viewer details (decided 2026-12-17, while building L2)

- **Assets** live in `src/assets/models/` and `src/assets/renders/` (moved from `public/`; from the `toy-biplane-assets` zip, with the model repaired as below), so Vite bundles them with hashed names.
- **Model repair (2026-12-18):** the delivered `.glb` looked hollow and washed out. In 12 of its 16 meshes the triangles face inward, it has no vertex normals, and its base colours are sRGB (the fuselage is #2563EB ÷ 255) where glTF expects linear. `scripts/repair-model.mjs` fixed the file once: it turns the inside-out parts around, adds normals (smooth below 45°, sharp above) and converts the colours. The shapes are unchanged. The original is in git history (`f9e14a9`).
- **Camera,** matched by eye to the renders: theta 30° and phi 70° frame it like `Angle=0°, Zoom=Fit`, at 115% of model-viewer's framing distance (about 180px wide, as in Figma). Theta goes down as the render angle goes up. Vertical tilt is locked, so drag only turns the plane.
- **Zoom** narrows the field of view (the camera doesn't move); 2× is exactly half the tangent, measured from model-viewer's actual fit angle. The zoom buttons jump to Fit or 2× (the two designed states); scroll and pinch go anywhere in between.
- **Rotate buttons** snap to the 8 render angles (±45° from the nearest one after a drag), so the status line can say "45°".
- **Loading and fallback:** the 0° render is the poster. The buttons already work on the renders while the model loads, and the model opens at that angle and zoom. Without WebGL, or if loading fails, the renders stay and the "Drag to rotate" hint is hidden.

### D19 · Focus ring on a row after the panel closes (decided 2026-12-18: keep it)

Closing the panel returns focus to the row that opened it. After Esc the browser treats that as keyboard use and shows the focus ring; after a mouse click it normally doesn't. Figma has no focus state for rows. **Intentional:** keyboard users need to see where they are (WCAG 2.4.7), so rows use the same 2px `border/focus` ring as the buttons, drawn inside because the card clips anything outside.

### D20 · Mobile KPI label alignment (decided 2026-12-19: centre all four)

On mobile, Figma centres only "Sold this week" next to its icon. "Products", "Low stock" and "Out of stock" are aligned with the top of the icon, 5px higher. On desktop all four are centred, so this looks like an inconsistency in the file. We centre all four on mobile too. To confirm with the designer.

## B. Library choices

### L1 · Chart (decided 2026-12-17)

| Option                               | Pros                                                                                                                                                              | Cons                                                                                      |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| **Custom SVG**                       | Exact control over Figma's geometry (y 250–450, points, dashed average, area, current-week style, tooltip placement); no dependency; easy keyboard focus per week | You write the scales, the smooth curve and resize handling (about 150 lines)              |
| Custom SVG + `d3-shape` (curve only) | `curveMonotoneX` gives the smooth line without overshoot; tiny                                                                                                    | One small dependency                                                                      |
| Recharts                             | Fast to start                                                                                                                                                     | You fight its defaults to match the design; heavier; custom focus and tooltip work anyway |
| visx                                 | Low-level, flexible                                                                                                                                               | Still a dependency set; you assemble everything yourself anyway                           |

**Recommendation:** custom SVG with a small hand-written monotone curve, or `d3-shape` if you prefer a proven curve. Six points and a fixed domain don't justify a charting library, and fidelity is graded.

**Update 2026-12-18:** the monotone curve was replaced by Figma's exact one (control points halfway between two weeks, level with each point). It doesn't overshoot either, and it's less code (`src/lib/smoothPath.ts`).

### L2 · 360° viewer (decided 2026-12-17)

The Handoff is explicit: **"load toy-biplane.glb"**, drag rotates 360°, 45° buttons, zoom 1×–2× with scroll, pinch or ±, never auto-rotates.

| Option                                                                | Pros                                                                                                                                                                                                                                       | Cons                                                                                      |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| **`<model-viewer>`** (Google web component, uses three.js internally) | Drag, pinch and scroll zoom built in; lock vertical orbit with `min/max-camera-orbit`; set `cameraOrbit` for the 45° buttons; limit zoom by orbit radius for 1×–2×; no auto-rotate by default; accessible `alt`; small amount of glue code | About 1 MB of JS (lazy-load it); a web component inside React needs a small typed wrapper |
| three.js + `@react-three/fiber` + `drei` (`OrbitControls`)            | Full control of the camera, lights and damping                                                                                                                                                                                             | Three dependencies, more code (lights, environment, resize, controls limits)              |
| Image sequence (the 8 renders)                                        | Tiny, no WebGL                                                                                                                                                                                                                             | Only 45° steps, so drag is choppy; contradicts "load the .glb"                            |

**Recommendation:** `<model-viewer>`, lazy-loaded. Use `toy-biplane-000.png` from the zip as the `poster`, so the card looks right before the model loads. Keep the 8 renders as a fallback if WebGL is unavailable.

**Installed 2026-12-17:** `@google/model-viewer` 4.4 and its peer `three` 0.183. Details in D18.

### L3 · Side panel and dropdown accessibility (decided 2026-12-17)

| Option                                | Pros                                                                                                                                                                                                                                     | Cons                                                                         |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **Native `<dialog>` + `showModal()`** | Built-in modality (the page is inert), Esc closes it, focus moves in and returns on close, `::backdrop` styled with `bg/scrim`; enter and exit animations with `@starting-style` + `transition-behavior: allow-discrete` (latest Chrome) | Backdrop click needs a small handler; the exit animation needs a little care |
| Radix Dialog / Headless UI            | Mature focus trap, portal                                                                                                                                                                                                                | A dependency for something the platform does                                 |
| Hand-rolled div + focus trap          | —                                                                                                                                                                                                                                        | Most code and the most accessibility risk                                    |

**Recommendation:** native `<dialog>` for the panel, and the customisable native `<select>` for the supplier (D7). Zero dependencies, best accessibility, and both fit "latest Chrome only".

### L4 · Animation (decided 2026-12-17)

| Option                                                 | Pros                                                                               | Cons                                                                       |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| **CSS transitions / keyframes** with the motion tokens | Uses the Figma tokens directly; `prefers-reduced-motion` in one media query; no JS | Exit animations need `@starting-style` / `allow-discrete` (fine in Chrome) |
| Framer Motion                                          | Nice API for exit animations and layout (segment indicator)                        | About 40 KB; duplicates the tokens in JS; overkill for this scope          |

**Recommendation:** CSS only.

## C. Boilerplate clean-up (recommend; do in step 1 of the plan)

- **Remove `react-router`.** There's one page, and the other pages are out of scope. Nav items become plain links.
- **Remove `src/services/apiClient.ts`** and `VITE_API_BASE_URL`. There's no API; data is mocked locally.
- **Keep Vitest** but don't write tests (out of scope), or remove it to keep the repo minimal. Recommendation: remove it, since tests are explicitly out of scope and unused tooling is noise for reviewers.
- Rename the brand ("Ridder") to Little Lark, and replace the placeholder tokens and layout.
