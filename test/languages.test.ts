import { expect, test } from "bun:test"
import { course, from } from "../src/courses/chosen"
import { linesIn } from "../src/dialogues/script"
import { exercises } from "../src/exercises"
import { loadTexts, marked, t } from "../src/i18n"
import { languages as known, natives, type Language } from "../src/languages"
import { letters, letterWords } from "../src/learning/alphabet"
import { lessons, phrases, words } from "../src/learning/content"
import { rules } from "../src/learning/rules"
import { sheets } from "../src/learning/sheets"
import { target } from "../src/learning/token"
import { ownerOf, stored } from "../src/stored"

const languages = Object.keys(known) as Language[]
for (const lang of natives) await loadTexts(lang)
const files = await Promise.all(from.map(async (lang) => ({ lang, texts: (await course.told[lang]!()).default })))

test("every line, title and role change exists in all languages", async () => {
  const script = await linesIn(course.language)
  for (const lang of languages) {
    const lines = await linesIn(lang)
    expect([lang, [...script.texts.keys()].filter((id) => !lines.texts.get(id))]).toEqual([lang, []])
    expect([lang, [...lines.texts.keys()].filter((id) => !script.texts.has(id))]).toEqual([lang, []])
    expect([lang, [...script.titles.keys()].filter((id) => !lines.titles.get(id))]).toEqual([lang, []])
    expect([lang, Object.keys(script.topics).filter((id) => !lines.topics[id])]).toEqual([lang, []])
  }
})

test("every card of the course has a meaning in all languages", () => {
  const cards = [...words, ...letterWords, ...sheets.flatMap((sheet) => sheet.words), ...rules.flatMap((rule) => rule.examples)]
  for (const { lang, texts } of files) expect([lang, cards.map((p) => p.key ?? p.text).filter((key) => !texts[key] && !texts[key.replace(/#[a-z]+$/, "")])]).toEqual([lang, []])
})

test("every explanation of the course is translated", async () => {
  const source = (await Promise.all([...new Bun.Glob(`src/courses/${course.language}/sheets/*.ts`).scanSync()].map((file) => Bun.file(file).text()))).join("\n")
  // A plus marks the right answer.
  const onSheets = Array.from(source.matchAll(/say\(("(?:[^"\\]|\\.)*")/g), ([, text]) => (JSON.parse(text) as string).replace(/^\+/, ""))
  const { letters: first, levels } = course.bank
  const asked = [first, ...Object.values(levels)].flatMap((kinds) => Object.values(kinds)).flatMap((rows) => rows.trim().split(/[|\n]/)).filter((field) => !target.knows(field) && /\p{L}/u.test(field))
  const tables = [...letters.map((letter) => letter.hint), ...sheets.flatMap(({ groups }) => groups.map(({ rule }) => rule)), ...rules.flatMap(({ title, text }) => [title, text])]
  const keys = [...onSheets, ...asked, ...tables]
  expect(keys.length).toBeGreaterThan(1000)
  for (const { lang, texts } of files.filter(({ lang }) => lang !== "en")) {
    const { default: shared } = (await import(`../src/i18n/${lang}`)) as { default: Record<string, string> }
    expect([lang, keys.filter((key) => key && !texts[key] && !texts[key.replace(/#[a-z]+$/, "")] && !shared[key])]).toEqual([lang, []])
  }
})

test("numbers, notes and stars", () => {
  expect([1, 2].map((days) => t("about {days} more {days:day|days}", { days }, "de"))).toEqual(["noch etwa 1 Tag", "noch etwa 2 Tage"])
  expect([1, 2].map((days) => t("about {days} more {days:day|days}", { days }, "en"))).toEqual(["about 1 more day", "about 2 more days"])
  expect(t("Friend#woman", undefined, "en")).toBe("Friend")
  expect(marked("Find every *{letter}* and mark it with a cross. There are {count}.", "de", { letter: "Ж", count: 6 })).toBe("Finde jedes *Ж* und kreuze es an. Es sind 6.")
})

test("the progress of a learner keeps its names, and every course has its own", async () => {
  const ids = (await Bun.file("test/fixtures/ru-ids.txt").text()).trim().split("\n")
  const now = new Set([
    ...lessons.map(({ id }) => "dialogue " + id),
    ...phrases.map(({ id }) => "card " + id),
    ...[...letterWords, ...sheets.flatMap((sheet) => sheet.words)].map(({ text }) => "repeat " + text),
    ...exercises.map(({ id }) => "sheet " + id),
  ])
  expect(ids.length).toBeGreaterThan(3000)
  expect(ids.filter((id) => !now.has(id))).toEqual([])
  // Russian was the only course for a while, so its names stay as they were.
  expect([stored("cafe-w0", "ru"), stored("cafe-w0", "de")]).toEqual(["cafe-w0", "de:cafe-w0"])
  for (const language of languages) expect(ownerOf(stored("cafe-w0", language))).toEqual({ language, name: "cafe-w0" })
})
