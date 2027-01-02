import { course, script } from "../courses/chosen"
import { topics as sorted } from "../dialogues/scenes"
import { lessonTitle, loadedTexts, meaning, topicTitle } from "../i18n"
import { teachers, version } from "./dialogue"
import type { Level } from "./level"
import { additions, pictureFile } from "./lexicon"
import type { Lesson, Phrase } from "./scene"
import { target, tokens } from "./token"

export { moods, roles, type Mood, type Phrase, type Lesson } from "./scene"
export type { Native } from "../languages"

const taught = new Map(course.highlights.trim().split("\n").map((row) => {
  const [id, ...texts] = row.split(" | ")
  return [id, texts.map((text, i): Phrase => ({ id: `${id}-w${i}`, text, mood: "neutral" }))]
}))
/** Topics with a `level` were written for it. The dialogues of the others belong to A1 or A2, see `levelOf`. */
export const topics = sorted.map((topic) => ({
  ...topic,
  title: script.topics[topic.id],
  scenes: topic.scenes.map(({ id, speakers, moods }): Lesson => {
    const lines = moods.map((mood, i): Phrase => {
      const line = { id: `${id}-l${i}`, mood }
      const text = script.texts.get(line.id)!
      return text.includes("{teacher}") ? { ...line, text: text.replace("{teacher}", teachers.f.name), teacher: "f" } : { ...line, text }
    })
    return { id, title: script.titles.get(id)!, speakers, lines, words: taught.get(id)! }
  }),
}))
export const lessons = topics.flatMap((t) => t.scenes)
export const highlights = lessons.flatMap((l) => l.words)
export const words = [...highlights, ...additions]
/** Lines in which the teacher says their name exist in a second version for the man. */
export const spokenLines = (l: Lesson) => [...l.lines, ...l.lines.filter((p) => p.teacher).map((p) => version(p, "m"))]
/** A noun with its article is found by the noun. */
const form = (text: string) => target.plain(target.headword(text))
const byForm = new Map(words.map((p) => [form(p.text), p]))
/** The card of a word in this form. */
export const cardOf = (word: string) => byForm.get(form(word))
const sentences = new Map<string, Phrase>()
/** The words of level A0 in learning order. Each one has a short sentence of its own. */
export const firstWords = course.firstWords.flatMap(([group, rows]) =>
  rows
    .trim()
    .split("\n")
    .map((row, i) => {
      const [word, text] = row.split("|")
      const card = cardOf(word)
      if (!card || !text || sentences.has(card.id)) throw Error("Invalid or repeated first word " + row)
      sentences.set(card.id, { id: `a0-${group}-${i}`, text, mood: "neutral" })
      return card
    }),
)
export const phrases = [...lessons.flatMap(spokenLines), ...words, ...sentences.values()]
/** The sentence of a word of level A0. */
export const sentenceOf = (p: Phrase) => sentences.get(p.id)
export const { plain } = target
const byLooseForm = new Map(words.map((p) => [target.loose(target.headword(p.text)), p]))
// A dialogue line recast to the other gender means the same as the written form.
for (const [, m, f] of Object.values(script.forms)) {
  const men = m.split(" ")
  const women = f.split(" ")
  for (let i = 0; i < Math.min(men.length, women.length); i++)
    for (const [said, other] of [
      [men[i], women[i]],
      [women[i], men[i]],
    ]) {
      const card = byForm.get(plain(said)) ?? byForm.get(plain(other))
      if (card && !byLooseForm.has(target.loose(said))) byLooseForm.set(target.loose(said), card)
    }
}
/** Split a text into its words, each with its card if there is one, and the text between them. */
export function glossary(text: string) {
  return target.split(text).flatMap((part, i) => {
    if (!part) return []
    if (i % 2 === 0) return [{ text: part, word: false, card: undefined }]
    return [{ text: part, word: true, card: byForm.get(plain(part)) ?? byLooseForm.get(target.loose(part)) }]
  })
}
/** Of several meanings, the one that the translated sentence uses. Undefined if that stays open. */
export function meaningIn(sentence: string, meanings: string[]) {
  const text = (v: string) => " " + v.toLowerCase().replaceAll(/[^\p{L}\p{N}]+/gu, " ").trim() + " "
  const whole = text(sentence)
  const used = meanings.filter((m) => whole.includes(text(m)))
  // "wie viel" says more than "wie". Two unrelated matches leave the question open.
  const [longest] = used.sort((a, b) => b.length - a.length)
  return used.every((m) => longest.includes(m)) ? longest : undefined
}
const examples = new Map<string, { lesson: Lesson; line: Phrase }[]>()
const spoken = new Map<Lesson, Phrase[]>()

for (const lesson of lessons) {
  const found = new Set<Phrase>()
  for (const line of spokenLines(lesson)) {
    for (const token of new Set(tokens(line.text))) {
      const p = byForm.get(token)
      if (!p) throw Error("Missing word " + token + " in " + line.id)
      found.add(p)
      const lines = examples.get(p.id) ?? []
      lines.push({ lesson, line })
      examples.set(p.id, lines)
    }
  }
  spoken.set(lesson, [...found])
}
export const spokenWords = (l: Lesson) => spoken.get(l)!
const sceneImages = new Map(
  lessons.flatMap((l) => spokenLines(l).map((line) => [line.id, "/scenes/" + l.id + ".svg"] as const)),
)
export const picture = (p: Phrase) => sceneImages.get(p.id) ?? "/pictures/" + pictureFile(p.id) + ".svg"

