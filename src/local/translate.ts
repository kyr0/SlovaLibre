import type { Native } from "../learning/content"

type Translator = { translate(text: string): Promise<string> }
type Api = { create(options: { sourceLanguage: string; targetLanguage: string }): Promise<Translator> }
type Code = Native | "ru"
const api = () => (globalThis as { Translator?: Api }).Translator
const ready = new Map<string, Promise<Translator>>()
/** Chrome starts one new pair of languages per click or key. The others wait here for the next one. */
const waiting = new Map<string, [from: Code, to: Code]>()
for (const press of ["mousedown", "touchend", "keydown"])
  globalThis.document?.addEventListener(press, () => {
    const [next] = waiting.values()
    if (next) void translator(...next)
  })

/** The browser's own translator (Chrome 138 and later). It runs on this device. */
function translator(from: Code, to: Code) {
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
  // The way into Russian comes first. A quick translation needs nothing else.
  const pairs: [Code, Code][] = [[lang, "en"], ["en", "ru"], ["ru", lang], ["ru", "en"]]
  for (const [from, to] of pairs) if (from !== to) void translator(from, to)
}
export const fromRussian = async (text: string, lang: Native) =>
  (await translator("ru", lang)?.catch(() => undefined))?.translate(text)

/** Translated single words. Unlike the dictionary they keep person and tense. */
export const wordMeanings = { de: new Map<string, string>(), en: new Map<string, string>() }
export async function translateWords(words: Iterable<string>, lang: Native) {
  const known = wordMeanings[lang]
  for (const word of words) {
    if (known.has(word)) continue
    const text = (await fromRussian(word, lang))?.replace(/[.!?]+$/, "")
    // Alone, most words lose their sense in translation. A verb with its person is right, else the dictionary is better.
    if (!text || text.length > 30 || !/^(ich|du|er|sie|es|wir|ihr|I|you|he|she|it|we|they) \p{L}/iu.test(text)) continue
    known.set(word, text.startsWith("I ") ? text : text[0].toLowerCase() + text.slice(1))
  }
}

const yours: Record<string, string> = { "": "твой", а: "твоя", е: "твоё", и: "твои", у: "твою", его: "твоего", ему: "твоему", ей: "твоей", им: "твоим", ем: "твоём", их: "твоих", ими: "твоими" }
/** "Ваше" may remain, although the sentence says "ты". */
export const informal = (text: string) =>
  text.replace(/(?<![а-яё])(в)аш(его|ему|ими|ей|им|ем|их|а|е|и|у|)(?![а-яё])/giu, (_, first: string, end: string) => (first === "В" ? yours[end.toLowerCase()].replace("т", "Т") : yours[end.toLowerCase()]))

/** English has one word for "ты" and "вы". Without a hint the translator mixes them. */
async function amongFriends(ru: Translator, text: string) {
  const friendly = await ru.translate("My dear friend, " + text)
  const said = friendly.replace(/^Мой дорогой друг[,!.]?\s*/iu, "")
  return said === friendly ? ru.translate(text) : informal(said.replace(/^./u, (first) => first.toUpperCase()))
}
/** Lets an English-speaking model hold a Russian conversation. */
let patience = 10_000
export type Interpreter = { english(text: string): Promise<string>; russian(text: string): Promise<string> }
export async function interpreter(): Promise<Interpreter | undefined> {
  const pair = Promise.all([translator("ru", "en"), translator("en", "ru")]).catch(() => [])
  // The first use may still download the language packs. Then the model answers in Russian itself, and only one message waits.
  const late = new Promise<[]>((resolve) => setTimeout(resolve, patience, []))
  const [en, ru] = await Promise.race([pair, late])
  patience = en ? 10_000 : 300
  return (
    en &&
    ru && {
      english: (text) => en.translate(text),
      russian: (text) => amongFriends(ru, text),
    }
  )
}
/**
 * What the learner wrote in their own language, in the Russian of a friend. Undefined without the translator of the browser.
 * German takes the way over English, because the hint that turns "вы" into "ты" works there.
 */
export async function intoRussian(text: string, lang: Native) {
  const pair = Promise.all([lang === "en" ? undefined : translator(lang, "en"), translator("en", "ru")])
  // The first use downloads the language packs.
  const [own, ru] = await Promise.race([pair, new Promise<[]>((resolve) => setTimeout(resolve, 30_000, []))])
  if (!ru || (!own && lang !== "en")) return undefined
  return amongFriends(ru, own ? await own.translate(text) : text)
}
