import type { ModelViewerElement } from '@google/model-viewer'
import type { DetailedHTMLProps, HTMLAttributes } from 'react'

/** The <model-viewer> attributes this app uses (https://modelviewer.dev/docs). */
interface ModelViewerAttributes extends HTMLAttributes<ModelViewerElement> {
  src: string
  alt: string
  'camera-controls'?: boolean
  'camera-orbit'?: string
  'min-camera-orbit'?: string
  'max-camera-orbit'?: string
  'camera-target'?: string
  'field-of-view'?: string
  'min-field-of-view'?: string
  'max-field-of-view'?: string
  'interaction-prompt'?: 'auto' | 'none'
  'touch-action'?: 'pan-y' | 'pan-x' | 'none'
  'disable-pan'?: boolean
  'disable-tap'?: boolean
  'shadow-intensity'?: string
  'shadow-softness'?: string
  exposure?: string
  loading?: 'auto' | 'lazy' | 'eager'
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': DetailedHTMLProps<ModelViewerAttributes, ModelViewerElement>
    }
  }
}
