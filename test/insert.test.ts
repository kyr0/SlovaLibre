import { expect, test } from "bun:test"
import { insert } from "../src/insert"

/** `|` marks the cursor, or both ends of a selection. */
function say(draft: string, words: string, limit?: number) {
  const [head, middle, rest] = draft.split("|")
  const text = head + middle + (rest ?? "")
  const end = rest === undefined ? head.length : head.length + middle.length
  const result = insert({ text, start: head.length, end }, words, limit)
  return result.text.slice(0, result.cursor) + "|" + result.text.slice(result.cursor)
}

test("spoken words appear at the cursor with one space on each side", () => {
  expect(say("|", "Привет!")).toBe("Привет!|")
  expect(say("Можно меню|", "и чай")).toBe("Можно меню и чай|")
  expect(say("Можно меню |", "и чай")).toBe("Можно меню и чай|")
  expect(say("Можно |пожалуйста", "меню")).toBe("Можно меню| пожалуйста")
  expect(say("Можно меню|, пожалуйста", "и чай")).toBe("Можно меню и чай|, пожалуйста")
  expect(say("|меню", "Можно")).toBe("Можно| меню")
})

test("spoken words replace a selection", () => {
  expect(say("Можно |чай|, пожалуйста", "меню")).toBe("Можно меню|, пожалуйста")
  expect(say("|Можно чай|", "Привет!")).toBe("Привет!|")
})

test("the typed text survives when the field is full", () => {
  expect(say("Можно |меню", "ещё раз", 14)).toBe("Можно ещё| меню")
  expect(say("Можно| меню", "ещё", 11)).toBe("Можно| меню")
})
