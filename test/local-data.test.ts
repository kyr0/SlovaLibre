import { expect, test } from "bun:test"
import { createMemoryBackend, openDatabase } from "defuss-db"
import { newCard, review } from "../src/learning/schedule"
import { openReviews } from "../src/local-data"
import { reviewsIn } from "../src/reviews"
import { lessons, words } from "../src/learning/content"

const word = words[0]!.id
const line = lessons[0]!.lines[0]!.id
/** Every call is another tab with the same storage. */
function browser() {
  const backend = createMemoryBackend()
  return async () => {
    const store = openReviews(await openDatabase(backend, { name: "test" }))
    return { ...reviewsIn(store), close: store.close }
  }
}

test("of two tabs only one grade counts, and it survives reopening", async () => {
  const open = browser()
  const [a, b] = [await open(), await open()]
  try {
    await expect(a.save("bogus")).rejects.toThrow("Unknown phrase")
    await expect(a.grade("bogus", "good", 0)).rejects.toThrow("Unknown phrase")
    await a.save(line)
    for (let reps = 0; reps < 3; reps++) {
      const results = await Promise.allSettled([a.grade(word, "hard", reps), b.grade(word, "easy", reps)])
      expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1)
      expect((await b.list()).find((r) => r.id === word)?.reps).toBe(reps + 1)
    }
    // Saving again must not reset the interval.
    await a.grade(line, "good", 0)
    const graded = (await a.list()).find((r) => r.id === line)
    await b.save(line)
    expect((await b.list()).find((r) => r.id === line)).toEqual(graded)
  } finally {
    await a.close()
    await b.close()
  }
  const again = await open()
  expect((await again.list()).map((r) => [r.id, r.reps]).sort()).toEqual([[line, 1], [word, 3]].sort())
  await again.close()
})

test("reviews from a file replace only cards that were practiced less", async () => {
  const store = await browser()()
  const twice = review(review(undefined, word, "good", 1), word, "good", 2)
  const once = review(undefined, line, "good", 3)
  try {
    await store.grade(word, "again", 0)
    await store.grade(line, "easy", 0)
    const mine = (await store.list()).find((r) => r.id === line)!
    expect(await store.restore({ ru: [twice, once, newCard("removed-card", 1)] })).toBe(1)
    // The same name in another course is another card.
    expect(await store.restore({ de: [once] })).toBe(1)
    expect((await store.byCourse()).de).toEqual([once])
    const stored = await store.list()
    expect(stored).toHaveLength(2)
    expect(stored).toContainEqual(twice)
    expect(stored).toContainEqual(mine)
  } finally {
    await store.close()
  }
})
