# Little Lark · Inventory dashboard

Front-end assignment: an inventory dashboard for a children's store, built with React and TypeScript from a Figma design.

> Work in progress. The full README (choices, write-up and how Claude Code was used) is written in the last step of `docs/PLAN.md`.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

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

## Stack

Vite · React 19 · TypeScript (strict) · CSS Modules with design tokens from Figma as CSS custom properties. No UI or chart libraries.

## Project structure

```
src/
  app/                 App root
  components/ui/       Generic building blocks (Button, Badge, …)
  components/layout/   App shell (sidebar, app bar)
  features/inventory/  Dashboard sections (KPI cards, chart, table, side panel, 3D viewer)
  data/                Hard-coded mock data
  lib/                 Pure helpers
  styles/              Design tokens and global styles
  assets/icons/        Icons exported from Figma (Lucide)
  assets/models/       toy-biplane.glb (best seller 3D model, shown with <model-viewer>)
  assets/renders/      8 renders of the biplane (poster while loading, fallback without WebGL)
  types/               Type declarations (the <model-viewer> JSX element)
docs/                  Spec, tokens, components, decisions, plan, Figma exports
scripts/               Helpers that turn the Figma file JSON into the specs in docs/figma/
```

## Docs

- [`docs/SPEC.md`](docs/SPEC.md): requirements, including the Figma handoff notes
- [`docs/TOKENS.md`](docs/TOKENS.md): design tokens
- [`docs/COMPONENTS.md`](docs/COMPONENTS.md): component inventory
- [`docs/DECISIONS.md`](docs/DECISIONS.md): open questions and the decisions taken
- [`docs/PLAN.md`](docs/PLAN.md): build order
