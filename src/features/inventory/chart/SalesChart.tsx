import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { ChartTooltip } from './ChartTooltip'
import { SALES_AXIS, SALES_YEAR, type WeekSales } from '@/data/sales'
import { cn } from '@/lib/cn'
import { formatPercentChange } from '@/lib/format'
import { formatIsoWeekRange } from '@/lib/isoWeek'
import { smoothPath } from '@/lib/smoothPath'
import { useElementSize } from '@/lib/useElementSize'
import styles from './SalesChart.module.css'

// Plot geometry from Figma (18:936 desktop, 18:1028 mobile).
/** Space above the top gridline (450) and below the bottom one (250). */
const PLOT_INSET_TOP = 8
const PLOT_INSET_BOTTOM = 6
/** Point radii: 6px points with a 2px inside stroke; the current week 10px with a 2.5px ring outside. */
const POINT_RADIUS = 2
const CURRENT_POINT_RADIUS = 6.25
/** Keyboard focus ring around the point: clear of the 10px current-week point and its ring. */
const FOCUS_RING_RADIUS = 11
/** Tooltip sits 15px above the point's centre (W48 in Figma). If the 52px tooltip wouldn't
    fit above (short mobile plot), it goes below the point instead. */
const TOOLTIP_OFFSET = 15
const TOOLTIP_HEIGHT = 52
const TOOLTIP_FLIP_BELOW = TOOLTIP_HEIGHT + TOOLTIP_OFFSET
/** Tooltips at the first and last week line up with the point instead of centring (Figma W48). */
const TOOLTIP_EDGE_OVERHANG = 15

interface SalesChartProps {
  data: WeekSales[]
  /** Shown as the dashed line. */
  average: number
}

/**
 * Line chart of units sold per week (Figma 18:936): smooth line, area, dashed average,
 * one point per week; the last week is the current one.
 *
 * Each week is a button (one tab stop, arrow keys move between weeks). Hover, keyboard
 * focus or a tap shows the tooltip; Escape hides it. The SVG itself is decorative.
 */
