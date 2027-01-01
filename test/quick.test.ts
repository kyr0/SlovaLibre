import { expect, test } from "bun:test"
import { loadTexts } from "../src/i18n"
import { knownText, quickNote } from "../src/learning/quick"

await loadTexts("de")

test("a quick translation knows the checked sentences and cards of the app, however they are written", () => {
  expect(knownText("Mir ist kalt.", "de")).toBe("Мне холодно.")
  expect(knownText("  mir ist KALT", "de")).toBe("Мне холодно.")
  expect(knownText("I am cold!", "en")).toBe("Мне холодно.")
  // The other language and unknown sentences go to the translator.
  expect(knownText("I am cold!", "de")).toBeUndefined()
  expect(knownText("Mir ist furchtbar kalt.", "de")).toBeUndefined()
  expect(knownText("?!", "de")).toBeUndefined()
})

test("each quick translation keeps its own number, language and place", () => {
  const [first, second] = [quickNote("Mir ist kalt.", "de", "0/0"), quickNote("I am cold.", "en", undefined)]
  expect(first.id).not.toBe(second.id)
  expect(first).toMatchObject({ text: "", own: "Mir ist kalt.", lang: "de", after: "0/0" })
  expect(second).toMatchObject({ text: "", own: "I am cold.", lang: "en", after: undefined })
})
