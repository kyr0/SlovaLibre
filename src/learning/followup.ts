import { course, script } from "../courses/chosen"
import type { Replies } from "../courses/types"
import { told } from "../i18n"
import { teachers } from "./dialogue"
import type { Level } from "./level"
import type { Phrase } from "./scene"
import { tokens } from "./token"

/** A line from dialogues/ that belongs to no dialogue. */
export const saying = (id: string): Phrase => {
  const text = script.texts.get(id)
  if (!text) throw Error("No such line: " + id)
  return { id, text, mood: "neutral" }
}
const sentences = (text: string) => text.match(/[^.!?…]+[.!?…]*/gu)?.filter((part) => /\p{L}/u.test(part)) ?? []
const plain = (text: string) => tokens(text).join(" ")
const { whole, farewell, last, statement, question } = course.chat.answers
const find = (replies: Replies, text: string) => replies.find(([pattern]) => pattern.test(text))?.[1]
/** Fits any message, if no model can answer it. `turn` varies the reactions. */
export const reaction = (reply: string, turn: number) => saying(sentences(reply).at(-1)?.includes("?") ? question : statement[turn % statement.length]!)

/** The learner's next line, if it needs no model: small talk, thanks and a farewell. It looks at the tutor's last message only. */
export function quickReply(reply: string): Phrase | undefined {
  // Small talk that comes up in every chat. The last sentence decides, after a full look at "Good. And you?".
  const known = find(whole, plain(reply))
  if (known) return saying(known)
  const said = sentences(reply)
  const final = said.at(-1) ?? ""
  const goodbye = said.filter((part) => !part.includes("?")).map((part) => find(farewell, plain(part))).find(Boolean)
  if (goodbye) return saying(goodbye)
  if (final.includes("?")) return undefined
  const thanks = find(last, plain(final))
  return thanks ? saying(thanks) : undefined
}

const words = (text: string): string[] => text.toLowerCase().replaceAll("’", "'").match(/[\p{L}\d']+/gu) ?? []
/** "He played music." and "He played loud music." are no choice. */
export function alike(a: string, b: string) {
  const [first, second] = [new Set(words(a)), new Set(words(b))]
  return [...first].filter((word) => second.has(word)).length >= 0.75 * Math.max(first.size, second.size)
}
/** "You're 22 years old." says no more than "I'm 22 years old." */
const sides = new Set(["i", "i'm", "am", "you", "you're", "are", "my", "your"])
/** How many words a learner of each level can say at once. */
const longest: Record<Level, number> = { A1: 10, A2: 12, B1: 14, B2: 18 }
/** The model speaks for the learner, so a sentence with one of these names is a mistake. */
const names = () => Object.values(teachers).map(({ name }) => told(name, "en").toLowerCase())
/** Up to two sentences of the model's English, or nothing if they are too long or only repeat the tutor. */
export function usableAnswer(raw: string, reply: string, level: Level = "A1") {
  const text = raw.split("\n", 1)[0].trim()
  // Asked about "your dog", the model sometimes answers about "your dog" as well.
  const asked = new Set(reply.toLowerCase().match(/\byour \p{L}+/gu))
  const heard = sentences(reply).map((part) => ({ question: part.includes("?"), words: new Set(words(part)) }))
  const said = (text.match(/(?:[^.!?]|\.\d)+[.!?]+/gu) ?? [])
    .map((part) => part.trim())
    .filter((part) => {
      const own = words(part)
      // A question may use the words of a statement, and an answer those of the question.
      const repeats = heard.some((other) => other.question === part.includes("?") && own.every((word) => sides.has(word) || other.words.has(word)))
      return own.length > 0 && !repeats && !/great question/i.test(part) && !names().some((name) => own.includes(name))
    })
    .slice(0, 2)
  while (said.length > 1 && words(said.join(" ")).length > longest[level]) said.pop()
  const answer = said.join(" ").replace(/\b([Yy])our \p{L}+/gu, (own, y: string) => (asked.has(own.toLowerCase()) && !said.some((part) => part.includes("?") && part.includes(own)) ? (y === "Y" ? "My" : "my") + own.slice(4) : own))
  return answer && words(answer).length <= longest[level] ? answer : undefined
}
