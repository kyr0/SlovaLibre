import { test, expect } from "bun:test"
import { loadTexts, meaning, t, type Key } from "../src/i18n"
import {
  topics,
  lessons,
  phrases,
  words,
  roles,
  matchingLessons,
  matchesCard,
  cardsFor,
  cardLevel,
  firstWords,
  lessonsAt,
  levelOf,
  spokenWords,
} from "../src/learning/content"
import { tokens } from "../src/learning/token"

await loadTexts("de")
test("all scenes have two alternating roles, short spoken turns and distinct vocabulary", () => {
  expect(lessons.length).toBeGreaterThanOrEqual(136)
  expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length)
  expect(new Set(words.map((p) => p.text.trim().toLowerCase().replaceAll("ё", "е"))).size).toBe(words.length)
  for (const lesson of lessons) {
    expect(lesson.speakers[0]).not.toBe(lesson.speakers[1])
    for (const name of lesson.speakers) for (const role of roles[name]) expect(t(role as Key, undefined, "de")).toBeTruthy()
    expect(lesson.lines).toHaveLength(6)
    expect(lesson.words).toHaveLength(6)
    const longest = levelOf(lesson) < "B" ? 7 : 9
    for (const line of lesson.lines) expect([line.text, line.text.split(/\s+/).length <= longest]).toEqual([line.text, true])
    for (const card of lesson.words) {
      // These two original headwords occur in the neuter and genitive plural.
      const form = card.id === "market-w1" ? "сладкое" : card.id === "market-w4" ? "рублей" : card.text
      expect(lesson.lines.some((line) => line.text.toLowerCase().includes(form.toLowerCase()))).toBeTrue()
    }
  }
  for (const p of phrases) {
    expect(p.id).toMatch(/^[a-z0-9-]+$/)
    expect(p.text).not.toMatch(/[a-z]/i)
    expect(meaning(p, "de") + meaning(p, "en")).not.toMatch(/\p{Script=Cyrillic}/u)
  }
})

test("find topics and expressions across all three languages, even without ё", () => {
  const ids = (topic: string, q: string) => matchingLessons(topic, q).map((i) => lessons[i].id)
  expect(ids("children", "Durst")).toContain("kid-snack")
  expect(ids("leisure", "Klavier")).toEqual(["free-piano"])
  expect(ids("leisure", "гитару")).toContain("free-guitar")
  expect(ids("", "Пойдем гулять")).toContain("free-park")
  expect(ids("food", "bakery")).toContain("food-bakery")
  expect(ids("health", "Klavier")).toEqual([])
  expect(ids("partners", "gemütlich")).toEqual([])
  const card = words.find((p) => p.text === "болит голова")!
  for (const q of ["голова", "headache", "Kopfschmerzen"]) expect(matchesCard(card, q)).toBeTrue()
  for (const topic of topics) expect(matchingLessons(topic.id, "")).toHaveLength(topic.scenes.length)
})

test("lesson, topic and global review share saved IDs without double counting grades", () => {
  const lesson = lessons.find((l) => l.id === "free-piano")!
  const line = lesson.lines[1]
  const saved = new Map([
    [line.id, 2],
    [lesson.words[0].id, 3],
    [lessons[0].lines[0].id, 1],
  ])
  expect(cardsFor("lesson", lesson, saved).slice(0, 7)).toEqual([line, ...lesson.words])
  expect(cardsFor("leisure", lesson, saved).filter((p) => p === line)).toHaveLength(1)
  expect(cardsFor("home", lesson, saved)).not.toContain(line)
  expect(cardsFor("", lesson, saved)).toHaveLength(words.length + 2)
  expect(saved.size).toBe(3)
})

test("new learners start with short everyday questions, and each dialogue adds only a few words", () => {
  expect(lessons.slice(0, 7).map((l) => l.title)).toEqual([
    "Как тебя зовут?",
    "Как дела?",
    "Откуда ты?",
    "Где ты живёшь?",
    "Сколько тебе лет?",
    "Кем ты работаешь?",
    "Брат и сестра",
  ])
  const known = new Set<string>()
  for (const lesson of topics[0].scenes) {
    for (const line of lesson.lines) expect([line.text, tokens(line.text).length <= 6]).toEqual([line.text, true])
    const words = lesson.lines.flatMap((line) => tokens(line.text)).filter((word) => !known.has(word))
    expect(new Set(words).size).toBeLessThanOrEqual(12)
    for (const word of words) known.add(word)
  }
})

test("every dialogue has one level, and a word belongs to the lowest level that needs it", () => {
  const levels = ["A1", "A2", "B1", "B2"] as const
  expect(levels.flatMap(lessonsAt).map((l) => l.id).toSorted()).toEqual(lessons.map((l) => l.id).toSorted())
  for (const level of levels) {
    expect([level, lessonsAt(level).length >= 12]).toEqual([level, true])
    expect(lessonsAt(level)).toEqual(lessons.filter((l) => levelOf(l) === level))
  }
  for (const lesson of topics[0].scenes) expect(levelOf(lesson)).toBe("A1")
  for (const word of firstWords) expect(cardLevel(word)).toBe("A1")
  for (const word of words) {
    const needed = lessons.filter((l) => l.words.includes(word) || spokenWords(l).includes(word)).map(levelOf)
    if (!firstWords.includes(word)) expect([word.text, cardLevel(word)]).toEqual([word.text, needed.toSorted()[0]])
  }
})
