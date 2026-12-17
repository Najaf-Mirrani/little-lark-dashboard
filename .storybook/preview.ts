import type { Preview } from '@storybook/react-vite'
import '@/styles/global.css'

const preview: Preview = {
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
  },
}

export default preview
