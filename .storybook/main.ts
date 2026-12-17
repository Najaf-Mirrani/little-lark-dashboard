import type { StorybookConfig } from '@storybook/react-vite'

/** Storybook reuses vite.config.ts, so the `@/` alias and CSS Modules work as in the app. */
const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.tsx'],
  addons: ['storybook-addon-pseudo-states'],
  // Sidebar groups: generic pieces first, then the app shell, then dashboard components.
  storySorts: [{ order: ['UI', 'Layout', 'Inventory'] }],
  // No usage data is sent to Storybook.
  core: { disableTelemetry: true },
}

export default config
