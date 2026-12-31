import { forms } from "./gender"
import { greetings, version } from "./dialogue"
import { additions } from "./lexicon"
import { tokens } from "./token"
import { opinions, plans } from "./advanced"
import { basics } from "./basics"
import { essentials } from "./essentials"
import { starters } from "./starters"
import { children, teens } from "./family"
import { home, food } from "./household"
import { travel, health } from "./travel"
import { partners, leisure, errands } from "./social"
import type { Level } from "./level"
import type { Lesson, Phrase } from "./scene"

export { moods, roles, type Native, type Mood, type Phrase, type Lesson } from "./scene"

/** Topics with a `level` were written for it. The dialogues of the others belong to A1 or A2, see `levelOf`. */
export const topics: { id: string; en: string; de: string; ru: string; scenes: Lesson[]; level?: Level }[] = [
  { id: "basics", en: "First steps", de: "Erste Schritte", ru: "Первые шаги", scenes: basics },
  {
    id: "starter",
    en: "First conversations",
    de: "Erste Gespräche",
    ru: "Первые разговоры",
    scenes: starters,
  },
  {
    id: "children",
    en: "Children and parents",
    de: "Kinder und Eltern",
    ru: "Дети и родители",
    scenes: children,
  },
  {
    id: "teens",
    en: "Teen life and friends",
    de: "Jugend und Freunde",
    ru: "Подростки и друзья",
    scenes: teens,
  },
  { id: "partners", en: "Life as a couple", de: "Zu zweit", ru: "Жизнь вдвоём", scenes: partners },
  { id: "home", en: "Home and hygiene", de: "Haushalt und Körperpflege", ru: "Дом и гигиена", scenes: home },
  { id: "food", en: "Meals and groceries", de: "Essen und Einkaufen", ru: "Еда и покупки", scenes: food },
  {
    id: "leisure",
    en: "Hobbies and free time",
    de: "Hobbys und Freizeit",
    ru: "Хобби и отдых",
    scenes: leisure,
  },
  { id: "town", en: "Work and errands", de: "Arbeit und Erledigungen", ru: "Работа и дела", scenes: errands },
  {
    id: "travel",
    en: "Transport and vacations",
    de: "Verkehr und Urlaub",
    ru: "Транспорт и отпуск",
    scenes: travel,
  },
  {
    id: "health",
    en: "Health and doctor visits",
    de: "Gesundheit und Arztbesuche",
    ru: "Здоровье и врачи",
    scenes: health,
  },
  { id: "plans", en: "Problems and plans", de: "Probleme und Pläne", ru: "Проблемы и планы", scenes: plans, level: "B1" },
  { id: "opinions", en: "Opinions and arguments", de: "Meinungen und Argumente", ru: "Мнения и аргументы", scenes: opinions, level: "B2" },
]
export const lessons = topics.flatMap((t) => t.scenes)
export const highlights = lessons.flatMap((l) => l.words)
export const words = [...highlights, ...additions]
/** Lines in which the teacher says their name exist in a second version for Maxim. */
export const spokenLines = (l: Lesson) => [
  ...l.lines,
  ...l.lines.filter((p) => greetings[p.id]).map((p) => version(p, "maxim")),
]
const byForm = new Map(words.map((p) => [p.ru.normalize("NFC").toLowerCase(), p]))
const sentences = new Map<string, Phrase>()
/** The words of level A0 in learning order. Each one has a short sentence of its own. */
export const firstWords = essentials.flatMap(([group, rows]) =>
  rows
    .trim()
    .split("\n")
    .map((row, i) => {
      const [form, ru, en, de] = row.split("|")
      const card = byForm.get(form)
      if (!card || !de || sentences.has(card.id)) throw Error("Invalid or repeated first word " + row)
      sentences.set(card.id, { id: `a0-${group}-${i}`, ru, en, de, mood: "neutral" })
      return card
    }),
)
export const phrases = [...lessons.flatMap(spokenLines), ...words, ...sentences.values()]
/** The sentence of a word of level A0. */
export const sentenceOf = (p: Phrase) => sentences.get(p.id)
export const plain = (word: string) => word.normalize("NFC").replaceAll("\u0301", "").toLowerCase()
const withoutYo = new Map(words.map((p) => [plain(p.ru).replaceAll("ё", "е"), p]))
// A dialogue line recast to the other gender means the same as the written form.
for (const [, m, f] of Object.values(forms))
  for (const [form, other] of [
    [plain(m), plain(f)],
    [plain(f), plain(m)],
  ]) {
    const card = byForm.get(form) ?? byForm.get(other)
    const key = form.replaceAll("ё", "е")
    if (card && !withoutYo.has(key)) withoutYo.set(key, card)
  }
