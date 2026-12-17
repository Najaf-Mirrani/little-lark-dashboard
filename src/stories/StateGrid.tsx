import type { ReactNode } from 'react'
import { ALL_STATES, type InteractionState } from './states'
import styles from './StateGrid.module.css'

interface StateGridProps {
  states?: InteractionState[]
  /** One row per entry: a label and a render function per state. */
  rows: { label: string; render: (state: InteractionState) => ReactNode }[]
}

/** Grid of rows × states, for reviewing every state of a component at once. */
export function StateGrid({ states = ALL_STATES, rows }: StateGridProps) {
  return (
    <div
      className={styles.grid}
      style={{ gridTemplateColumns: `repeat(${states.length + 1}, max-content)` }}
    >
      <span />
      {states.map((state) => (
        <span key={state} className={styles.heading}>
          {state}
        </span>
      ))}
      {rows.map((row) => (
        <Row key={row.label} label={row.label} states={states} render={row.render} />
      ))}
    </div>
  )
}

function Row({
  label,
  states,
  render,
}: {
  label: string
  states: InteractionState[]
  render: (state: InteractionState) => ReactNode
}) {
  return (
    <>
      <span className={styles.heading}>{label}</span>
      {states.map((state) => (
        <div key={state} className={`state-${state}`}>
          {render(state)}
        </div>
      ))}
    </>
  )
}
