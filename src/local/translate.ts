import { course } from "../courses/chosen"
import { spoken, tidy } from "../learning/idioms"
import { target } from "../learning/token"
import { languages, natives, type Language, type Native } from "../languages"
import { ownTranslator } from "./bergamot"

type Translator = { translate(text: string): Promise<string> }
type Api = { create(options: { sourceLanguage: string; targetLanguage: string }): Promise<Translator> }
const { language: taught } = course
const { friendly } = course.chat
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
function translator(from: Language, to: Language): Promise<Translator> | undefined {
  if (from === to) return Promise.resolve({ translate: async (text) => text })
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
  for (const [from, to] of pairs) void translator(from, to)
}
export const fromCourse = async (text: string, lang: Native) =>
  (await translator(taught, lang)?.catch(() => undefined))?.translate(text)

/** Translated single words. Unlike the dictionary they keep person and tense. */
export const wordMeanings = Object.fromEntries(natives.map((lang) => [lang, new Map<string, string>()])) as Record<Native, Map<string, string>>
export async function translateWords(words: Iterable<string>, lang: Native) {
  const known = wordMeanings[lang]
  const person = new RegExp(`^(?:${languages.en.persons}|${languages.de.persons}|${languages[lang].persons}) \\p{L}`, "iu")
  for (const word of words) {
    if (known.has(word)) continue
    const text = (await fromCourse(word, lang))?.replace(/[.!?]+$/, "")
    // Alone, most words lose their sense in translation. A verb with its person is right, else the dictionary is better.
    if (!text || text.length > 30 || !person.test(text)) continue
    known.set(word, text.startsWith("I ") ? text : text[0].toLowerCase() + text.slice(1))
  }
}

/** English has one word for "ты" and "вы". Without a hint the translator mixes them. */
async function amongFriends(translator: Translator, text: string) {
  if (!friendly) return translator.translate(text)
  const { hint, lead, informal, idioms } = friendly
  const translated = async (text: string) => {
    const whole = await translator.translate(hint + text)
    const said = whole.replace(lead, "")
    return tidy(informal(said === whole ? await translator.translate(text) : said, text), text)
  }
  return (await Promise.all(spoken(text, idioms).map((part) => ("own" in part ? part.own : translated(part.text))))).join(" ")
}
/** Lets an English-speaking model hold a conversation in the language of the course. The English course needs no translator for that. */
let patience = 10_000
export type Interpreter = { english(text: string): Promise<string>; taught(text: string): Promise<string> }
const latin = /^(?:\p{Script=Latin}|\P{L})*$/u
/** `lang` is the language in which the learner may write as well. */
export async function interpreter(lang: Native): Promise<Interpreter | undefined> {
  // The model speaks the language of the English course. Only a message in other letters needs the translator.
  if (taught === "en") return { english: async (text) => (target.knows(text) ? undefined : await translator(lang, "en")?.catch(() => undefined))?.translate(text) ?? text, taught: async (text) => text }
  const loaded = ownTranslator()
  const pair = loaded ? Promise.resolve([loaded.english, loaded.taught]) : Promise.all([translator(taught, "en"), translator("en", taught)]).catch(() => [])
  // The first use may still download the language packs. Then the model answers without a translator, and only one message waits.
  const late = new Promise<[]>((resolve) => setTimeout(resolve, patience, []))
  const [en, own] = await Promise.race([pair, late])
  patience = en ? 10_000 : 300
  return (
    en &&
    own && {
      // The model understands a few words in another language with Latin letters. Those in other letters need the translator.
      english: async (text) => (target.knows(text) ? en : latin.test(text) ? undefined : await translator(lang, "en")?.catch(() => undefined))?.translate(text) ?? text,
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
