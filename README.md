# Little Lark · Inventory dashboard

Front-end assignment: an inventory dashboard for a children's store, built with React and TypeScript from a Figma design. One page, for desktop (1280px and up) and mobile (below 1280px).

![The dashboard on desktop](docs/media/desktop.png)

See it move: [desktop clip](docs/media/interactions-desktop.mp4) · [mobile clip](docs/media/interactions-mobile.mp4) (about 23 seconds each).

## Getting started

You need a recent Node.js (built with Node 26) and the latest Chrome, the browser named in the brief.

```bash
npm install
npm run dev        # http://localhost:5173
npm run storybook  # component library, http://localhost:6006
```

## Write-up

The project started from the Figma file, not from code. The tokens, component specs and handoff notes were first written down in `docs/`, with options for every open question. The page was then built in small steps: tokens, components with Storybook, KPI cards, chart, best seller, table, side panel, mobile layout and accessibility. Where possible it uses what the browser already offers, such as `<dialog>`, a customisable `<select>` and CSS transitions, because that gives keyboard support and focus handling with less code.

## How I used Claude Code

**My approach.** Claude Code generated the boilerplate, component code, tests and documentation, while I owned the sequencing, the final architecture and edge-case decisions, manual QA and the git commits. I had it write a spec before any feature code and then build one step at a time.

**What I asked it to do**

- Extract the tokens, component specs and handoff notes from Figma into `docs/`, without guessing: _"Don't guess a value you couldn't read from Figma. Mark it `TODO(verify)`."_
- Build the components with all their states, then Storybook stories and basic tests, and only then the page.
- Build the page in steps: KPI cards, chart, best seller, products table, side panel, mobile layout.
- Compare the finished page with Figma and report before changing anything: _"check every small detail first and tell me."_

**What I decided**

- All components had to be finished, including hover and selected states, before work on the page began.
- The 3D viewer was built earlier than planned, with its files moved into the standard asset folder.
- The 3D model was repaired in the project instead of waiting for a new file.
- The row outline after pressing Esc stays, because it's the keyboard focus ring.
- For open design and library questions, I made the decisions. These include a custom SVG chart, `<model-viewer>`, a native `<dialog>` and a working filter. The options and reasons are in [`docs/DECISIONS.md`](docs/DECISIONS.md).

**What I checked.** I tested the app myself in the browser, in desktop and mobile mode, at all the screen sizes given in the assignment. That's how I found the problems listed below. Claude Code ran the Storybook tests, Lighthouse and a script that compared the page with Figma.

**What I had corrected**

- **Products icon:** I noticed that its colour on the dashboard didn't match Figma and had it corrected. Figma uses a darker icon on that one card, which Claude Code had missed.
- **3D plane:** it looked hollow. The supplied file had most of its parts inside out. I raised this with the assignment giver, and later had the file repaired.
- **Table columns:** they moved when the side panel opened. Claude Code's first fix made the whole page 15px too narrow, which the Figma comparison later caught.
- **Filter labels on mobile:** they scrolled over the top bar.

**What I'd do differently.** I would test with a visible scrollbar from the start, because that's where the moving columns came from.

## Choices

The main ones are below. All of them, with the alternatives, are in [`docs/DECISIONS.md`](docs/DECISIONS.md).

**Technical**

- **No UI library:** all components are custom-built, because the handoff asks for your own components and a library's default styling would have to be overridden to match the design.
- **Chart:** custom SVG. Six points don't need a chart library, and it can follow Figma's curve exactly. Every week can be reached with the keyboard.
- **3D viewer:** Google's `<model-viewer>`, loaded separately so it doesn't hold up the page. The Figma render shows while it loads, and stays if WebGL isn't available.
- **Side panel and supplier list:** a native `<dialog>` and a native `<select>`, styled and animated with CSS.
- **Motion:** CSS only, using Figma's duration and easing tokens. With reduced motion turned on, changes are instant.

**Where the design left room**

- **Focus ring on table rows is intentional.** When the panel closes, focus returns to the row that opened it. After closing with Esc, the browser shows our 2px focus ring there, so keyboard users can see where they are. Figma doesn't draw a focus state for rows, so they use the same ring as the buttons.
- **The filter works.** The handoff says it isn't needed, but tabs that select and change nothing feel broken.
- **Pressed states** aren't in Figma. They use the next darker background token.
- **Between 480 and 1280px** the mobile layout stays 480px wide and centred, as the design only covers 320 to 480.
- **Mobile KPI cards** in a row have equal heights. In Figma the first two are uneven, which looks like a side effect of its layout.
- **Mobile KPI labels** are all centred next to their icon, as on desktop. In the mobile design only "Sold this week" is centred and the other three sit 5px higher, which looks like an inconsistency in the file.
- **On mobile the side panel fills the screen,** and the quantity field isn't focused automatically, so the keyboard doesn't cover it.
- **Sky Hopper's thumbnail is green,** as on every Figma screen, although the component's description says toys are blue.
- **The 3D model was repaired.** In the supplied file most parts were inside out, so the plane looked hollow. `scripts/repair-model.mjs` fixed that without changing its shape.

