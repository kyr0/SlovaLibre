import { test, expect } from "bun:test"
import { phrases, lessons, moods } from "../src/learning/content"

test("complete curriculum, unique stable IDs and voiced poses", () => {
  expect(new Set(phrases.map((p) => p.id)).size).toBe(phrases.length)
  expect(new Set(lessons.flatMap((l) => l.lines.map((line) => line.mood)))).toEqual(new Set(moods))
  for (const item of phrases) {
    expect(item.ru).toMatch(/\p{Script=Cyrillic}/u)
    for (const lang of ["ru", "en", "de"] as const) {
      expect(item[lang].trim()).not.toBe("")
    }
  }
})
