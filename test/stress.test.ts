import { expect, test } from "bun:test"
import { lessons, phrases } from "../src/learning/content"
import { accented, withStress } from "../src/learning/stress"

test("a text with a word of two readings gets one accent, other texts stay as they are", () => {
  const spoken = new Set([...phrases, ...lessons].map((line) => line.ru))
  for (const text of accented) {
    // The accent follows a vowel, and the text is one that the app reads aloud.
    expect(text).toMatch(/^[^\u0301]*[аеиоуыэюя]\u0301[^\u0301]*$/i)
    const plain = text.replace("\u0301", "")
    expect([plain, spoken.has(plain)]).toEqual([plain, true])
    expect(withStress(plain)).toBe(text)
  }
  expect(withStress("окна")).toBe("окна́")
  expect(withStress("Открой окна!")).toBe("Открой окна!")
})
