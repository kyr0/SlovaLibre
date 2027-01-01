import { createI18n } from "defuss-i18n/core"
import { course, from } from "../courses/chosen"
import type { Notes } from "../courses/types"
import { changed, linesIn, recast, type Lines } from "../dialogues/script"
import { isNative, languages, type Language, type Native } from "../languages"
import type { Phrase } from "../learning/scene"

type Texts = Record<string, string>
/** The English text of the interface is the name of each text. TypeScript refuses one that German lacks. */
export type Key = keyof (typeof import("./de"))["default"]
/** A text of the course for the learner: what it says in English, or the words that it explains. */
export type Told = string
export type Values = Record<string, string | number>

/** The interface is written in English, so English needs no file. */
const interfaces: Record<Native, () => Promise<{ default: Texts }>> = {
  en: async () => ({ default: {} }),
  de: () => import("./de"),
  ru: () => import("./ru"),
}
const shown = new Map<Native, Texts>()
/** Fetch the texts of the interface alone. Afterwards t() can answer in this language. */
export async function loadInterface(lang: Native) {
  if (!shown.has(lang)) shown.set(lang, (await interfaces[lang]()).default)
}
type Pack = { told: Texts; notes: Notes; lines: Lines }
const packs = new Map<Native, Pack>()
/** Fetch everything that is written in this language. Afterwards told() and meaning() can answer in it. */
export async function loadTexts(lang: Native) {
  if (packs.has(lang)) return
  const [told, notes, lines] = await Promise.all([course.told[lang]?.(), course.notes[lang]?.(), linesIn(lang), loadInterface(lang)])
  packs.set(lang, { told: told?.default ?? {}, notes: notes?.default ?? { senses: {}, idioms: {}, everyday: "" }, lines: changed(lines, course.changes, lang) })
}
const pack = (lang: Native) => {
  const found = packs.get(lang)
  if (!found) throw Error("The texts of this language are not loaded: " + lang)
  return found
}
/** The languages that can answer at once. */
export const loadedTexts = () => [...packs.keys()]

const i18n = createI18n({ locale: "en", fallback: [] })
/** The language that the app explains in. */
export const language = () => i18n.locale as Native
/** Of two quick choices only the last one counts. */
export const setLanguage = (lang: Native) => i18n.loadLocale(lang, () => loadTexts(lang))

const categories = ["zero", "one", "two", "few", "many", "other"]
/** One form for each kind of number that the language has, in this order. The last one covers the rest. */
function plural(forms: string[], value: string | number, lang: Native) {
  const rules = new Intl.PluralRules(lang)
  const own = categories.filter((category) => rules.resolvedOptions().pluralCategories.some((name) => name === category))
  return forms[Math.min(own.indexOf(rules.select(Number(value))), forms.length - 1)]
}
/** The language of the course, which every text may name: {language} is "German", {in} is "in German", and {In} starts a sentence. */
function taught(lang: Native): Values {
  const { english } = languages[course.language]
  const within = shown.get(lang)?.[`in ${english}` satisfies Key] ?? `in ${english}`
  return { language: shown.get(lang)?.[english satisfies Key] ?? english, in: within, In: within.charAt(0).toUpperCase() + within.slice(1) }
}
/** `{name}` is a value. `{days:day|days}` is the word that fits it. */
function filled(text: string, values: Values | undefined, lang: Native) {
  if (!text.includes("{")) return text
  const known = { ...taught(lang), ...values }
  return text.replace(/\{(\w+)(?::([^{}]+))?\}/g, (whole, name: string, forms?: string) =>
    !(name in known) ? whole : forms ? plural(forms.split("|"), known[name], lang) : String(known[name]),
  )
}
/** `#note` tells two texts apart that are the same in English, or a word in a table from the same word on its card. */
const bare = (key: string) => key.replace(/#[a-z]+$/, "")

/** A text of the interface. */
export const t = (key: Key, values?: Values, lang = language()) => filled(shown.get(lang)?.[key] ?? bare(key), values, lang)
/** An explanation with its *stars*. They surround words of the course, so that the right voice reads them. */
export function marked(key: Told, lang = language(), values?: Values) {
  const { told } = pack(lang)
  return filled(told[key] ?? told[bare(key)] ?? shown.get(lang)?.[key] ?? bare(key), values, lang)
}
/** The same for the eye. */
export const told = (key: Told, lang = language(), values?: Values) => unmarked(marked(key, lang, values))
export const unmarked = (text: string) => text.replace(/\*([^*]+)\*/g, "$1")
export const notes = (lang = language()) => pack(lang).notes

/** What a card, a line or a sentence means. */
export function meaning(p: Phrase, lang = language()): string {
  if (typeof p.own === "string") return p.own
  if (p.own) return p.own[lang] ?? p.own.en ?? ""
  const { lines } = pack(lang)
  const tutor = p.teacher && course.tutors[p.teacher]
  const id = p.teacher === "m" ? p.id.slice(0, -course.tutors.m.id.length - 1) : p.id
  const line = lines.texts.get(id)
  if (!line) return told(p.key ?? p.text, lang)
  const said = p.cast ? recast(lines, id, line, p.cast) : line
  return tutor ? said.replace("{teacher}", told(tutor.name, lang)) : said
}
/** What a button reads in this language: the text or its meaning. */
export const inLanguage = (p: Phrase, lang: Language) => (lang === course.language ? p.text : meaning(p, lang as Native))
/** In every language that is loaded. */
export const meanings = (p: Phrase) => Object.fromEntries(loadedTexts().map((lang) => [lang, meaning(p, lang)])) as Partial<Record<Native, string>>
export const lessonTitle = ({ id }: { id: string }, lang = language()) => pack(lang).lines.titles.get(id)!
export const topicTitle = ({ id }: { id: string }, lang = language()) => pack(lang).lines.topics[id]

const stored = globalThis.localStorage?.getItem("native")
await setLanguage(isNative(stored) && from.includes(stored) ? stored : from[0])
