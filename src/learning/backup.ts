import { readPlayed, readScores, type Scores } from "./challenge"
import type { Review } from "./schedule"

/** The learner's progress as a file, to move it to another browser or address. */
export const writeBackup = (reviews: Review[], alphabet: Scores, dialogues: Set<string>) =>
  JSON.stringify({ app: "SlovaLibre", version: 1, reviews, alphabet, dialogues: [...dialogues] }, null, 1)

const number = (value: unknown, min: number, max: number) => typeof value === "number" && value >= min && value <= max
const isReview = (row: Partial<Review> | null): row is Review =>
  typeof row?.id === "string" &&
  // The last date that JavaScript knows.
  number(row.due, 0, 8.64e15) &&
  number(row.interval, 0, 8.64e15) &&
  number(row.ease, 1.3, 3) &&
  [row.reps, row.lapses].every((n) => Number.isSafeInteger(n) && n! >= 0)

/** Throws if the text is no such file. A damaged card is left out. Older files have no dialogues. */
export function readBackup(text: string): { reviews: Review[]; alphabet: Scores; dialogues: Set<string> } {
  const file = JSON.parse(text)
  if (file?.app !== "SlovaLibre" || file.version !== 1 || !Array.isArray(file.reviews)) throw new TypeError("Not a progress file")
  const reviews = (file.reviews as Partial<Review>[])
    .filter(isReview)
    .map(({ id, due, interval, reps, ease, lapses }) => ({ id, due, interval, reps, ease, lapses }))
  return { reviews, alphabet: readScores(JSON.stringify(file.alphabet ?? {})), dialogues: readPlayed(JSON.stringify(file.dialogues ?? [])) }
}

/** Each word keeps the higher score. */
export function mergeScores(own: Scores, saved: Scores): Scores {
  const merged = { ...own }
  for (const [word, score] of Object.entries(saved))
    if (score.total > (own[word]?.total ?? 0)) merged[word] = score
  return merged
}
