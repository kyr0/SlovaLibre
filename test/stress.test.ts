import { expect, test } from "bun:test"
import { exercises, onScreen } from "../src/exercises"
import { around } from "../src/exercises/aloud"
import { lessons, phrases } from "../src/learning/content"
import { personalize } from "../src/learning/gender"
import { praises } from "../src/learning/praise"
import { tokens } from "../src/learning/token"
import { accented, withStress } from "../src/courses/ru/stress"

test("a text with a word of two readings gets one accent, other texts stay as they are", () => {
  const recast = lessons.flatMap((lesson) => (["m", "f"] as const).flatMap((teacher) => (["m", "f"] as const).flatMap((learner) => personalize(lesson, teacher, learner).lines)))
  const onSheets = exercises.flatMap((sheet) => Array.from(onScreen(sheet, "en").matchAll(/data-say="([^"]*)"/g), ([, text]) => around(text)).flat())
  // A tap on a word reads it alone, also in the form for the other gender.
  const spoken = new Set([...lessons.map((lesson) => lesson.title), ...[...phrases, ...praises, ...recast].map((line) => line.text), ...recast.flatMap((line) => tokens(line.text)), ...onSheets.map(({ text }) => text)])
  for (const text of accented) {
    // The accent follows a vowel, and the text is one that the app reads aloud.
    expect(text).toMatch(/^(?:[^\u0301]*[аеиоуыэюя]\u0301)+[^\u0301]*$/i)
    const plain = text.replaceAll("\u0301", "")
    expect([plain, spoken.has(plain)]).toEqual([plain, true])
    expect(withStress(plain)).toBe(text)
  }
  expect(withStress("окна")).toBe("окна́")
  expect(withStress("Открой окна!")).toBe("Открой окна!")
})
