import { expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { loadTexts, meaning, told } from "../src/i18n"
import { letterWords } from "../src/learning/alphabet"
import { picture } from "../src/learning/content"
import { rowsIn, sheets, type SheetId } from "../src/learning/sheets"

await loadTexts("de")
const langs = ["en", "de"] as const
const sheet = (id: SheetId) => sheets.find((entry) => entry.id === id)!
const found = (id: SheetId, text: string, spoken = false) => rowsIn(sheet(id), text, spoken).map((word) => word.sign)
const all = sheets.flatMap((entry) => entry.words)

test("the tables hold the numbers, times and prices for a start, with accents, both translations and a rule for each group", () => {
  expect(sheet("numbers").words.map((word) => Number(word.sign))).toEqual([...Array(21).keys(), 25, 30, 40, 50, 60, 70, 80, 90, 100, 1000])
  for (const { groups } of sheets)
    for (const group of groups) {
      for (const lang of langs) expect(told(group.rule, lang)).toBeTruthy()
      expect(group.words.length).toBeGreaterThan(0)
    }
  for (const word of all) {
    for (const lang of langs) expect(meaning(word, lang)).toBeTruthy()
    // Every word with more than one vowel shows its stress, unless ё does.
    for (const part of word.stressed.split(" "))
      expect([part, /\u0301|ё/.test(part)]).toEqual([part, (part.match(/[аеёиоуыэюя]/gi) ?? []).length > 1])
  }
})

test("points and pictures of a row belong to it alone", () => {
  // Points are stored by the Russian text, together with those of the alphabet.
  const texts = [...letterWords, ...all].map((word) => word.text)
  expect(new Set(texts).size).toBe(texts.length)
  const seen = new Set<string>()
  for (const word of all) {
    const svg = readFileSync("public" + picture(word), "utf8")
    expect(svg).toMatch(/^<svg [^>]+viewBox=/)
    expect(svg).toMatch(/CC BY 4\.0|Drawn for SlovaLibre/)
    expect(svg).not.toMatch(/<(?:text|script|foreignObject|image)\b|\shref=|\son\w+=|NaN|undefined/i)
    expect(seen.has(svg)).toBeFalse()
    seen.add(svg)
  }
})

test("every row is found by its own text, typed and spoken", () => {
  for (const entry of sheets)
    for (const word of entry.words)
      for (const spoken of [false, true]) expect(rowsIn(entry, word.text.toUpperCase(), spoken)).toEqual([word])
})

test("a recognizer may write digits, a learner writes words", () => {
  expect(found("numbers", "Один, два, три.", true)).toEqual(["1", "2", "3"])
  expect(found("numbers", "25", true)).toEqual(["25"])
  expect(found("numbers", "0", true)).toEqual(["0"])
  expect(found("clock", "7:30", true)).toEqual(["7:30"])
  expect(found("clock", "В 7 часов.", true)).toEqual(["7:00"])
  expect(found("prices", "1000 рублей", true)).toEqual(["1000 ₽"])
  expect(found("prices", "С вас 350 рублей.", true)).toEqual(["350 ₽"])
  expect(found("numbers", "25")).toEqual([])
  expect(found("clock", "7:30")).toEqual([])
})

test("the longest row counts, and a wrong number or ending does not", () => {
  expect(found("numbers", "двадцать пять", true)).toEqual(["25"])
  expect(found("numbers", "двадцать шесть", true)).toEqual([])
  expect(found("clock", "десять пять", true)).toEqual([])
  expect(found("clock", "два часов", true)).toEqual([])
  expect(found("prices", "пять рубля", true)).toEqual([])
  expect(found("prices", "двацать")).toEqual([])
})