/** Replace a word with a gap. Only mask whole forms, including repeats. An article stays, because a sentence often has another one. */
export const withGap = (text: string, card: string) => {
  const word = target.headword(card).toLowerCase()
  return target.split(text).map((part, i) => (i % 2 && part.toLowerCase() === word ? "___" : part)).join("")
}
/** Use a real example in the selected lesson/topic. Elsewhere a word of level A0 has its own simple sentence. */
export function exampleFor(p: Phrase, scope: string, current: Lesson) {
  const simple = sentenceOf(p)
  if (simple && scope !== "lesson" && !topics.some((t) => t.id === scope)) return { line: simple, blank: withGap(simple.text, p.text) }
  const examplesForWord = examples.get(p.id)
  const matches = (lesson: Lesson) =>
    scope === "lesson" ? lesson === current : !scope || topicOf(lesson).id === scope
  const line = examplesForWord?.find((e) => matches(e.lesson) && tokens(e.line.text).length > 1)?.line
  if (!line) return
  const blank = withGap(line.text, p.text)
  if (tokens(blank).length) return { line, blank }
}
export function topicOf(l: Lesson) {
  return topics.find((t) => t.scenes.includes(l))!
}
function fold(s: string) {
  return target
    .loose(s)
    .replaceAll("ß", "ss")
    .replace(/[äöüé]/g, (c) => c.normalize("NFD")[0])
    .replace(/[^\p{L}\d]+/gu, " ")
    .trim()
}
/** The text and what it means in the languages that are loaded. */
const inAll = (p: Phrase) => [p.text, ...loadedTexts().map((lang) => meaning(p, lang))].join(" ")
let searchable: { texts: string[]; languages: number } | undefined
/** Built with the first search, and again when another language arrives. */
function searchTexts() {
  const languages = loadedTexts()
  if (searchable?.languages !== languages.length)
    searchable = {
      languages: languages.length,
      texts: lessons.map((l) => {
        const topic = topicOf(l)
        const titles = [topic.title, l.title, ...languages.flatMap((lang) => [topicTitle(topic, lang), lessonTitle(l, lang)])]
        return fold([...titles, ...[...spokenLines(l), ...l.words].map(inAll)].join(" "))
      }),
    }
  return searchable.texts
}
export function matchingLessons(topic: string, query: string) {
  const terms = fold(query).split(" ")
  const texts = query.trim() ? searchTexts() : []
  return lessons.flatMap((l, i) =>
    (!topic || topicOf(l).id === topic) && terms.every((term) => !term || texts[i].includes(term)) ? [i] : [],
  )
}
export function matchesCard(p: Phrase, query: string) {
  const terms = fold(query).split(" ")
  if (!terms[0]) return true
  const text = fold(inAll(p))
  return terms.every((term) => text.includes(term))
}
/** Dialogues of the everyday topics that a beginner can follow after the first steps. */
const easy = new Set(
  `cafe hello metro market weather station kid-snack kid-toilet kid-cold home-teeth food-breakfast food-tea food-checkout food-bakery
  food-restaurant food-bill free-weather free-tv town-clothes town-post trip-bus trip-tram trip-taxi trip-checkin trip-flight trip-hotel
  care-doctor care-pharmacy`.split(/\s+/),
)
export const levelOf = (l: Lesson): Level => {
  const topic = topicOf(l)
  return topic.level ?? (topic.id === "basics" || easy.has(l.id) ? "A1" : "A2")
}
/** The dialogues of a level in learning order. */
export const lessonsAt = (level: Level) => lessons.filter((l) => levelOf(l) === level)
const cardLevels = new Map<string, Level>(firstWords.map((p) => [p.id, "A1"]))
for (const l of lessons.toSorted((a, b) => levelOf(a).localeCompare(levelOf(b))))
  for (const p of [...spokenLines(l), ...l.words, ...spokenWords(l)]) if (!cardLevels.has(p.id)) cardLevels.set(p.id, levelOf(l))
/** A word belongs to the lowest level with a dialogue that needs it, a word of level A0 to A1. */
export const cardLevel = (p: Phrase) => cardLevels.get(p.id)
/** A view of one shared deck, with the words of level A0 first. Filtering never copies a review or changes its due date. */
export function cardsFor(
  scope: string,
  current: Lesson,
  saved: ReadonlyMap<string, unknown>,
  spokenOnly = false,
) {
  const first = scope === "" || scope === "a0" ? firstWords : []
  const scenes =
    scope === "lesson"
      ? [current]
      : scope === ""
        ? lessons
        : (topics.find((t) => t.id === scope)?.scenes ?? [])
  const forms = scenes.flatMap(spokenWords)
  if (spokenOnly) return [...new Set([...first, ...forms])]
  const selected = scenes.flatMap((l) => spokenLines(l).filter((p) => saved.has(p.id)))
  return [...new Set([...first, ...selected, ...scenes.flatMap((l) => l.words), ...forms])]
}
