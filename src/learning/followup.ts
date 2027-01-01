import { course, script } from "../courses/chosen"
import type { Replies } from "../courses/types"
import { told } from "../i18n"
import { teachers } from "./dialogue"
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
/** Fits any question, if no model can answer it. */
export const undecided = saying(question)

/**
 * The learner's next line, if it needs no model. It looks at the tutor's last message only,
 * so a new topic counts at once. `turn` varies the reactions. Questions of all other kinds return undefined.
 */
export function quickReply(reply: string, turn: number): Phrase | undefined {
  // Small talk that comes up in every chat. The last sentence decides, after a full look at "Good. And you?".
  const known = find(whole, plain(reply))
  if (known) return saying(known)
  const said = sentences(reply)
  const final = said.at(-1) ?? ""
  const goodbye = said.filter((part) => !part.includes("?")).map((part) => find(farewell, plain(part))).find(Boolean)
  if (goodbye) return saying(goodbye)
  if (final.includes("?")) return undefined
  // A reaction follows any statement. The chat model only repeats statements.
  return saying(find(last, plain(final)) ?? statement[turn % statement.length])
}

/** The model speaks for the learner, so an answer with one of these names is a mistake. */
const names = () => ["alex", ...Object.values(teachers).map(({ name }) => told(name, "en").toLowerCase())]
/** One short sentence of the model's English, or nothing if it is too long or only repeats the tutor. */
export function usableAnswer(raw: string, reply: string) {
  const text = raw.replace(/^\s*Alex:\s*/iu, "").split("\n", 1)[0].trim()
  const [first = "", second = ""] = text.match(/(?:[^.!?]|\.\d)+[.!?]+/gu) ?? []
  const words = (text: string): string[] => text.toLowerCase().match(/[\p{L}\d']+/gu) ?? []
  // Asked about "your dog", the model sometimes answers about "your dog" as well.
  const asked = new Set(reply.toLowerCase().match(/\byour \p{L}+/gu))
  const answer = (first.split(/\s+/).length > 2 ? first : first + second)
    .trim()
    .replace(/\b([Yy])our \p{L}+/gu, (own, y: string) => (asked.has(own.toLowerCase()) ? (y === "Y" ? "My" : "my") + own.slice(4) : own))
  const said = words(answer)
  if (!said.length || said.length > 12 || names().some((name) => said.includes(name))) return undefined
  const repeats = sentences(reply).some((part) => {
    const heard = new Set(words(part))
    return !part.includes("?") && said.every((word) => heard.has(word))
  })
  return repeats ? undefined : answer
}
