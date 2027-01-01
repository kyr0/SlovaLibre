import { changed, linesIn } from "../dialogues/script"
import type { Language, Native } from "../languages"
import type { Course } from "./types"

type Entry = { load: () => Promise<{ course: Course }>; /** The languages that explain it, the usual one first. */ from: readonly [Native, ...Native[]] }
/** Every course that can be learned. */
export const courses: Partial<Record<Language, Entry>> = {
  ru: { load: () => import("./ru"), from: ["en", "de"] },
  de: { load: () => import("./de"), from: ["en", "ru"] },
  en: { load: () => import("./en"), from: ["ru", "de"] },
}
/** The language that the learner studies. The page reads it once: another course needs a reload, so nothing of the old one stays. */
const stored = globalThis.localStorage?.getItem("learning") ?? ""
const language = (Object.hasOwn(courses, stored) ? stored : "ru") as Language
const entry = courses[language]!
const [chosen, lines] = await Promise.all([entry.load(), linesIn(language)])
export const course: Course = chosen.course
/** The dialogues in the language of the course. */
export const script = changed(lines, course.changes, language)
/** The languages that explain the course. */
export const { from } = entry

/** Two languages that belong together. */
export type Pair = { learning: Language; native: Native }
/** What becomes of a pair when the learner chooses one of the two. The other one stays if it fits, and otherwise changes to one that does. */
export function pairWith({ learning, native }: Pair, chosen: Partial<Pair>): Pair {
  const wanted = { learning, native, ...chosen }
  if (courses[wanted.learning]?.from.includes(wanted.native)) return wanted
  if (chosen.learning) return { learning: chosen.learning, native: courses[chosen.learning]!.from[0] }
  const [fitting] = Object.entries(courses).find(([, { from }]) => from.includes(wanted.native))!
  return { learning: fitting as Language, native: wanted.native }
}
/** The languages that explain at least one course. */
export const explaining = (native: Native) => Object.values(courses).some(({ from }) => from.includes(native))