## Known gaps

- Overview, Orders, Settings, the account menu and the mobile menu button are visual only. Place reorder just closes the panel.
- The 3D plane's lighting differs slightly from the still image in Figma.
- The filter tabs, stock badge and panel buttons are 1–3px off from Figma, because they are sized by their text and its width differs slightly in Chrome. The font, weight, size and letter-spacing are the same, so I left it rather than add widths that aren't in the design. What was measured and ruled out is in [`docs/AI_LOG.md`](docs/AI_LOG.md).
- Only the latest Chrome is supported.

## What I would do next

My priorities are: make it work with real data, make it secure, make it reliable and only then add new features. Every new feature would start from an approved design.

### 1. Foundations (before production)

1. **Connect a backend with authentication.** Replace the hard-coded data with real APIs, behind a BFF (backend for frontend) layer. The browser talks only to the BFF, which handles sign-in and keeps tokens and API keys on the server. This must be in place before any production deployment.
2. **Handle real-world data.** Add loading, error and empty states for every API call, with caching and retries (e.g. TanStack Query). Add pagination or list virtualisation, so the dashboard stays fast with thousands of products.
3. **Finish what is visual-only today:** the Overview, Orders and Settings pages, the account menu, the mobile menu button, and Place reorder, which only closes the panel for now.

### 2. Quality and delivery

4. **Testing:** add end-to-end tests for the key flows (e.g. viewing and editing a product) and automated accessibility checks.
5. **CI/CD and monitoring:** run lint, tests and build on every pull request, with preview deployments, and add error tracking so production issues are noticed quickly.

### 3. Product features

6. **Drill-down KPI cards:** each card opens a page with the details behind the number, so users can act on what they see.
7. **Low-stock notifications:** alert users when a product drops below a threshold they set.
8. **Search, then AI-assisted search:** first a fast search and filtering across all products. After that, an AI assistant that answers questions about products and trends, only using data the user is allowed to see, and showing where the answer came from.

### Open questions

- Validate these priorities with real users before building further.
- Agree with the designer how the layout should behave between 481 and 1279 px, which the current brief doesn't specify.

## Scripts

| Script                    | What it does                            |
| ------------------------- | --------------------------------------- |
| `npm run dev`             | Start the dev server                    |
| `npm run build`           | Type-check and build for production     |
| `npm run preview`         | Serve the production build locally      |
| `npm run typecheck`       | Run the TypeScript compiler only        |
| `npm run lint`            | Lint with oxlint                        |
| `npm run format`          | Format all files with Prettier          |
| `npm run format:check`    | Check formatting                        |
| `npm run storybook`       | Component library on port 6006          |
| `npm run build-storybook` | Static build of the component library   |
| `npm run icons`           | Regenerate `iconPaths.ts` from the SVGs |

## Testing

The component tests are Storybook `play` functions next to each component. They check behaviour and accessibility: names and roles, keyboard use, the stock rule, filtering and the side panel. Open a story to see its results in the Interactions panel.

The assignment doesn't ask for automated tests. These are only here to check that each component works on its own, and Storybook also lets a reviewer look at the UI components one by one.

## Stack

Vite · React 19 · TypeScript (strict) · CSS Modules, with the Figma design tokens as CSS custom properties · `<model-viewer>` with three.js for the 3D plane · Storybook. No UI or chart libraries.

## Project structure

```
src/
  app/                 App root
  components/ui/       Generic building blocks (Button, Badge, …)
  components/layout/   App shell (sidebar, app bar)
  features/inventory/  The inventory page, with a folder per section: kpi, chart, best-seller, products, restock
  data/                Hard-coded mock data
  lib/                 Helpers and hooks
  styles/              Design tokens and global styles
  assets/icons/        Icons exported from Figma (Lucide)
  assets/models/       toy-biplane.glb (best seller 3D model, shown with <model-viewer>)
  assets/renders/      8 renders of the biplane (poster while loading, fallback without WebGL)
  types/               Type declarations (the <model-viewer> JSX element)
docs/                  Spec, tokens, components, decisions, plan, Figma exports
scripts/               Figma JSON → specs in docs/figma/, icon generator, 3D model repair
```

## Docs

- [`docs/SPEC.md`](docs/SPEC.md): requirements, including the Figma handoff notes
- [`docs/TOKENS.md`](docs/TOKENS.md): design tokens
- [`docs/COMPONENTS.md`](docs/COMPONENTS.md): component inventory
- [`docs/DECISIONS.md`](docs/DECISIONS.md): open questions and the decisions taken
- [`docs/PLAN.md`](docs/PLAN.md): build order
- [`docs/AI_LOG.md`](docs/AI_LOG.md): how the text width difference with Figma was investigated with Claude Code, and why it was left
