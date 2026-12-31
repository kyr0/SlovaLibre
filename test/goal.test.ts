import { expect, test } from "bun:test"
import { climb } from "../src/goal"

test("the goal counts up without a step back and ends at the new score", () => {
  const values = Array.from({ length: 101 }, (_, i) => climb(3, 12, i * 10))
  expect(values[0]).toBe(3)
  expect(values.at(-1)).toBe(12)
  expect(values).toEqual(values.toSorted((a, b) => a - b))
  expect(new Set(values).size).toBe(10)
})