/** Split Russian text into its words, each with its card if there is one, and the text between them. */
export function glossary(text: string) {
  return text.normalize("NFC").replaceAll("\u0301", "").split(/([а-яё]+(?:-[а-яё]+)*)/iu).flatMap((part, i) => {
    if (!part) return []
    if (i % 2 === 0) return [{ text: part, word: false, card: undefined }]
    const key = plain(part)
    return [{ text: part, word: true, card: byForm.get(key) ?? withoutYo.get(key.replaceAll("ё", "е")) }]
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
    for (const token of new Set(tokens(line.ru))) {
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
export const picture = (p: Phrase) => sceneImages.get(p.id) ?? "/pictures/" + (p.image ?? p.id) + ".svg"

/** Replace a word with a gap. Only mask whole forms, including repeats. */
export const withGap = (text: string, form: string) =>
  text.replace(/[а-яё]+(?:-[а-яё]+)*/giu, (word) => (word.toLowerCase() === form.toLowerCase() ? "___" : word))
/** Use a real example in the selected lesson/topic. Elsewhere a word of level A0 has its own simple sentence. */
export function exampleFor(p: Phrase, scope: string, current: Lesson) {
  const simple = sentenceOf(p)
  if (simple && scope !== "lesson" && !topics.some((t) => t.id === scope)) return { line: simple, blank: withGap(simple.ru, p.ru) }
  const examplesForWord = examples.get(p.id)
  const matches = (lesson: Lesson) =>
    scope === "lesson" ? lesson === current : !scope || topicOf(lesson).id === scope
  const line = examplesForWord?.find((e) => matches(e.lesson) && tokens(e.line.ru).length > 1)?.line
  if (!line) return
  const blank = withGap(line.ru, p.ru)
  if (tokens(blank).length) return { line, blank }
}
export function topicOf(l: Lesson) {
  return topics.find((t) => t.scenes.includes(l))!
}
function fold(s: string) {
  return s
    .toLowerCase()
    .replaceAll("ё", "е")
    .replaceAll("ß", "ss")
    .replace(/[äöüé]/g, (c) => c.normalize("NFD")[0])
    .replace(/[^\p{L}\d]+/gu, " ")
    .trim()
}
const trilingual = ({ ru, en, de }: Pick<Phrase, "ru" | "en" | "de">) => [ru, en, de].join(" ")
const searchText = lessons.map((l) =>
  fold(
    [
      trilingual(topicOf(l)),
      trilingual(l),
      ...spokenLines(l).map(trilingual),
      ...l.words.map(trilingual),
    ].join(" "),
  ),
)
export function matchingLessons(topic: string, query: string) {
  const terms = fold(query).split(" ")
  return lessons.flatMap((l, i) =>
    (!topic || topicOf(l).id === topic) && terms.every((term) => searchText[i].includes(term)) ? [i] : [],
  )
}
export function matchesCard(p: Phrase, query: string) {
  const text = fold(trilingual(p))
  return fold(query)
    .split(" ")
    .every((term) => text.includes(term))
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
