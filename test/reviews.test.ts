import { expect, test } from "bun:test"
import { words } from "../src/learning/content"
import { isKnown, newCard, review, type Rating } from "../src/learning/schedule"

const word = words[0]!.id

test("intervals grow with recall and lapse returns to learning without reusing the revision", () => {
  const now = 123456
  let card = review(undefined, word, "good", now)
  expect(card.due).toBe(now + 86400000)
  for (let i = 0; i < 5; i++) {
    const choices = (["again", "hard", "good", "easy"] as const).map((r) => review(card, word, r, card.due))
    const intervals = choices.map((c) => c.interval)
    expect(intervals.every((t, i) => !i || t > intervals[i - 1]!)).toBe(true)
    expect(choices[2]!.interval).toBeGreaterThan(card.interval)
    card = choices[2]!
  }
  const lapse = review(card, word, "again", card.due)
  expect([undefined, newCard(word, now), card, lapse].map(isKnown)).toEqual([false, false, true, false])
  expect(lapse.interval).toBe(60_000)
  expect(lapse.lapses).toBe(1)
  expect(lapse.ease).toBeLessThan(card.ease)
  expect(lapse.reps).toBe(card.reps + 1)
  expect(review(lapse, word, "good", lapse.due).interval).toBe(86400000)
  expect(() => review(card, word, "invalid" as Rating, now)).toThrow("Invalid rating")
})
