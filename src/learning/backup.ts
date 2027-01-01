import { isLanguage, type Language } from "../languages"
import { readPlayed, readScores, type Scores } from "./challenge"
import { parseAnswers, type Answers } from "../exercises/answers"
import { parseResults, type Results } from "../exercises/results"
import { parseResults as parseTests, type Results as Tests } from "../tests/results"
import type { Review } from "./schedule"

/** `exercises` are the points of the worksheets, `answers` what stands in their fields, and `tests` the best result of each level. */
export type Progress = { reviews: Review[]; alphabet: Scores; dialogues: Set<string>; exercises: Results; answers: Answers; tests: Tests }

export type Backup = Partial<Record<Language, Progress>>

/** The learner's progress as a file, to move it to another browser or address. Each course has a section of its own. */
export const writeBackup = (courses: Backup) =>
  JSON.stringify({ app: "SlovaLibre", version: 2, courses }, (_, value) => (value instanceof Set ? [...value] : value), 1)

const number = (value: unknown, min: number, max: number) => typeof value === "number" && value >= min && value <= max
const isReview = (row: Partial<Review> | null): row is Review =>
  typeof row?.id === "string" &&
  // The last date that JavaScript knows.
  number(row.due, 0, 8.64e15) &&
  number(row.interval, 0, 8.64e15) &&
  number(row.ease, 1.3, 3) &&
  [row.reps, row.lapses].every((n) => Number.isSafeInteger(n) && n! >= 0)

type Section = Record<keyof Progress, unknown>
const isSection = (value: Partial<Section> | null): value is Section => Array.isArray(value?.reviews)
function read(section: Section): Progress {
  const reviews = (section.reviews as Partial<Review>[])
    .filter(isReview)
    .map(({ id, due, interval, reps, ease, lapses }) => ({ id, due, interval, reps, ease, lapses }))
  return {
    reviews,
    alphabet: readScores(JSON.stringify(section.alphabet ?? {})),
    dialogues: readPlayed(JSON.stringify(section.dialogues ?? [])),
    exercises: parseResults(section.exercises),
    answers: parseAnswers(section.answers),
    tests: parseTests(section.tests),
  }
}

/**
 * Throws if the text is no such file. A damaged card is left out. Version 1 is from the time when the app only taught Russian. Its
 * older files have no dialogues, worksheets or tests.
 */
export function readBackup(text: string): Backup {
  const file = JSON.parse(text)
  const courses = file?.app !== "SlovaLibre" ? undefined : file.version === 1 ? { ru: file } : file.version === 2 ? file.courses : undefined
  const sections = Object.entries<Partial<Section> | null>(courses ?? {}).filter(([language]) => isLanguage(language))
  if (!sections.length || !sections.every(([, section]) => isSection(section))) throw new TypeError("Not a progress file")
  return Object.fromEntries(sections.map(([language, section]) => [language, read(section as Section)]))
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
