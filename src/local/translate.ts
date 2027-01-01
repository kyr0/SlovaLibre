import { course } from "../courses/chosen"
import { natives, type Language, type Native } from "../languages"

type Translator = { translate(text: string): Promise<string> }
type Api = { create(options: { sourceLanguage: string; targetLanguage: string }): Promise<Translator> }
const { language: taught } = course
const { hint, lead, informal } = course.chat.friendly
const api = () => (globalThis as { Translator?: Api }).Translator
const ready = new Map<string, Promise<Translator>>()
/** Chrome starts one new pair of languages per click or key. The others wait here for the next one. */
const waiting = new Map<string, [from: Language, to: Language]>()
for (const press of ["mousedown", "touchend", "keydown"])
  globalThis.document?.addEventListener(press, () => {
    const [next] = waiting.values()
    if (next) void translator(...next)
  })

/** The browser's own translator (Chrome 138 and later). It runs on this device. */
function translator(from: Language, to: Language) {
  const key = from + to
  const old = ready.get(key)
  if (old) return old
  const known = api()?.create({ sourceLanguage: from, targetLanguage: to })
  if (!known) return undefined
  ready.set(key, known)
  waiting.delete(key)
  known.catch((error) => {
    // Refused without a click, or the download failed. The next call tries again.
    ready.delete(key)
    if (error?.name === "NotAllowedError") waiting.set(key, [from, to])
  })
  return known
}
/** The browser downloads its language packs once and only after a click, so call this from click handlers. */
export function prepareTranslator(lang: Native) {
  // The way into the language of the course comes first. A quick translation needs nothing else.
  const pairs: [Language, Language][] = [[lang, "en"], ["en", taught], [taught, lang], [taught, "en"]]
  for (const [from, to] of pairs) if (from !== to) void translator(from, to)
}
export const fromCourse = async (text: string, lang: Native) =>
  (await translator(taught, lang)?.catch(() => undefined))?.translate(text)

/** Translated single words. Unlike the dictionary they keep person and tense. */
export const wordMeanings = Object.fromEntries(natives.map((lang) => [lang, new Map<string, string>()])) as Record<Native, Map<string, string>>
export async function translateWords(words: Iterable<string>, lang: Native) {
  const known = wordMeanings[lang]
  for (const word of words) {
    if (known.has(word)) continue
    const text = (await fromCourse(word, lang))?.replace(/[.!?]+$/, "")
    // Alone, most words lose their sense in translation. A verb with its person is right, else the dictionary is better.
    if (!text || text.length > 30 || !/^(ich|du|er|sie|es|wir|ihr|I|you|he|she|it|we|they) \p{L}/iu.test(text)) continue
    known.set(word, text.startsWith("I ") ? text : text[0].toLowerCase() + text.slice(1))
  }
}

/** English has one word for "ты" and "вы". Without a hint the translator mixes them. */
async function amongFriends(translator: Translator, text: string) {
  const friendly = await translator.translate(hint + text)
  const said = friendly.replace(lead, "")
  return said === friendly ? translator.translate(text) : informal(said.replace(/^./u, (first) => first.toUpperCase()))
}
/** Lets an English-speaking model hold a conversation in the language of the course. */
let patience = 10_000
export type Interpreter = { english(text: string): Promise<string>; taught(text: string): Promise<string> }
export async function interpreter(): Promise<Interpreter | undefined> {
  const pair = Promise.all([translator(taught, "en"), translator("en", taught)]).catch(() => [])
  // The first use may still download the language packs. Then the model answers without a translator, and only one message waits.
  const late = new Promise<[]>((resolve) => setTimeout(resolve, patience, []))
  const [en, own] = await Promise.race([pair, late])
  patience = en ? 10_000 : 300
  return (
    en &&
    own && {
      english: (text) => en.translate(text),
      taught: (text) => amongFriends(own, text),
    }
  )
}
/**
 * What the learner wrote in their own language, as a friend says it in the language of the course. Undefined without the translator of the browser.
 * German takes the way over English, because the hint that turns "вы" into "ты" works there.
 */
export async function intoCourse(text: string, lang: Native) {
  const pair = Promise.all([lang === "en" ? undefined : translator(lang, "en"), translator("en", taught)])
  // The first use downloads the language packs.
  const [own, last] = await Promise.race([pair, new Promise<[]>((resolve) => setTimeout(resolve, 30_000, []))])
  if (!last || (!own && lang !== "en")) return undefined
  return amongFriends(last, own ? await own.translate(text) : text)
}
