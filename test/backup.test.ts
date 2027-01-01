import { expect, test } from "bun:test"
import { mergeScores, readBackup, writeBackup } from "../src/learning/backup"
import { newCard, review } from "../src/learning/schedule"

const card = review(newCard("cafe-w0", 5), "cafe-w0", "hard", 10)
const score = (total: number) => ({ total, day: "2026-12-31", today: 1 })

test("a progress file brings back the same cards, points, dialogues, worksheets and tests", () => {
  const progress = {
    reviews: [card],
    alphabet: { кот: score(4) },
    dialogues: new Set(["cafe"]),
    exercises: { "abc-01": { right: 9, total: 12 } },
    answers: { "abc-01": { v: 1, data: { name: "checked", config: { answers: { "gap-1": "м" } } } } },
    tests: { A0: { right: 18, total: 20, day: "2026-12-31" } },
  }
  for (const courses of [{ ru: progress }, { ru: progress, de: { ...progress, alphabet: {} } }]) expect(readBackup(writeBackup(courses))).toEqual(courses)
})

test("other files are refused and damaged cards are left out", () => {
  for (const text of ["{}", "null", "[1]", '{"app":"SlovaLibre","version":2,"reviews":[]}', '{"app":"SlovaLibre","version":2,"courses":{"ru":{}}}', '{"app":"SlovaLibre","version":3,"reviews":[]}']) expect(() => readBackup(text)).toThrow(TypeError)
  expect(() => readBackup("PK\u0003")).toThrow(SyntaxError)
  const damaged = [null, 7, { ...card, due: "soon" }, { ...card, reps: -1 }, { ...card, ease: 99 }, { ...card, id: 5 }]
  const text = JSON.stringify({ app: "SlovaLibre", version: 1, reviews: [...damaged, { ...card, extra: "<b>" }], alphabet: { кот: { total: 900 } }, dialogues: [7, "cafe", "cafe"], exercises: { "abc-01": { right: 9, total: 2 }, "abc-02": null }, answers: { "../x": {}, "abc-03": "text" }, tests: { A1: { right: 30, total: 20, day: "2026-12-31" }, C9: { right: 1, total: 2, day: "2026-12-31" } } })
  expect(readBackup(text)).toEqual({ ru: { reviews: [card], alphabet: {}, dialogues: new Set(["cafe"]), exercises: {}, answers: {}, tests: {} } })
  // A file from before the dialogues and worksheets counted.
  expect(readBackup('{"app":"SlovaLibre","version":1,"reviews":[]}')).toEqual({ ru: { reviews: [], alphabet: {}, dialogues: new Set(), exercises: {}, answers: {}, tests: {} } })
})

test("each word of the alphabet keeps its higher score", () => {
  expect(mergeScores({ кот: score(4), мёд: score(1) }, { кот: score(2), мёд: score(3), дом: score(1) })).toEqual({ кот: score(4), мёд: score(3), дом: score(1) })
  // The day of the first repetition stays the earliest one.
  expect(mergeScores({ кот: { ...score(4), first: "2026-12-30" } }, { кот: { ...score(2), first: "2026-12-20" } })).toEqual({ кот: { ...score(4), first: "2026-12-20" } })
})
