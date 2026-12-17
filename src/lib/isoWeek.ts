const DAY_MS = 24 * 60 * 60 * 1000

/** Monday of an ISO week (week 1 is the week with 4 January in it), as a UTC date. */
export function isoWeekStart(year: number, week: number): Date {
  const jan4 = new Date(Date.UTC(year, 0, 4))
  const daysSinceMonday = (jan4.getUTCDay() + 6) % 7
  const week1Monday = jan4.getTime() - daysSinceMonday * DAY_MS
  return new Date(week1Monday + (week - 1) * 7 * DAY_MS)
}

const dayMonth = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})
const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', timeZone: 'UTC' })

/** "23–29 Nov", or "26 Oct–1 Nov" when the week spans two months. */
export function formatIsoWeekRange(year: number, week: number): string {
  const start = isoWeekStart(year, week)
  const end = new Date(start.getTime() + 6 * DAY_MS)
  const sameMonth = start.getUTCMonth() === end.getUTCMonth()
  return `${sameMonth ? day.format(start) : dayMonth.format(start)}–${dayMonth.format(end)}`
}
