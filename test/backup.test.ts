import { expect, test } from "bun:test"
import { mergeScores, readBackup, writeBackup } from "../src/learning/backup"
import { newCard, review } from "../src/learning/schedule"

const card = review(newCard("cafe-w0", 5), "cafe-w0", "hard", 10)
const score = (total: number) => ({ total, day: "2026-12-31", today: 1 })

test("a progress file brings back the same cards, points and dialogues", () => {
  const alphabet = { кот: score(4) }
  const dialogues = new Set(["cafe"])
  expect(readBackup(writeBackup([card], alphabet, dialogues))).toEqual({ reviews: [card], alphabet, dialogues })
})

test("other files are refused and damaged cards are left out", () => {
  for (const text of ["{}", "null", "[1]", '{"app":"SlovaLibre","version":2,"reviews":[]}']) expect(() => readBackup(text)).toThrow(TypeError)
  expect(() => readBackup("PK\u0003")).toThrow(SyntaxError)
  const damaged = [null, 7, { ...card, due: "soon" }, { ...card, reps: -1 }, { ...card, ease: 99 }, { ...card, id: 5 }]
  const text = JSON.stringify({ app: "SlovaLibre", version: 1, reviews: [...damaged, { ...card, extra: "<b>" }], alphabet: { кот: { total: 900 } }, dialogues: [7, "cafe", "cafe"] })
  expect(readBackup(text)).toEqual({ reviews: [card], alphabet: {}, dialogues: new Set(["cafe"]) })
  // A file from before the dialogues counted.
  expect(readBackup('{"app":"SlovaLibre","version":1,"reviews":[]}').dialogues.size).toBe(0)
})

test("each word of the alphabet keeps its higher score", () => {
  expect(mergeScores({ кот: score(4), мёд: score(1) }, { кот: score(2), мёд: score(3), дом: score(1) })).toEqual({ кот: score(4), мёд: score(3), дом: score(1) })
})
