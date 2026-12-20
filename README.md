# Little Lark · Inventory dashboard

Front-end assignment: an inventory dashboard for a children's store, built from a Figma design. One page, for desktop (1280px and up) and mobile (below 1280px).

## Live links

- **Live demo:** https://little-lark-dashboard.vercel.app (desktop at 1280px and wider, mobile layout below 1280px; try it at phone width or in Chrome DevTools)
- **Storybook:** https://little-lark-storybook.vercel.app (every component with its variants, hover, pressed and focus states side by side, and the interaction tests in the Interactions panel)

Both are deployed on Vercel from the `main` branch and update automatically on every push.

![The dashboard on desktop](docs/media/desktop.png)

See it move: [desktop clip](docs/media/interactions-desktop.mp4) · [mobile clip](docs/media/interactions-mobile.mp4) (about 23 seconds each).

## Getting started

You need Node 20.19+ (but not 21) or 22.12+, and the latest Chrome, the only browser the brief asks for.

```bash
npm install
npm run dev        # http://localhost:5173
npm run storybook  # component library, http://localhost:6006
```

## Write-up

The project started from the Figma file, not from code. The tokens, component specs and handoff notes were first written down in `docs/`, with options for every open question. Then came the components with all their states, the page section by section, and finally the mobile layout and accessibility. Where possible it uses what the browser already offers, such as `<dialog>`, `<select>` and CSS transitions, because that gives keyboard support and focus handling with less code.

## How I used Claude Code

Claude Code generated the boilerplate, component code, tests and documentation, while I owned the sequencing, the final architecture and edge-case decisions, manual QA and the git commits. I had it build one step at a time, and I reviewed the work side by side as it was being developed. I told it not to guess values it couldn't read from Figma, and to report differences before changing anything.

**What I decided**

- All components had to be finished, including hover and selected states, before work on the page began.
- The 3D viewer was built earlier than planned, with its files moved into the standard asset folder.
- The 3D model was repaired in the project instead of waiting for a new file.
- The row outline after pressing Esc stays, because it's the keyboard focus ring.
- For open design and library questions, I made the decisions. These include a custom SVG chart, `<model-viewer>`, a native `<dialog>` and a working filter. The options and reasons are in [`docs/DECISIONS.md`](docs/DECISIONS.md).

I tested the app myself in the browser, in desktop and mobile mode, at all the screen sizes given in the assignment, and had these problems corrected:

- **Products icon:** its colour didn't match Figma, which uses a darker icon on that one card.
- **3D plane:** it looked hollow, because most parts in the supplied file were inside out. I emailed the designer about it, and later had the file repaired with `scripts/repair-model.mjs`.
- **Table columns:** they moved when the side panel opened. The first fix made the page 15px too narrow, which a scripted comparison with Figma caught. Next time I would test with a visible scrollbar from the start.
- **Filter labels on mobile:** they scrolled over the top bar.

## Choices

- **No UI library:** the handoff asks for custom components, and a library's default styling would have to be overridden.
- **Chart:** custom SVG. Six points don't need a chart library, and it can follow Figma's curve exactly.
- **3D viewer:** Google's `<model-viewer>`, loaded separately so it doesn't hold up the page. A still image shows while it loads, and stays if WebGL isn't available.
- **The filter works.** The handoff says it isn't needed, but tabs that select and change nothing feel broken.
- **Mobile KPI cards** have equal heights and centred labels. Figma is uneven here, which looks like an inconsistency in the file.

## Known gaps

- Some controls are visual only (listed under "Finish what is visual-only today" below).
- The 3D plane's lighting differs slightly from the still image in Figma.
- The filter tabs, stock badge and panel buttons are 1–3px off, because Chrome and Figma measure the same text slightly differently. I left it rather than add widths that aren't in the design. The measurements are in [`docs/AI_LOG.md`](docs/AI_LOG.md).

## What I would do next

My priorities are: make it work with real data, make it secure, make it reliable and only then add new features. Every new feature would start from an approved design.

### 1. Foundations (before production)

1. **Connect a backend with authentication.** Replace the hard-coded data with real APIs, behind a BFF (backend for frontend) layer. The browser talks only to the BFF, which handles sign-in and keeps tokens and API keys on the server. This must be in place before any production deployment.
2. **Handle real-world data.** Add loading, error and empty states for every API call, with caching and retries (e.g. TanStack Query). Add pagination or list virtualisation, so the dashboard stays fast with thousands of products.
3. **Finish what is visual-only today:** the Overview, Orders and Settings pages, the account menu, the mobile menu button, and Place reorder, which only closes the panel for now.

### 2. Quality and delivery

4. **Testing:** add end-to-end tests for the key flows (e.g. filtering products and restocking one) and automated accessibility checks.
5. **CI/CD and monitoring:** run lint, tests and build on every pull request, with preview deployments, and add error tracking so production issues are noticed quickly.

### 3. Product features

6. **Drill-down KPI cards:** each card opens a page with the details behind the number, so users can act on what they see.
7. **Low-stock notifications:** alert users when a product drops below a threshold they set.
8. **Search, then AI-assisted search:** first a fast search and filtering across all products. After that, an AI assistant that answers questions about products and trends, only using data the user is allowed to see, and showing where the answer came from.

### Open questions

- Validate these priorities with real users before building further.
- Agree with the designer how the layout should behave between 481 and 1279 px, which the current brief doesn't specify. For now, the mobile layout stays 480px wide and centred.

## Scripts

| Script                            | What it does                            |
| --------------------------------- | --------------------------------------- |
| `npm run build` / `preview`       | Type-check and build, then serve it     |
| `npm run lint` / `typecheck`      | Run oxlint, or the TypeScript compiler  |
| `npm run format` / `format:check` | Format with Prettier, or only check     |
| `npm run build-storybook`         | Static build of the component library   |
| `npm run icons`                   | Regenerate `iconPaths.ts` from the SVGs |

The deployed Storybook is at https://little-lark-storybook.vercel.app.

## Testing

The assignment doesn't ask for automated tests. The Storybook tests check that each component works on its own, including keyboard use and accessibility. Open a story to see its results in the Interactions panel.

## Stack

Vite, React 19, TypeScript (strict) and CSS Modules, with the Figma tokens as CSS variables.

## Project structure

```
src/
  components/ui/       Generic building blocks (Button, Badge, …)
  components/layout/   App shell (sidebar, app bar)
  features/inventory/  The inventory page, with a folder per section
  data/                Hard-coded mock data
  lib/                 Helpers and hooks
  styles/              Design tokens and global styles
  assets/              Icons, 3D model and its still images
docs/                  Specs, decisions and Figma exports
scripts/               Figma specs, icon generator, 3D model repair
```

More in `docs/`: [spec](docs/SPEC.md) · [tokens](docs/TOKENS.md) · [components](docs/COMPONENTS.md) · [build plan](docs/PLAN.md)