export function SalesChart({ data, average }: SalesChartProps) {
  const [plotRef, { width, height }] = useElementSize<HTMLDivElement>()
  const tooltipId = useId()
  const weekRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)
  /** Keyboard focus only (not a mouse click or tap): draws the ring around the point. */
  const [focusVisible, setFocusVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [tabIndexWeek, setTabIndexWeek] = useState(data.length - 1)

  const lastIndex = data.length - 1
  const activeIndex = dismissed ? null : (hoveredIndex ?? focusedIndex)

  // Scales: weeks in equal columns, value range from the fixed axis.
  const columnWidth = width / data.length
  const top = PLOT_INSET_TOP
  const bottom = height - PLOT_INSET_BOTTOM
  const x = (index: number) => columnWidth * (index + 0.5)
  const y = (value: number) =>
    bottom - ((value - SALES_AXIS.min) / (SALES_AXIS.max - SALES_AXIS.min)) * (bottom - top)
  /** Crisp 1px lines sit on half pixels. */
  const crisp = (value: number) => Math.round(value) + 0.5

  const points = data.map((week, index) => ({ x: x(index), y: y(week.units) }))
  const linePath = smoothPath(points)
  const areaPath =
    points.length > 0
      ? `${linePath}L${points[lastIndex].x},${bottom}L${points[0].x},${bottom}Z`
      : ''

  function moveFocus(event: KeyboardEvent, index: number) {
    const keys: Record<string, number> = {
      ArrowLeft: Math.max(index - 1, 0),
      ArrowRight: Math.min(index + 1, lastIndex),
      Home: 0,
      End: lastIndex,
    }
    if (event.key === 'Escape') {
      setDismissed(true)
      return
    }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = keys[event.key]
    setTabIndexWeek(next)
    weekRefs.current[next]?.focus()
  }

  /** A mouse click also focuses its week, so close the tooltip here unless the keyboard put it there. */
  function handlePointerLeave(event: PointerEvent) {
    setHoveredIndex(null)
    if (event.pointerType === 'mouse' && !focusVisible) setDismissed(true)
  }

  const ready = width > 0 && height > 0

  return (
    <div className={styles.chart}>
      <div className={styles.yAxis} aria-hidden="true">
        {ready &&
          SALES_AXIS.ticks.map((tick) => (
            <span key={tick} className={`text-caption ${styles.yLabel}`} style={{ top: y(tick) }}>
              {tick}
            </span>
          ))}
      </div>

      <div ref={plotRef} className={styles.plot} onPointerLeave={handlePointerLeave}>
        {ready && (
          <svg className={styles.svg} width={width} height={height} aria-hidden="true">
            {SALES_AXIS.ticks.map((tick) => (
              <line
                key={tick}
                className={tick === SALES_AXIS.min ? styles.axis : styles.grid}
                x1={0}
                x2={width}
                y1={crisp(y(tick))}
                y2={crisp(y(tick))}
              />
            ))}
            <path className={styles.area} d={areaPath} />
            <path className={styles.line} d={linePath} pathLength={1} />
            <line className={styles.average} x1={0} x2={width} y1={y(average)} y2={y(average)} />
            {focusVisible && focusedIndex !== null && (
              <circle
                className={styles.focusRing}
                cx={points[focusedIndex].x}
                cy={points[focusedIndex].y}
                r={FOCUS_RING_RADIUS}
              />
            )}
            {points.map((point, index) => (
              <circle
                key={data[index].week}
                className={cn(
                  styles.point,
                  index === lastIndex && styles.currentPoint,
                  index === activeIndex && styles.activePoint,
                )}
                cx={point.x}
                cy={point.y}
                r={index === lastIndex ? CURRENT_POINT_RADIUS : POINT_RADIUS}
              />
            ))}
          </svg>
        )}

        {/* One button per week column: hover, focus and tap target. */}
        <div className={styles.weeks}>
          {data.map((week, index) => (
            <button
              key={week.week}
              ref={(element) => {
                weekRefs.current[index] = element
              }}
              type="button"
              className={styles.week}
              tabIndex={index === tabIndexWeek ? 0 : -1}
              aria-label={`Week ${week.week}${index === lastIndex ? ', this week' : ''}`}
              aria-describedby={tooltipId}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') {
                  setHoveredIndex(index)
                  setDismissed(false)
                }
              }}
              onFocus={(event) => {
                setFocusedIndex(index)
                setFocusVisible(event.currentTarget.matches(':focus-visible'))
                setTabIndexWeek(index)
                setDismissed(false)
              }}
              onBlur={() => {
                setFocusedIndex(null)
                setFocusVisible(false)
              }}
              // From here on the week is in use with a pointer, not the keyboard.
              onPointerUp={() => setFocusVisible(false)}
              onKeyDown={(event) => moveFocus(event, index)}
            />
          ))}
        </div>

        {ready && (
          <WeekTooltip
            id={tooltipId}
            data={data}
            index={activeIndex}
            point={activeIndex === null ? undefined : points[activeIndex]}
          />
        )}
      </div>

      <div className={styles.xAxis} aria-hidden="true">
        {data.map((week, index) =>
          index === lastIndex ? (
            <span key={week.week} className={`text-caption-medium ${styles.current}`}>
              <span className={styles.desktopOnly}>W{week.week} · this week</span>
              <span className={styles.mobileOnly}>{week.week}</span>
            </span>
          ) : (
            <span key={week.week} className="text-caption">
              <span className={styles.desktopOnly}>W</span>
              {week.week}
            </span>
          ),
        )}
      </div>
    </div>
  )
}

interface WeekTooltipProps {
  id: string
  data: WeekSales[]
  index: number | null
  point?: { x: number; y: number }
}

/**
 * The tooltip stays in the DOM (hidden when no week is active) so every week button can
 * point at it with aria-describedby; its text follows the active week.
 */
function WeekTooltip({ id, data, index, point }: WeekTooltipProps) {
  if (index === null || !point) {
    return <div id={id} hidden />
  }

  const week = data[index]
  const previous = data[index - 1]
  const change = previous ? ` · ${formatPercentChange(week.units, previous.units)}` : ''
  const title = `Week ${week.week} · ${formatIsoWeekRange(SALES_YEAR, week.week)}`
  const value = `${week.units} units sold${change}`

  const horizontal =
    index === 0
      ? `-${TOOLTIP_EDGE_OVERHANG}px`
      : index === data.length - 1
        ? `calc(-100% + ${TOOLTIP_EDGE_OVERHANG}px)`
        : '-50%'
  const vertical =
    point.y < TOOLTIP_FLIP_BELOW ? `${TOOLTIP_OFFSET}px` : `calc(-100% - ${TOOLTIP_OFFSET}px)`

  return (
    <ChartTooltip
      key={index}
      id={id}
      title={title}
      value={value}
      style={{
        position: 'absolute',
        left: point.x,
        top: point.y,
        translate: `${horizontal} ${vertical}`,
        zIndex: 1,
      }}
    />
  )
}
