# Little Lark inventory dashboard

Front-end assignment: one inventory dashboard page for a children's store, desktop (≥1280) and mobile (<1280).
It's graded on fidelity to Figma, responsiveness, polish (microinteractions) and the explained process. Humans will review the code: keep it idiomatic and readable.

## Read first

- `docs/SPEC.md`: all requirements, including the Figma Handoff notes quoted in full
- `docs/TOKENS.md`: every design token with exact values
- `docs/COMPONENTS.md`: component inventory, states, props
- `docs/DECISIONS.md`: open questions and settled decisions. Don't re-decide settled items.
- `docs/PLAN.md`: build order; do one step at a time and stop for review
- `docs/FIGMA_NODES.md`: node IDs. **Prefer the saved specs and renders in `docs/figma/`** over calling Figma (the MCP quota is limited).

## Stack and commands

Vite + React 19 + TypeScript (strict), CSS Modules, npm.

- `npm run dev`: dev server
- `npm run build`: type-check and build
- `npm run lint`: oxlint
- `npm run format`: Prettier
- `npm run storybook`: component library on http://localhost:6006 (`npm run build-storybook` for a static build)

Every component has a co-located `Component.stories.tsx`. "States" stories use `StateGrid` (`src/stories/`) and storybook-addon-pseudo-states to show hover, pressed and focus side by side. Add or update the story when you add or change a component.

Component tests are Storybook `play` functions in the same story files (under a `// ── Tests` divider), written with `storybook/test` (`expect`, `fn`, `userEvent`, `within`; no extra dependencies). They check behaviour and accessibility (roles, names, keyboard, the stock rule), not pixels. Results show in the Interactions panel of each story. Rows and list items expose `data-selected` for tests.

## Rules

- **Tokens only, no magic numbers.** Colours, spacing, type, radius, shadows and motion come from CSS variables in `src/styles/tokens.css`. Never invent a value: if it can't be read from Figma, write `TODO(verify)`. Component-specific sizes (icon 18px, tile 28px, …) are allowed as commented constants.
- **Figma is the source of truth** for visuals. The PDF screenshots are approximate.
- **Fonts:** Playfair Display 600 (headings), Lato 400/700 (body), from Google Fonts.
- **Status rule:** stock `0` → Out of stock · `1–10` → Low stock · `>10` → In stock. Use the one shared helper.
- **Breakpoint:** 1280px. Below it, the mobile layout (designed at 393, fluid 320–480).
- **Suppliers:** Tiny Steps Toys BV (default), Happy Hands Trading, Nordic Play Supply.
- **Accessibility is polish:** semantic HTML, visible focus ring (2px `--color-border-focus`, outside), keyboard support for rows, panel, segmented control and select, and `prefers-reduced-motion`.
- **Latest Chrome only:** modern CSS (`:has`, `@starting-style`, native `<dialog>`, customisable select) is fine.

## Out of scope (don't build)

Backend, API or DB · auth · search, sorting, notifications · Overview, Orders and Settings pages · real ordering (Place reorder just closes the panel) · dark theme · test suites beyond the Storybook interaction tests · old browsers. The mobile menu button is visual only.

## File conventions

- Named exports, one component per file, PascalCase; co-located `Component.module.css`.
- `src/components/ui/`: generic pieces (Button, Badge, …). `src/components/layout/`: app shell. `src/features/inventory/`: dashboard-specific components, in a folder per section (`kpi`, `chart`, `best-seller`, `products`, `restock`). `src/data/`: hard-coded mock data. `src/lib/`: helpers and hooks.
- Import with the `@/` alias.
- Icons: `src/assets/icons/*.svg` are the Lucide SVGs exported from Figma. `npm run icons` turns them into `src/components/ui/iconPaths.ts`; use `<Icon name size>`, which draws inline SVG in `currentColor` with a fixed 1.75px stroke.
- Never commit secrets. The Figma token lives outside the repo.
