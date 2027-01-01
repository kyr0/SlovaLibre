import { expect, test } from "bun:test"
import { alternatives, initialMode, exercise, cursorAfterGrade, isRight, typedMatches } from "../src/learning/practice"
import { loadTexts } from "../src/i18n"
import { phrases, words } from "../src/learning/content"
import { speechMatches } from "../src/learning/token"

await loadTexts("de")
test("mixed practice covers three tasks per cycle, fixed modes leave the cursor alone", () => {
  expect(initialMode(null)).toBe("mixed")
  expect(initialMode("unknown")).toBe("mixed")
  let cursor = 0
  const sequence = []
  for (let i = 0; i < 6; i++) {
    sequence.push(exercise("mixed", cursor))
    for (const fixed of ["read", "type", "speak", "choice"] as const) {
      expect(exercise(fixed, cursor)).toBe(fixed)
      expect(cursorAfterGrade(fixed, cursor)).toBe(cursor)
    }
    cursor = cursorAfterGrade("mixed", cursor)
  }
  expect(sequence).toEqual(["choice", "type", "speak", "choice", "type", "speak"])
})
test("Russian spelling checks tolerate stress and punctuation, never a partial answer", () => {
  expect(typedMatches("  ЕЩЁ! ", "ещё")).toBeTrue()
  expect(typedMatches("ЕЩЕ", "ещё")).toBeTrue()
  expect(typedMatches("Утро́.", "утро")).toBeTrue()
  expect(typedMatches("доброе УТРО", "утро", "Доброе утро!")).toBeTrue()
  for (const answer of ["", "  ", "...", "утра", "утро 5", "УТ РО", "morning", "быстрое утро", "утро! foo"])
    expect(typedMatches(answer, "утро", "Доброе утро!")).toBeFalse()
})
test("four distinct Russian choices, even for one saved word or an isolated line", () => {
  const target = { ...words[0], text: "ещё", own: { en: "more", de: "mehr" } }
  const confusing = [
    { ...words[1], text: "ЕЩЕ!", own: { en: "other", de: "andere" } },
    { ...words[2], text: "дальше", own: { en: "further or more", de: "weiter" } },
    { ...words[3], text: "больше", own: { en: "greater", de: "mehr" } },
  ]
  const original = [target, ...confusing]
  const answers = alternatives(target, original, words, () => 0.5)
  expect(answers).toHaveLength(4)
  expect(answers.filter((x) => x === target)).toHaveLength(1)
  for (const distractor of confusing) expect(answers).not.toContain(distractor)
  expect(original).toEqual([target, ...confusing])
  let seed = 5
  const positions = new Set<number>()
  for (const p of phrases) {
    const options = alternatives(p, [p], phrases, () => (seed = (seed * 16807) % 2147483647) / 2147483647)
    expect(options).toHaveLength(4)
    expect(new Set(options.map((a) => a.id)).size).toBe(4)
    expect(options.filter((a) => speechMatches(a.text, p.text))).toEqual([p])
    positions.add(options.indexOf(p))
  }
  expect(positions.size).toBe(4)
})

test("a choice must be the exact card, but typed and spoken answers may be the whole example", () => {
  const sentence = "Доброе утро!"
  expect(isRight("choice", "доброе", "доброе", sentence)).toBeTrue()
  expect(isRight("choice", "Доброе утро!", "доброе", sentence)).toBeFalse()
  for (const method of ["type", "speak"] as const) {
    expect(isRight(method, "ДОБРОЕ", "доброе", sentence)).toBeTrue()
    expect(isRight(method, "доброе утро", "доброе", sentence)).toBeTrue()
    expect(isRight(method, "добрый", "доброе", sentence)).toBeFalse()
    expect(isRight(method, "", "доброе", sentence)).toBeFalse()
  }
  // Whoever writes has to know the word. The recognizer turns a spoken one into digits.
  expect(isRight("type", "20", "двадцать")).toBeFalse()
  expect(isRight("speak", "20", "двадцать")).toBeTrue()
})
