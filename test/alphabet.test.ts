import { expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { letters, letterWords, nearly, wordsIn } from "../src/learning/alphabet"
import { goal, localDay, perDay, readScores, repeat, scoreOf, summary, tallyOf, type Scores } from "../src/learning/challenge"
import { picture } from "../src/learning/content"
import { rules } from "../src/learning/rules"

const found = (text: string, spoken = false) => wordsIn(text, spoken).map((word) => word.ru)

test("the table has all 33 letters in order, each with three different words that contain it", () => {
  expect(letters.map((entry) => entry.letter).join("")).toBe("АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ")
  for (const { letter, en, de, words } of letters) {
    expect(en && de).toBeTruthy()
    expect(words).toHaveLength(3)
    for (const word of words) {
      expect(word.ru).toContain(letter.toLowerCase())
      expect(word.ru.length).toBeLessThanOrEqual(8)
      expect(word.stressed.replace("\u0301", "")).toBe(word.ru)
      // A word with more than one vowel shows its stress, unless ё does.
      expect(/\u0301|ё/.test(word.stressed)).toBe((word.ru.match(/[аеёиоуыэюя]/g) ?? []).length > 1 || word.ru.includes("ё"))
      expect(word.en && word.de).toBeTruthy()
    }
  }
  expect(new Set(letterWords.map((word) => word.ru)).size).toBe(99)
})

test("every word has its own picture", () => {
  const seen = new Set<string>()
  for (const word of letterWords) {
    const svg = readFileSync("public" + picture(word), "utf8")
    expect(svg).toMatch(/^<svg [^>]+viewBox=/)
    expect(svg).toMatch(/CC BY 4\.0|Drawn for SlovaLibre/)
    expect(svg).not.toMatch(/<(?:text|script|foreignObject|image)\b|\shref=|\son\w+=/i)
    expect(seen.has(svg)).toBeFalse()
    seen.add(svg)
  }
})

test("a table word is found in typed and spoken text", () => {
  for (const word of letterWords) {
    expect(found(word.ru.toUpperCase() + "!")).toEqual([word.ru])
    expect(found(word.ru, true)).toEqual([word.ru])
  }
  expect(found("Еж и елка")).toEqual(["ёж", "ёлка"])
  expect(found("Кот, кот, кот.", true)).toEqual(["кот"])
  // Recognizers write words that sound alike. Spelling them wrong does not count.
  expect(found("Код.", true)).toEqual(["кот"])
  expect(found("Грипп", true)).toEqual(["гриб"])
  expect(found("Ёш!", true)).toEqual(["ёж"])
  expect(found("код")).toEqual([])
  expect(found("который", true)).toEqual([])
  expect(found("kot")).toEqual([])
})

test("the word on display allows for one missed sound, other words do not match by chance", () => {
  const word = (ru: string) => letterWords.find((word) => word.ru === ru)!
  // Heard by TinyASR for correct recordings.
  for (const [heard, ru] of [["Сэр, сэр.", "сыр"], ["Ден", "день"], ["Пак", "парк"], ["Волоко", "молоко"], ["Чётко", "щётка"]])
    expect(nearly(heard, word(ru))).toBeTrue()
  for (const [heard, ru] of [["Дом", "сыр"], ["Вот так.", "утро"], ["", "кот"], ["Метро", "мост"], ["Собака", "рука"]])
    expect(nearly(heard, word(ru))).toBeFalse()
})

test("three repetitions count per day, so 21 take at least seven days", () => {
  let scores: Scores = {}
  let days = 0
  while (scoreOf(scores, "кот", localDay()).total < goal) {
    const day = localDay(new Date(2026, 11, 28 + days++))
    const counted = Array.from({ length: 5 }, () => {
      const result = repeat(scores, "кот", day)
      scores = result.scores
      return result.counted
    })
    expect(counted).toEqual([true, true, true, false, false])
    expect(scoreOf(scores, "кот", day)).toEqual({ total: days * perDay, day, today: perDay })
  }
  expect(days).toBe(7)
  expect(repeat(scores, "кот", "2027-05-01").counted).toBeFalse()
  expect(summary(scores, ["кот"], "2027-05-01")).toEqual({ today: 0, started: 1, mastered: 1, days: 0 })
  // One right repetition is enough for the score in the page header.
  expect(summary({ кот: { total: 1, day: "2026-12-30", today: 1 } }, ["кот", "кит"], "2026-12-30").started).toBe(1)
})

test("the remaining days follow the word that needs most practice", () => {
  const day = "2026-12-30"
  const left = (scores: Scores, on = day) => summary(scores, ["кот", "кит"], on).days
  const kit = { кит: { total: goal, day, today: 0 } }
  expect(left({})).toBe(7)
  expect(left({ ...kit, кот: { total: 3, day, today: 3 } })).toBe(6)
  expect(left({ ...kit, кот: { total: 1, day, today: 1 } })).toBe(7)
  expect(left({ ...kit, кот: { total: 20, day, today: 3 } })).toBe(1)
  expect(left({ ...kit, кот: { total: 20, day, today: 3 } }, "2026-12-31")).toBe(1)
})

test("midnight opens a new day in local time, and a clock set back does not", () => {
  expect(localDay(new Date(2027, 0, 2, 0, 1))).toBe("2027-01-02")
  expect(localDay(new Date(2027, 0, 1, 23, 59))).toBe("2027-01-01")
  const scores: Scores = { кот: { total: 3, day: "2026-12-30", today: 3 } }
  expect(repeat(scores, "кот", "2026-12-29").counted).toBeFalse()
  expect(repeat(scores, "кот", "2026-12-31").scores.кот).toEqual({ total: 4, day: "2026-12-31", today: 1 })
})

test("damaged storage starts at zero and keeps the valid words", () => {
  for (const stored of [null, "", "nonsense", "null", "[]"]) expect(readScores(stored)).toEqual({})
  const кот = { total: 4, day: "2026-12-30", today: 1 }
  expect(readScores(JSON.stringify({ кот, кит: { total: 99, day: "2026-12-30", today: 1 }, мёд: null, сок: 3 }))).toEqual({ кот })
})

test("every special rule is explained in English and German with examples to hear", () => {
  expect(rules.length).toBeGreaterThanOrEqual(15)
  for (const { title, text, examples } of rules) {
    for (const lang of ["en", "de"] as const) {
      expect(title[lang].length).toBeGreaterThan(3)
      expect(text[lang].length).toBeGreaterThan(30)
    }
    expect(title.en).not.toBe(title.de)
    expect(examples.length).toBeGreaterThanOrEqual(2)
    for (const example of examples) {
      expect(example.ru).toMatch(/^[а-яё]+$/)
      expect(example.en && example.de).toBeTruthy()
    }
  }
})

test("the count of right cards starts again each day", () => {
  const stored = JSON.stringify({ day: "2026-12-30", count: 4 })
  expect(tallyOf(stored, "2026-12-30")).toBe(4)
  expect(tallyOf(stored, "2026-12-31")).toBe(0)
  expect([null, "broken", "null", '{"day":"2026-12-30","count":-2}'].map((v) => tallyOf(v, "2026-12-30"))).toEqual([0, 0, 0, 0])
})
