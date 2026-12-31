/** Repeat every word 21 times. Three repetitions count per day, so the challenge takes at least seven days. */
export const goal = 21
export const perDay = 3
/** `today` counts repetitions on `day`, a local date such as 2026-12-30. */
export type Score = { total: number; day: string; today: number }
export type Scores = Record<string, Score>

export function localDay(now = new Date()) {
  const two = (n: number) => String(n).padStart(2, "0")
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`
}
/** The score as it stands on this day. A clock set back does not open another day. */
export function scoreOf(scores: Scores, id: string, day: string): Score {
  const score = scores[id]
  if (!score) return { total: 0, day, today: 0 }
  return day > score.day ? { total: score.total, day, today: 0 } : score
}
/** Count one successful repetition, unless today's three or all 21 are done. */
export function repeat(scores: Scores, id: string, day: string): { scores: Scores; counted: boolean } {
  const { total, today, day: on } = scoreOf(scores, id, day)
  if (today >= perDay || total >= goal) return { scores, counted: false }
  return { scores: { ...scores, [id]: { total: total + 1, day: on, today: today + 1 } }, counted: true }
}
/** Days of practice still needed, today included while it can add points. */
function daysFor({ total, today }: Score) {
  const rest = goal - total
  const now = perDay - today
  if (rest <= 0) return 0
  return now > 0 ? 1 + Math.ceil(Math.max(0, rest - now) / perDay) : Math.ceil(rest / perDay)
}
export function summary(scores: Scores, ids: string[], day: string) {
  const all = ids.map((id) => scoreOf(scores, id, day))
  return {
    today: all.reduce((sum, score) => sum + score.today, 0),
    started: all.filter((score) => score.total > 0).length,
    mastered: all.filter((score) => score.total >= goal).length,
    days: Math.max(0, ...all.map(daysFor)),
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
          /^\d{4}-\d{2}-\d{2}$/.test(String(entry[1]?.day)),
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
