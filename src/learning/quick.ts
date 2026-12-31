import { firstWords, sentenceOf, words, type Native, type Phrase } from "./content"

/**
 * Something that the learner had translated in the middle of a conversation. It stands between the messages, but it is none of them:
 * the teacher does not answer it, and the chat model never sees it.
 */
export type Quick = Phrase & {
  /** The language of what the learner wrote. The fields of both languages hold that text. */
  lang: Native
  /** What the conversation ended with at that moment, see here() in ui.ts. */
  after: unknown
}
let count = 0
/** `ru` stays empty until the translation is there. */
export const quickNote = (text: string, lang: Native, after: unknown): Quick => ({ id: "quick-" + ++count, ru: "", en: text, de: text, mood: "neutral", lang, after })

const key = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\d]+/gu, " ")
    .trim()
const checked = [...firstWords.flatMap((word) => sentenceOf(word) ?? []), ...words]
const russian = {
  en: new Map(checked.map((p) => [key(p.en), p.ru]).reverse() as [string, string][]),
  de: new Map(checked.map((p) => [key(p.de), p.ru]).reverse() as [string, string][]),
}
/** The Russian of a card or of its first sentence. People have checked it, so it comes before any translator. Lines of a dialogue only fit their scene. */
export const knownRussian = (text: string, lang: Native) => russian[lang].get(key(text))
