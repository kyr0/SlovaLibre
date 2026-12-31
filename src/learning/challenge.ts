/** Repeat every word 21 times. Three repetitions count per day, so the challenge takes at least seven days. How many it will be depends on the learner. */
export const goal = 21
export const perDay = 3
/** Fewer repetitions than this say nothing about the pace. One word on the first evening would mean years. */
const telling = 20
/** `today` counts repetitions on `day`, a local date such as 2026-12-30. `first` is the day of the first one. */
export type Score = { total: number; day: string; today: number; first?: string }
export type Scores = Record<string, Score>

export function localDay(now = new Date()) {
  const two = (n: number) => String(n).padStart(2, "0")
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`
}
/** The score as it stands on this day. A clock set back does not open another day. */
export function scoreOf(scores: Scores, id: string, day: string): Score {
  const score = scores[id]
  if (!score) return { total: 0, day, today: 0 }
  return day > score.day ? { ...score, day, today: 0 } : score
}
const isDay = (value: unknown) => /^\d{4}-\d{2}-\d{2}$/.test(String(value))
const dayLength = 86400000
/** The day of the first repetition. Scores from before the app noted it: as late as three a day allow. */
function firstDay({ total, today, day, first }: Score) {
  return first ?? new Date(Date.parse(day) - Math.ceil((total - today) / perDay) * dayLength).toISOString().slice(0, 10)
}
/** Count one successful repetition, unless today's three or all 21 are done. */
export function repeat(scores: Scores, id: string, day: string): { scores: Scores; counted: boolean } {
  // The last repetition stands before the change of the day, so the first one is looked up there.
  const before = scores[id]
  const { total, today, day: on } = scoreOf(scores, id, day)
  if (today >= perDay || total >= goal) return { scores, counted: false }
  const first = before?.total ? firstDay(before) : on
  return { scores: { ...scores, [id]: { total: total + 1, day: on, today: today + 1, first } }, counted: true }
}
/** Fewest days of practice that a word still needs, today included while it can add points. */
function daysFor({ total, today }: Score) {
  const rest = goal - total
  const now = perDay - today
  if (rest <= 0) return 0
  return now > 0 ? 1 + Math.ceil(Math.max(0, rest - now) / perDay) : Math.ceil(rest / perDay)
}
/**
 * How the words of a table stand. `days` follows the pace of the learner since the first day: repetitions per day, days
 * without practice included. `steady` is false while there is too little to tell. Then it is the fewest days possible.
 */
export function summary(scores: Scores, ids: string[], day: string) {
  const all = ids.map((id) => scoreOf(scores, id, day))
  const sum = (count: (score: Score) => number) => all.reduce((total, score) => total + count(score), 0)
  const done = sum(({ total }) => total)
  const today = sum((score) => score.today)
  const fewest = Math.max(0, ...all.map(daysFor))
  // The stored score knows the last day of practice, which a missing first day is derived from.
  const since = ids.flatMap((id) => (scores[id]?.total ? [firstDay(scores[id])] : [])).sort()[0]
  const past = since ? Math.max(0, Math.round((Date.parse(day) - Date.parse(since)) / dayLength)) : 0
  // Today counts as soon as it helps. In the morning it would only lower the average.
  const pace = Math.max(done / (past + 1), past ? (done - today) / past : 0)
  const steady = done >= telling && fewest > 0
  return {
    today,
    since,
    perDay: Math.max(1, Math.round(pace)),
    steady,
    started: all.filter((score) => score.total > 0).length,
    mastered: all.filter((score) => score.total >= goal).length,
    days: steady ? Math.max(fewest, Math.ceil((all.length * goal - done) / pace)) : fewest,
  }
}
/** Read what the browser stored. Anything unexpected starts at zero instead of breaking the page. */
export function readScores(stored: string | null): Scores {
  try {
    const entries = Object.entries(JSON.parse(stored ?? "{}") as Record<string, Partial<Score> | null>)
    const count = (value: unknown, max: number) => Number.isInteger(value) && Number(value) >= 0 && Number(value) <= max
    return Object.fromEntries(
      entries.filter(
        (entry): entry is [string, Score] =>
          count(entry[1]?.total, goal) &&
          count(entry[1]?.today, perDay) &&
          isDay(entry[1]?.day) &&
          (entry[1]?.first === undefined || isDay(entry[1].first)),
      ),
    )
  } catch {
    return {}
  }
}

/** IDs of the dialogues that were played through. Each one counts once. */
export function readPlayed(stored: string | null): Set<string> {
  try {
    const ids = JSON.parse(stored ?? "[]")
    return new Set(Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [])
  } catch {
    return new Set()
  }
}

/** Right answers of one day. Another day starts at zero. */
export function tallyOf(stored: string | null, day: string): number {
  try {
    const { day: on, count } = JSON.parse(stored ?? "{}") as { day?: string; count?: number }
    return on === day && Number.isInteger(count) && count! > 0 ? count! : 0
  } catch {
    return 0
  }
}
