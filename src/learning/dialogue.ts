import { course } from "../courses/chosen"
import type { Gender } from "../dialogues/script"
import type { Lesson, Phrase } from "./scene"
import { speechMatches } from "./token"

/** Every course has a woman and a man. */
export type Teacher = Gender
export const teachers = course.tutors
/** The teacher who was chosen last. */
export const readTeacher = (stored: string | null): Teacher => (stored === teachers.m.id ? "m" : "f")
/** A line in which the teacher says their name, as this one says it. It was written for the woman. */
export function version(p: Phrase, teacher: Teacher): Phrase {
  if (p.teacher !== "f" || teacher === "f") return p
  return { ...p, id: p.id + "-" + teachers.m.id, text: p.text.replace(teachers.f.name, teachers.m.name), teacher }
}

export type Reply = {
  line: number
  text: string
  audio?: Int16Array[]
  matched: boolean
  accepted: boolean
}

/** The cursor belongs to the conversation. Replaying a bubble never advances it. */
export class Dialogue {
  replies: Reply[] = []
  turn = 0
  draft = ""
  /** What the learner said for the draft. */
  recording?: Int16Array[]
  constructor(public lesson: Lesson) {}
  get finished() {
    return this.turn >= this.lesson.lines.length
  }
  /** Every line of the learner was right in the end. "Continue" after a wrong one does not count. */
  get succeeded() {
    return this.finished && this.lesson.lines.every((_, line) => line % 2 === 0 || this.replies.some((reply) => reply.line === line && reply.matched))
  }
  get expected(): Phrase | undefined {
    return this.lesson.lines[this.turn + 1]
  }
  get lastVisible() {
    return Math.min(this.turn + 1, this.lesson.lines.length - 1)
  }
  get retry() {
    return this.replies.at(-1)?.line === this.turn + 1
  }
  answer(text: string, audio?: Int16Array[]) {
    const expected = this.expected
    text = text.trim()
    if (!expected || !text) return false
    const matched = speechMatches(text, expected.text)
    this.replies.push({ line: this.turn + 1, text, audio, matched, accepted: matched })
    this.clear()
    if (matched) this.turn += 2
    return matched
  }
  accept() {
    const last = this.replies.at(-1)
    if (!last || !this.retry || this.finished) return false
    last.accepted = true
    this.turn += 2
    this.clear()
    return true
  }
  private clear() {
    this.draft = ""
    this.recording = undefined
  }
}
