import type { Native } from "../learning/content"

type Translator = { translate(text: string): Promise<string> }
type Api = { create(options: { sourceLanguage: string; targetLanguage: string }): Promise<Translator> }
type Code = Native | "ru"
const api = () => (globalThis as { Translator?: Api }).Translator
const ready = new Map<string, Promise<Translator>>()

/** The browser's own translator (Chrome 138 and later). It runs on this device. */
function translator(from: Code, to: Code) {
  const key = from + to
  const known = ready.get(key) ?? api()?.create({ sourceLanguage: from, targetLanguage: to })
  if (!known) return undefined
  ready.set(key, known)
  // Refused without a click, or the download failed. The next call tries again.
  known.catch(() => ready.delete(key))
  return known
}
/** The browser downloads its language packs once and only after a click, so call this from click handlers. */
export function prepareTranslator(lang: Native, local: boolean) {
  void translator("ru", lang)
  if (local) void interpreter()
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

/** Lets an English-speaking model hold a Russian conversation. */
export type Interpreter = { english(text: string): Promise<string>; russian(text: string): Promise<string> }
export async function interpreter(): Promise<Interpreter | undefined> {
  const pair = Promise.all([translator("ru", "en"), translator("en", "ru")]).catch(() => [])
  // The first use may still download the language packs. Then the model answers in Russian itself.
  const late = new Promise<[]>((resolve) => setTimeout(resolve, 10_000, []))
  const [en, ru] = await Promise.race([pair, late])
  return en && ru && { english: (text) => en.translate(text), russian: (text) => ru.translate(text) }
}
