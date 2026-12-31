import { expect, test } from "bun:test"
import { knownRussian, quickNote } from "../src/learning/quick"

test("a quick translation knows the checked sentences and cards of the app, however they are written", () => {
  expect(knownRussian("Mir ist kalt.", "de")).toBe("Мне холодно.")
  expect(knownRussian("  mir ist KALT", "de")).toBe("Мне холодно.")
  expect(knownRussian("I am cold!", "en")).toBe("Мне холодно.")
  // The other language and unknown sentences go to the translator.
  expect(knownRussian("I am cold!", "de")).toBeUndefined()
  expect(knownRussian("Mir ist furchtbar kalt.", "de")).toBeUndefined()
  expect(knownRussian("?!", "de")).toBeUndefined()
})

test("each quick translation keeps its own number, language and place", () => {
  const [first, second] = [quickNote("Mir ist kalt.", "de", "0/0"), quickNote("I am cold.", "en", undefined)]
  expect(first.id).not.toBe(second.id)
  expect(first).toMatchObject({ ru: "", de: "Mir ist kalt.", lang: "de", after: "0/0" })
  expect(second).toMatchObject({ ru: "", en: "I am cold.", lang: "en", after: undefined })
})
