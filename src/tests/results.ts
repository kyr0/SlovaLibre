import type { Language } from "../languages"
import { stored } from "../stored"

/** The levels of the Common European Framework that the app can test. A0 stands for the alphabet. */
export const levelIds = ["A0", "A1", "A2", "B1", "B2"] as const
export type LevelId = (typeof levelIds)[number]
/** The parts of a test: words as in Vocabulary, conversations as in Dialogues, and exercises. */
export const areas = ["words", "dialogue", "exercise"] as const
export type Area = (typeof areas)[number]

/** A test that is going on. `answers` holds one text per answered question, empty if the learner did not know. */
export type Run = {
  level: LevelId
  seed: number
  answers: string[]
  /** Questions that the learner answered in writing instead of speaking. */
  written: number[]
}
export type Score = { right: number; total: number }
export type Result = Score & { areas: Record<Area, Score>; wrong: number[] }
type Judged = { area: Area; input: string; accepts: (answer: string, spoken: boolean) => boolean }

/** Share of right answers that a level needs. */
const enough = 0.7
/** How many right answers that is. */
export const needed = (total: number) => Math.ceil(total * enough - 1e-9)
export const isPassed = (score?: Score) => !!score && score.right >= needed(score.total)

export function evaluate(questions: Judged[], run: Run): Result {
  const result: Result = { right: 0, total: questions.length, areas: { words: { right: 0, total: 0 }, dialogue: { right: 0, total: 0 }, exercise: { right: 0, total: 0 } }, wrong: [] }
  questions.forEach((question, i) => {
    const area = result.areas[question.area]
    area.total++
    const spoken = question.input === "speak" && !run.written.includes(i)
    if (!run.answers[i] || !question.accepts(run.answers[i], spoken)) return void result.wrong.push(i)
    area.right++
    result.right++
  })
  return result
}

/** The best result of each level, with its day. */
export type Results = Partial<Record<LevelId, Score & { day: string }>>
/** The highest level that the learner passed. It includes the ones below. */
export const reached = (results: Results) => levelIds.findLast((level) => isPassed(results[level]))
/** The test that comes next. Undefined after the last one. */
export function nextLevel(results: Results): LevelId | undefined {
  const at = reached(results)
  return levelIds[at ? levelIds.indexOf(at) + 1 : 0]
}

const isCount = (value: unknown): value is number => Number.isInteger(value) && (value as number) >= 0 && (value as number) <= 100
/** Leave out everything damaged. */
export function parseResults(value: unknown): Results {
  if (typeof value !== "object" || !value) return {}
  return Object.fromEntries(
    levelIds.flatMap((level) => {
      const { right, total, day } = ((value as Record<string, unknown>)[level] ?? {}) as Record<string, unknown>
      return isCount(right) && isCount(total) && total > 0 && right <= total && typeof day === "string" && /^\d{4}-\d\d-\d\d$/.test(day) ? [[level, { right, total, day }]] : []
    }),
  )
}
/** Each level keeps its better result. */
export function mergeResults(a: Results, b: Results): Results {
  const merged = { ...a }
  for (const level of levelIds) {
    const [old, next] = [a[level], b[level]]
    if (next && (!old || next.right / next.total > old.right / old.total)) merged[level] = next
  }
  return merged
}

const parse = (text: string | null): unknown => {
  try {
    return JSON.parse(text ?? "null")
  } catch {
    return undefined
  }
}
export const testsKey = (language?: Language) => stored("volna:tests", language)
export const readTests = (language?: Language) => parseResults(parse(localStorage.getItem(testsKey(language))))
export function addTests(more: Results, language?: Language) {
  const merged = mergeResults(readTests(language), more)
  localStorage.setItem(testsKey(language), JSON.stringify(merged))
  return merged
}

const runKey = stored("volna:test-run")
export function parseRun(value: unknown): Run | undefined {
  const { level, seed, answers, written } = (value ?? {}) as Partial<Run>
  const valid =
    levelIds.includes(level!) &&
    Number.isSafeInteger(seed) &&
    Array.isArray(answers) && answers.every((answer) => typeof answer === "string") &&
    Array.isArray(written) && written.every(Number.isInteger)
  return valid ? { level: level!, seed: seed!, answers, written } : undefined
}
export const readRun = () => parseRun(parse(localStorage.getItem(runKey)))
export const keepRun = (run?: Run) => (run ? localStorage.setItem(runKey, JSON.stringify(run)) : localStorage.removeItem(runKey))
