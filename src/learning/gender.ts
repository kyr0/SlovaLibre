import { script } from "../courses/chosen"
import { recast, type Gender } from "../dialogues/script"
import { roles, type Lesson, type Phrase, type Role } from "./scene"

export type { Gender }
const pairs: [Role, Role][] = [
  ["man", "woman"],
  ["boy", "girl"],
  ["dad", "mom"],
  ["teenBoy", "teenGirl"],
  ["partnerM", "partnerF"],
]

/** Roles without a grammatical gender of their own were written for a man, the teacher for a woman. */
export const genderOf = (role: Role): Gender => (role === "tutor" || pairs.some(([, f]) => f === role) ? "f" : "m")
/** Who reads a line: the teacher their own, and the voice of the learner's gender the others. */
export function readerOf(lesson: Lesson, id: string, teacher: Gender, learner?: Gender): Gender {
  if (lesson.lines.findIndex((line) => line.id === id) % 2 !== 1) return teacher
  return learner ?? genderOf(lesson.speakers[1])
}
export function cast(role: Role, gender: Gender): Role {
  const pair = pairs.find((p) => p.includes(role))
  return pair ? pair[gender === "f" ? 1 : 0] : role
}
/** The name of a role for t(). */
export function roleName(role: Role, gender?: Gender) {
  const [name, woman = name] = roles[role]
  return gender === "f" ? woman : name
}

/** The same scene with the teacher and, once chosen, the learner in roles of their own gender. */
export function personalize(lesson: Lesson, teacher: Gender, learner?: Gender): Lesson {
  const [first, second] = lesson.speakers
  const genders = [teacher, learner ?? genderOf(second)] as const
  const speakers = [cast(first, teacher), cast(second, genders[1])] as const
  const lines = lesson.lines.map((line, i): Phrase => {
    const listener = speakers[1 - (i % 2)]
    const parent = listener === "mom" || listener === "dad" ? listener : undefined
    const people = { self: genders[i % 2], other: genders[1 - (i % 2)], parent }
    return { ...line, text: recast(script, line.id, line.text, people), cast: people }
  })
  return { ...lesson, speakers, lines }
}
