import { expect, test } from "bun:test"
import { existsSync } from "node:fs"
import { exercises, frontPage, numberOf, onPaper, onScreen, parts } from "../src/exercises"
import { loadTexts } from "../src/i18n"
import { isDone, mergeResults, parseResults } from "../src/exercises/results"
import { hunt, mix, sort } from "../src/exercises/sheet"
import { strokes } from "../src/courses/ru/sheets/strokes"
import { letters } from "../src/learning/alphabet"

await loadTexts("de")
/** What the learner has to answer, in the order of the page. The Practice component numbers its fields the same way. */
const solutions = (html: string) => Array.from(html.matchAll(/data-solution="([^"]*)"|data-key="([^"]*)"|<label class="ws-choice" (data-correct)?|--ws-picture-x:([\d.]+)|<path d="(M[^"]*)"\/><\/svg><\/div><\/li>/g), (match) => match.slice(1).find((part) => part !== undefined) ?? "wrong")
/** A choice needs its group: how many options are right. */
const choices = (html: string) => {
  const groups = new Map<string, number>()
  for (const [, correct, name] of html.matchAll(/<label class="ws-choice" (data-correct)?[^>]*><input type="radio" name="([^"]+)"/g)) groups.set(name, (groups.get(name) ?? 0) + (correct ? 1 : 0))
  return groups
}

test("there are at least 25 sheets for every level from A0 to B2", () => {
  expect(parts.map(({ level }) => level)).toEqual(["A0", "A1", "A2", "B1", "B2"])
  for (const { id, sheets } of parts) expect([id, sheets.length >= 25]).toEqual([id, true])
  const a1 = parts[1]
  expect(new Set(exercises.map(({ id }) => id)).size).toBe(exercises.length)
  expect(numberOf(a1.sheets[0])).toBe(1)
})

test("every sheet has something to answer, and the same answers in both languages", () => {
  for (const sheet of exercises) {
    const [en, de] = [onScreen(sheet, "en"), onScreen(sheet, "de")]
    // Stored answers belong to a place on the sheet, so a change of the language must not move them.
    expect([sheet.id, solutions(de)]).toEqual([sheet.id, solutions(en)])
    expect(solutions(en).length).toBeGreaterThan(5)
    for (const [name, right] of choices(en)) if (!name.startsWith(sheet.id + "-") || right !== 1) expect([name, right]).toEqual(["a self-check has no right answer", 0])
    expect(en + de).not.toContain("undefined")
  }
})

test("the words for the gaps contain every answer", () => {
  for (const sheet of exercises)
    for (const section of onScreen(sheet, "en").split("<section ").slice(1)) {
      const bank = /<ul class="ws-word-bank".*?<\/ul>/s.exec(section)?.[0]
      if (!bank) continue
      const words = Array.from(bank.matchAll(/<li[^>]*>([^<]*?) ?<button/g), ([, word]) => word).sort()
      const answers = Array.from(section.matchAll(/class="ws-gap"[^>]*data-solution="([^"]*)"/g), ([, word]) => word)
      for (const answer of answers) {
        expect([sheet.id, words.includes(answer) ? answer : words]).toEqual([sheet.id, answer])
        words.splice(words.indexOf(answer), 1)
      }
    }
})

test("the pictures of the sheets exist", () => {
  const html = exercises.map((sheet) => onScreen(sheet, "en")).join("") + frontPage(exercises, "en")
  const files = new Set(Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g), ([, file]) => file))
  expect(files.size).toBeGreaterThan(80)
  for (const file of files) expect([file, existsSync("public/" + file)]).toEqual([file, true])
})

test("paper has the three modes", () => {
  const [sheet] = exercises
  expect(onPaper(sheet, "de", "fill", "left")).toContain('data-persist-key="volna:sheet:abc-01"')
  for (const mode of ["blank", "key"] as const) expect(onPaper(sheet, "de", mode, "left")).not.toContain("ws-practice")
  expect(onPaper(sheet, "de", "key", "left")).toContain('data-answers="shown"')
  expect(onPaper(sheet, "de", "blank", "left")).not.toContain('data-answers="shown"')
  // The contents name the page behind the title page.
  expect(frontPage(parts[1].sheets, "en")).toContain("<b>2</b>")
  expect(frontPage(parts[1].sheets, "en")).not.toContain("33 letters")
  // The workbook with all levels has its contents on two pages of their own.
  const front = frontPage(exercises, "de")
  expect(front.split('class="workbook-page"').length - 1).toBe(3)
  const pages = Array.from(front.split('aria-label="Inhalt 1"')[1].matchAll(/<b>(\d+)<\/b>/g), ([, page]) => Number(page))
  expect(pages).toEqual(exercises.map((_, i) => i + 4))
})

test("the learner can trace every letter", () => {
  for (const { letter } of letters) {
    const { path, box } = strokes(`${letter} ${letter.toLowerCase()}`)
    expect(path).toMatch(/^M/)
    expect(path).not.toContain("NaN")
    expect(box.every(Number.isFinite)).toBe(true)
  }
})

test("a mixed list keeps its members and never its order", () => {
  const list = ["а", "б", "в", "г"]
  for (const seed of ["1", "2", "3", "abc-01-1"]) {
    expect(mix(list, seed)).not.toEqual(list)
    expect(mix(list, seed).sort()).toEqual(list)
    expect(mix(list, seed)).toEqual(mix(list, seed))
  }
  expect(mix(["а"], "1")).toEqual(["а"])
})

test("a table accepts the words of a column in any order, and a hunt has as many letters as it says", () => {
  const place = { id: "x", number: 1 }
  const table = sort([["он", ["дом", "кот", "чай"]], ["она", ["мама"]]])("en", place)
  expect(table).toContain('data-solution="кот" data-accept="чай"')
  const page = hunt("Ж", "ХК", 6)("en", place)
  expect(page.match(/>Ж<\/text>/g)?.length).toBe(6)
  expect(page.match(/class="ws-picture-mark"/g)?.length).toBe(6)
})

test("the better result of a sheet stays, and four of five points are enough", () => {
  const result = (right: number, total = 10) => ({ right, total })
  expect(mergeResults({ a: result(7), b: result(9) }, { a: result(8), b: result(2), c: result(1) })).toEqual({ a: result(8), b: result(9), c: result(1) })
  expect([undefined, result(7), result(8), result(10)].map(isDone)).toEqual([false, false, true, true])
  expect(parseResults({ a: result(3), b: { right: "3", total: 4 }, c: result(1, 0), d: null, e: { right: -1, total: 3 } })).toEqual({ a: result(3) })
  for (const value of [null, 7, "x", undefined]) expect(parseResults(value)).toEqual({})
})
