import { expect, test } from "bun:test"
import { exercises, onScreen } from "../src/exercises"
import { around, blank, mixed } from "../src/exercises/aloud"
import { loadTexts } from "../src/i18n"
import { target } from "../src/learning/token"

const { spelled } = target
await loadTexts("de")

const texts = (pieces: { text: string }[]) => pieces.map(({ text }) => text)

test("a letter is read by its name, a word stays a word", () => {
  expect(spelled("Ж ж")).toBe("жэ")
  expect(spelled("г, к, х")).toBe("гэ, ка, ха")
  expect(spelled("а")).toBe("а")
  expect(spelled("дом")).toBe("дом")
  expect(spelled("в кафе")).toBe("в кафе")
})

test("an empty gap is a pause and does not tell the answer, a filled one belongs to the sentence", () => {
  const line = `Я живу в ${blank} уже год.`
  expect(texts(around(line))).toEqual(["Я живу", "уже год."])
  expect(texts(around(line, ["Берлине"]))).toEqual(["Я живу в Берлине уже год."])
  expect(texts(around(line, [" "]))).toEqual(["Я живу", "уже год."])
  expect(around(blank)).toEqual([])
})

test("in an explanation each voice reads its own language", () => {
  expect(mixed("Nach *в* steht oft ein Ort.", "de")).toEqual([
    { text: "Nach", lang: "de" },
    { text: "вэ", lang: "ru" },
    { text: "steht oft ein Ort.", lang: "de" },
  ])
  expect(mixed("The dog sleeps.", "en")).toEqual([{ text: "The dog sleeps.", lang: "en" }])
})

test("every Russian text on a sheet has a speaker with something to read", () => {
  for (const sheet of exercises)
    for (const lang of ["en", "de"] as const) {
      const html = onScreen(sheet, lang)
      for (const [, bare, action, say, meaning] of html.matchAll(/<button ((?:data-bare )?)[^>]*data-action="(sheet-say|sheet-meaning)" data-say="([^"]*)" data-meaning="([^"]*)"/g)) {
        const pieces = action === "sheet-say" ? around(say) : mixed(meaning, lang)
        expect([sheet.id, say || meaning, pieces.length > 0]).toEqual([sheet.id, say || meaning, !bare])
      }
      for (const [item] of html.matchAll(/<ul class="ws-word-bank".*?<\/ul>/gs)) expect([sheet.id, item.split("<li").length]).toEqual([sheet.id, item.split("sheet-say").length])
    }
})
