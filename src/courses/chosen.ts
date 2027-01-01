import { linesIn } from "../dialogues/script"
import type { Course } from "./types"

const courses = {
  ru: () => import("./ru"),
}
/** The language that the learner studies. The page reads it once: another course needs a reload, so nothing of the old one stays. */
const stored = globalThis.localStorage?.getItem("learning") ?? ""
const language = (Object.hasOwn(courses, stored) ? stored : "ru") as keyof typeof courses
const [chosen, lines] = await Promise.all([courses[language](), linesIn(language)])
export const course: Course = chosen.course
/** The dialogues in the language of the course. */
export const script = lines
