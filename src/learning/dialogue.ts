import type { Lesson, Phrase } from "./scene"
import { speechMatches } from "./token"

export type Teacher = "anya" | "maxim"
export const teachers = {
  anya: { en: "Masha", de: "Mascha", ru: "Маша", model: "tutor", poster: "poster" },
  maxim: { en: "Maxim", de: "Maxim", ru: "Максим", model: "male", poster: "male" },
}
/** Lines in which Masha says her name, as Maxim says them. */
export const greetings: Record<string, Pick<Phrase, "ru" | "en" | "de">> = {
  "hello-l0": { ru: "Привет, я Максим!", en: "Hi, I’m Maxim!", de: "Hallo, ich bin Maxim!" },
  "basic-name-l4": { ru: "А меня зовут Максим!", en: "And my name is Maxim!", de: "Und ich heiße Maxim!" },
}
export function version(p: Phrase, teacher: Teacher) {
  const own = greetings[p.id]
  return own && teacher === "maxim" ? { ...p, ...own, id: p.id + "-maxim" } : p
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
    const matched = speechMatches(text, expected.ru)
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
