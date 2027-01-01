import { test, expect } from "bun:test"
import { loadTexts, meaning } from "../src/i18n"
import { phrases, lessons, moods } from "../src/learning/content"

await loadTexts("de")
test("complete curriculum, unique stable IDs and voiced poses", () => {
  expect(new Set(phrases.map((p) => p.id)).size).toBe(phrases.length)
  expect(new Set(lessons.flatMap((l) => l.lines.map((line) => line.mood)))).toEqual(new Set(moods))
  for (const item of phrases) {
    expect(item.text).toMatch(/\p{Script=Cyrillic}/u)
    for (const lang of ["en", "de"] as const) expect([item.id, meaning(item, lang).trim()]).not.toEqual([item.id, ""])
  }
})
