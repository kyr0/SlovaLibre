import { readPlayed, readScores, type Scores } from "./challenge"
import { parseAnswers, type Answers } from "../exercises/answers"
import { parseResults, type Results } from "../exercises/results"
import { parseResults as parseTests, type Results as Tests } from "../tests/results"
import type { Review } from "./schedule"

/** `exercises` are the points of the worksheets, `answers` what stands in their fields, and `tests` the best result of each level. */
export type Progress = { reviews: Review[]; alphabet: Scores; dialogues: Set<string>; exercises: Results; answers: Answers; tests: Tests }

/** The learner's progress as a file, to move it to another browser or address. */
export const writeBackup = (progress: Progress) =>
  JSON.stringify({ app: "SlovaLibre", version: 1, ...progress, dialogues: [...progress.dialogues] }, null, 1)

const number = (value: unknown, min: number, max: number) => typeof value === "number" && value >= min && value <= max
const isReview = (row: Partial<Review> | null): row is Review =>
  typeof row?.id === "string" &&
  // The last date that JavaScript knows.
  number(row.due, 0, 8.64e15) &&
  number(row.interval, 0, 8.64e15) &&
  number(row.ease, 1.3, 3) &&
  [row.reps, row.lapses].every((n) => Number.isSafeInteger(n) && n! >= 0)

/** Throws if the text is no such file. A damaged card is left out. Older files have no dialogues, worksheets or tests. */
export function readBackup(text: string): Progress {
  const file = JSON.parse(text)
  if (file?.app !== "SlovaLibre" || file.version !== 1 || !Array.isArray(file.reviews)) throw new TypeError("Not a progress file")
  const reviews = (file.reviews as Partial<Review>[])
    .filter(isReview)
    .map(({ id, due, interval, reps, ease, lapses }) => ({ id, due, interval, reps, ease, lapses }))
  return {
    reviews,
    alphabet: readScores(JSON.stringify(file.alphabet ?? {})),
    dialogues: readPlayed(JSON.stringify(file.dialogues ?? [])),
    exercises: parseResults(file.exercises),
    answers: parseAnswers(file.answers),
    tests: parseTests(file.tests),
  }
}

/** Each word keeps the higher score and the earlier first day. */
export function mergeScores(own: Scores, saved: Scores): Scores {
  const merged = { ...own }
  for (const [word, score] of Object.entries(saved)) {
    const best = score.total > (own[word]?.total ?? 0) ? score : own[word]
    const [first] = [own[word]?.first, score.first].filter((day) => day !== undefined).sort()
    if (best) merged[word] = first ? { ...best, first } : best
  }
  return merged
}
