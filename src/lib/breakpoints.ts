/**
 * Layout breakpoint (Figma "Notes · 03": the mobile layout is used below 1280px).
 * CSS can't read custom properties in @media, so stylesheets write `(width >= 1280px)`
 * literally; JS uses these constants.
 */
export const BREAKPOINT_DESKTOP = 1280

export const DESKTOP_MEDIA_QUERY = `(width >= ${BREAKPOINT_DESKTOP}px)`
