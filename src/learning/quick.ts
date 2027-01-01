import { meaning } from "../i18n"
import { firstWords, sentenceOf, words, type Native, type Phrase } from "./content"

/**
 * Something that the learner had translated in the middle of a conversation. It stands between the messages, but it is none of them:
 * the teacher does not answer it, and the chat model never sees it.
 */
export type Quick = Phrase & {
  /** The language of what the learner wrote. It counts as the meaning in every language. */
  lang: Native
  /** What the conversation ended with at that moment, see here() in ui.ts. */
  after: unknown
}
let count = 0
/** `text` stays empty until the translation is there. */
export const quickNote = (own: string, lang: Native, after: unknown): Quick => ({ id: "quick-" + ++count, text: "", own, mood: "neutral", lang, after })

const key = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\d]+/gu, " ")
    .trim()
const checked = [...firstWords.flatMap((word) => sentenceOf(word) ?? []), ...words]
const known = new Map<Native, Map<string, string>>()
/** The text of a card or of its first sentence. People have checked it, so it comes before any translator. Lines of a dialogue only fit their scene. */
export function knownText(text: string, lang: Native) {
  let texts = known.get(lang)
  if (!texts) known.set(lang, (texts = new Map(checked.map((p): [string, string] => [key(meaning(p, lang)), p.text]).reverse())))
  return texts.get(key(text))
}
