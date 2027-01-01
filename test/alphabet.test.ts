import { expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { loadTexts, meaning, told } from "../src/i18n"
import { letters, letterWords, nearly, wordsIn } from "../src/learning/alphabet"
import { goal, localDay, perDay, readScores, repeat, scoreOf, summary, tallyOf, type Scores } from "../src/learning/challenge"
import { picture } from "../src/learning/content"
import { rules } from "../src/learning/rules"

await loadTexts("de")
const langs = ["en", "de"] as const
const found = (text: string, spoken = false) => wordsIn(text, spoken).map((word) => word.text)

test("the table has all 33 letters in order, each with three different words that contain it", () => {
  expect(letters.map((entry) => entry.letter).join("")).toBe("АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ")
  for (const { letter, hint, words } of letters) {
    for (const lang of langs) expect(told(hint, lang)).toBeTruthy()
    expect(words).toHaveLength(3)
    for (const word of words) {
      expect(word.text).toContain(letter.toLowerCase())
      expect(word.text.length).toBeLessThanOrEqual(8)
      expect(word.stressed.replace("\u0301", "")).toBe(word.text)
      // A word with more than one vowel shows its stress, unless ё does.
      expect(/\u0301|ё/.test(word.stressed)).toBe((word.text.match(/[аеёиоуыэюя]/g) ?? []).length > 1 || word.text.includes("ё"))
      for (const lang of langs) expect(meaning(word, lang)).toBeTruthy()
    }
  }
  expect(new Set(letterWords.map((word) => word.text)).size).toBe(99)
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
    expect(found(word.text.toUpperCase() + "!")).toEqual([word.text])
    expect(found(word.text, true)).toEqual([word.text])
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
  const word = (text: string) => letterWords.find((word) => word.text === text)!
  // Heard by TinyASR for correct recordings.
  for (const [heard, text] of [["Сэр, сэр.", "сыр"], ["Ден", "день"], ["Пак", "парк"], ["Волоко", "молоко"], ["Чётко", "щётка"]])
    expect(nearly(heard, word(text))).toBeTrue()
  for (const [heard, text] of [["Дом", "сыр"], ["Вот так.", "утро"], ["", "кот"], ["Метро", "мост"], ["Собака", "рука"]])
    expect(nearly(heard, word(text))).toBeFalse()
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
    expect(scoreOf(scores, "кот", day)).toEqual({ total: days * perDay, day, today: perDay, first: "2026-12-28" })
  }
  expect(days).toBe(7)
  expect(repeat(scores, "кот", "2027-05-01").counted).toBeFalse()
  expect(summary(scores, ["кот"], "2027-05-01")).toMatchObject({ today: 0, started: 1, mastered: 1, days: 0, since: "2026-12-28" })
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

test("the remaining days follow the pace since the first day", () => {
  const ids = letterWords.map(({ text }) => text)
  const practice = (scores: Scores, day: string, words: number) => ids.slice(0, words).reduce((all, id) => repeat(all, id, day).scores, scores)
  // One word on the first evening says nothing about the pace.
  expect(summary(practice({}, "2026-12-29", 1), ids, "2026-12-29")).toMatchObject({ steady: false, days: 7, since: "2026-12-29" })
  const first = practice({}, "2026-12-29", 40)
  const rest = ids.length * goal - 40
  expect(summary(first, ids, "2026-12-29")).toMatchObject({ steady: true, perDay: 40, days: Math.ceil(rest / 40) })
  // The next morning changes nothing. A longer break does, and more practice brings the end closer.
  expect(summary(first, ids, "2026-12-30").days).toBe(Math.ceil(rest / 40))
  expect(summary(first, ids, "2027-01-02")).toMatchObject({ since: "2026-12-29", perDay: 10, days: Math.ceil(rest / 10) })
  const second = practice(practice(first, "2026-12-30", 99), "2026-12-30", 99)
  expect(summary(second, ids, "2026-12-30")).toMatchObject({ perDay: 119, days: Math.ceil((rest - 198) / 119) })
  // Nobody is faster than three repetitions of a word per day.
  const all = [1, 2, 3].reduce((scores) => practice(scores, "2026-12-29", 99), {} as Scores)
  expect(summary(all, ids, "2026-12-29").days).toBe(6)
})

test("scores from before the first day was noted get the latest day that fits", () => {
  const old: Scores = { кот: { total: 7, day: "2027-01-02", today: 1 } }
  expect(summary(old, ["кот"], "2027-01-05").since).toBe("2026-12-31")
  expect(repeat(old, "кот", "2027-01-05").scores.кот).toEqual({ total: 8, day: "2027-01-05", today: 1, first: "2026-12-31" })
})

test("midnight opens a new day in local time, and a clock set back does not", () => {
  expect(localDay(new Date(2027, 0, 2, 0, 1))).toBe("2027-01-02")
  expect(localDay(new Date(2027, 0, 1, 23, 59))).toBe("2027-01-01")
  const scores: Scores = { кот: { total: 3, day: "2026-12-30", today: 3 } }
  expect(repeat(scores, "кот", "2026-12-29").counted).toBeFalse()
  expect(repeat(scores, "кот", "2026-12-31").scores.кот).toEqual({ total: 4, day: "2026-12-31", today: 1, first: "2026-12-30" })
})

test("damaged storage starts at zero and keeps the valid words", () => {
  for (const stored of [null, "", "nonsense", "null", "[]"]) expect(readScores(stored)).toEqual({})
  const кот = { total: 4, day: "2026-12-30", today: 1 }
  expect(readScores(JSON.stringify({ кот, кит: { total: 99, day: "2026-12-30", today: 1 }, мёд: null, сок: 3 }))).toEqual({ кот })
})

test("every special rule is explained in English and German with examples to hear", () => {
  expect(rules.length).toBeGreaterThanOrEqual(15)
  for (const { title, text, examples } of rules) {
    for (const lang of langs) {
      expect(told(title, lang).length).toBeGreaterThan(3)
      expect(told(text, lang).length).toBeGreaterThan(30)
    }
    expect(told(title, "en")).not.toBe(told(title, "de"))
    expect(examples.length).toBeGreaterThanOrEqual(2)
    for (const example of examples) {
      expect(example.text).toMatch(/^[а-яё]+$/)
      for (const lang of langs) expect(meaning(example, lang)).toBeTruthy()
    }
  }
})

test("the count of right cards starts again each day", () => {
  const stored = JSON.stringify({ day: "2026-12-30", count: 4 })
  expect(tallyOf(stored, "2026-12-30")).toBe(4)
  expect(tallyOf(stored, "2026-12-31")).toBe(0)
  expect([null, "broken", "null", '{"day":"2026-12-30","count":-2}'].map((v) => tallyOf(v, "2026-12-30"))).toEqual([0, 0, 0, 0])
})
