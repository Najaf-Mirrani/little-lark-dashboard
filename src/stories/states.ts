/** Interaction states shown side by side in the "States" stories. */
export type InteractionState = 'default' | 'hover' | 'pressed' | 'focus' | 'disabled'

export const ALL_STATES: InteractionState[] = ['default', 'hover', 'pressed', 'focus', 'disabled']

/** The elements inside a grid cell that receive the forced state. */
const target = (state: InteractionState) => `.state-${state} :is(a, button, input, select, label)`
const focusTarget = '.state-focus :is(a, button, input, select)'

/**
 * Story parameters for storybook-addon-pseudo-states. The add-on forces a state only on
 * the elements a selector matches, so each one targets the interactive element inside
 * the grid cell for that state. :focus-within goes on every element in the focus cell,
 * for components that draw focus on a wrapper (InputField).
 */
export const pseudoStateParameters = {
  pseudo: {
    hover: [target('hover')],
    active: [target('pressed')],
    focusVisible: [focusTarget],
    focusWithin: ['.state-focus *'],
  },
}
