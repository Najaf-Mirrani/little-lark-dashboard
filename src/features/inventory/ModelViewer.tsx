import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { ModelViewerElement } from '@google/model-viewer'
import { Icon } from '@/components/ui/Icon'
import { IconButton } from '@/components/ui/IconButton'
import modelUrl from '@/assets/models/toy-biplane.glb?url'
import styles from './ModelViewer.module.css'

/** The 8 renders (toy-biplane-000.png … -315.png): the poster, and the fallback without WebGL. */
const renderUrls = Object.values(
  import.meta.glob<string>('/src/assets/renders/toy-biplane-*.png', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
).sort()

const ANGLE_STEP = 360 / renderUrls.length

// Camera, matched by eye to Figma "Angle=0°, Zoom=Fit" (toy-biplane-000.png): theta 30°.
// Theta decreases as the render angle grows (-045.png is close to theta −15°).
const THETA_AT_0 = 30
/** Fixed vertical angle (phi), so dragging only turns the plane around. */
const PHI = '70deg'
/** Distance as a share of model-viewer's framing distance: the plane is ~180px wide at Fit, as in Figma. */
const RADIUS = '115%'
/**
 * Zoom narrows the field of view (the camera doesn't move): 2× is the angle with half the
 * tangent. model-viewer widens the fit angle to suit the stage's aspect ratio, so zoom is
 * measured from its actual maximum (getMaximumFieldOfView), not from FOV_FIT.
 */
const FOV_FIT = 30
const MAX_ZOOM = 2
const toRadians = (degrees: number) => (degrees * Math.PI) / 180
const toDegrees = (radians: number) => (radians * 180) / Math.PI
const zoomedFov = (fitFov: number, zoom: number) =>
  toDegrees(2 * Math.atan(Math.tan(toRadians(fitFov / 2)) / zoom))
const zoomOf = (fitFov: number, fov: number) =>
  Math.tan(toRadians(fitFov / 2)) / Math.tan(toRadians(fov / 2))

type Mode = 'loading' | 'model' | 'fallback'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const supportsWebGL = () => document.createElement('canvas').getContext('webgl2') !== null

/** Camera position for a render angle (unwrapped angles turn the camera the short way). */
const orbitFor = (angle: number) => `${THETA_AT_0 - angle}deg ${PHI} ${RADIUS}`
/** field-of-view takes the unadjusted angle, like FOV_FIT; model-viewer adjusts it. */
const fovFor = (zoom: number) => `${zoomedFov(FOV_FIT, zoom)}deg`

const normalize = (degrees: number) => ((Math.round(degrees) % 360) + 360) % 360

/**
 * The .glb stores its colours as sRGB (the fuselage is #2563eb / 255), but glTF reads them
 * as linear, so the model looks washed out next to the renders. Convert them once on load.
 */
function fixMaterialColours(viewer: ModelViewerElement) {
  const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  for (const material of viewer.model?.materials ?? []) {
    const [r, g, b, a] = material.pbrMetallicRoughness.baseColorFactor
    material.pbrMetallicRoughness.setBaseColorFactor([toLinear(r), toLinear(g), toLinear(b), a])
  }
}

interface ModelViewerProps {
  /** Describes the product, e.g. "Sky Hopper biplane". */
  alt: string
}

/**
 * Figma "3D viewer" (50:512): the toy on an orbit ring, zoom buttons top-right, rotate
 * buttons in the bottom corners and a "Drag to rotate" hint.
 *
 * The 3D model (<model-viewer>, DECISIONS L2) loads lazily over the 0° render. Drag rotates
 * around the plane, scroll or pinch zooms 1×–2×, and the buttons rotate 45° (snapping to
 * the 8 Figma angles) or zoom to Fit / 2×. It never rotates by itself. Without WebGL, or if
 * the model fails, the renders stay and the buttons step through them.
 */
export function ModelViewer({ alt }: ModelViewerProps) {
  const viewerRef = useRef<ModelViewerElement>(null)
  const [mode, setMode] = useState<Mode>(() => (supportsWebGL() ? 'loading' : 'fallback'))
  /** The angle shown by the buttons (and the render in fallback mode), in degrees. */
  const [angle, setAngle] = useState(0)
  /** 1 (Fit) to 2; drives the zoom buttons and fades the orbit ring. */
  const [zoomLevel, setZoomLevel] = useState(1)
  /** Read when the model loads, so it opens where the buttons left the renders. */
  const viewRef = useRef({ angle, zoomLevel })
  useEffect(() => {
    viewRef.current = { angle, zoomLevel }
  })

  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer || !supportsWebGL()) return

    const onLoad = () => {
      fixMaterialColours(viewer)
      const view = viewRef.current
      viewer.cameraOrbit = orbitFor(view.angle)
      viewer.fieldOfView = fovFor(view.zoomLevel)
      viewer.jumpCameraToGoal()
      setMode('model')
    }
    const onError = () => setMode('fallback')
    const onCameraChange = () => {
      const fitFov = viewer.getMaximumFieldOfView()
      // The 2× limit for scroll and pinch. Unlike the maximum, model-viewer uses
      // min-field-of-view as given, so it's set from the actual fit angle, and again
      // whenever a resize changes that angle.
      const minFov = zoomedFov(fitFov, MAX_ZOOM)
      if (Math.abs(viewer.getMinimumFieldOfView() - minFov) > 0.01) {
        viewer.minFieldOfView = `${minFov}deg`
      }
      setZoomLevel(zoomOf(fitFov, viewer.getFieldOfView()))
    }
    viewer.addEventListener('load', onLoad)
    viewer.addEventListener('error', onError)
    viewer.addEventListener('camera-change', onCameraChange)
    // Lazy: the ~1 MB viewer (three.js) loads only once the card is on screen.
    import('@google/model-viewer').catch(onError)

    return () => {
      viewer.removeEventListener('load', onLoad)
      viewer.removeEventListener('error', onError)
      viewer.removeEventListener('camera-change', onCameraChange)
    }
  }, [])

  function moveCamera(update: (viewer: ModelViewerElement) => void) {
    const viewer = viewerRef.current
    if (mode !== 'model' || !viewer) return
    update(viewer)
    if (prefersReducedMotion()) viewer.jumpCameraToGoal()
  }

  function rotate(direction: 1 | -1) {
    let current = angle
    const viewer = viewerRef.current
    if (mode === 'model' && viewer) {
      // Start from where a drag left the plane, snapped to the nearest 45°.
      const theta = toDegrees(viewer.getCameraOrbit().theta)
      current = Math.round((THETA_AT_0 - theta) / ANGLE_STEP) * ANGLE_STEP
    }
    const next = current + direction * ANGLE_STEP
    setAngle(normalize(next))
    moveCamera((model) => {
      model.cameraOrbit = orbitFor(next)
    })
  }

  /** The buttons go straight to Fit or 2×, the two zoom levels designed in Figma. */
  function zoomTo(level: number) {
    if (mode === 'model') {
      moveCamera((model) => {
        model.fieldOfView = fovFor(level)
      })
    } else {
      setZoomLevel(level)
    }
  }

  const atFit = zoomLevel < 1.01
  const at2x = zoomLevel > MAX_ZOOM - 0.01

  return (
    <div
      className={styles.stage}
      data-mode={mode}
      style={{ '--zoom-progress': zoomLevel - 1 } as CSSProperties}
    >
      <div className={styles.scene}>
        <svg className={styles.orbit} aria-hidden="true">
          {/* 236×50 ring with a 1.5px inside stroke, so the radii are 0.75 smaller. */}
          <ellipse className={styles.ring} cx="118" cy="25" rx="117.25" ry="24.25" />
          {/* Arrow (12×7) at the ring's right end; Figma exports no path for it, so it's a chevron matching the render. */}
          <polyline className={styles.arrow} points="0.875,0.875 6,6.125 11.125,0.875" />
        </svg>
        {/* Poster while the model loads (the buttons already work on it); the fallback view. */}
        <img
          className={styles.render}
          src={renderUrls[angle / ANGLE_STEP]}
          alt={mode === 'model' ? '' : `${alt}, seen from ${angle}°`}
          draggable={false}
        />
      </div>

      <model-viewer
        ref={viewerRef}
        className={styles.viewer}
        src={modelUrl}
        alt={`${alt}, 3D model. Drag or use the arrow keys to rotate.`}
        camera-controls
        camera-orbit={orbitFor(0)}
        min-camera-orbit={`auto ${PHI} ${RADIUS}`}
        max-camera-orbit={`auto ${PHI} ${RADIUS}`}
        field-of-view={`${FOV_FIT}deg`}
        max-field-of-view={`${FOV_FIT}deg`}
        interaction-prompt="none"
        touch-action="pan-y"
        disable-pan
        disable-tap
        shadow-intensity="1"
        hidden={mode === 'fallback'}
      />

      <div className={styles.zoomControls}>
        <IconButton
          icon="zoom-in"
          label="Zoom in"
          aria-disabled={at2x}
          onClick={() => zoomTo(MAX_ZOOM)}
        />
        <IconButton
          icon="zoom-out"
          label="Zoom out"
          aria-disabled={atFit}
          onClick={() => zoomTo(1)}
        />
      </div>

      <div className={styles.bottomBar}>
        <IconButton icon="rotate-ccw" label="Rotate left 45°" onClick={() => rotate(-1)} />
        {mode !== 'fallback' && (
          <p className={`text-caption-medium ${styles.hint}`} aria-hidden="true">
            <Icon name="rotate-3d" size={16} />
            Drag to rotate
          </p>
        )}
        <IconButton icon="rotate-cw" label="Rotate right 45°" onClick={() => rotate(1)} />
      </div>

      <p className="visually-hidden" role="status">
        {angle}°, zoom {atFit ? 'fit' : at2x ? '2×' : `${zoomLevel.toFixed(1)}×`}
      </p>
    </div>
  )
}
