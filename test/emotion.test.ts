import { test, expect } from "bun:test"
import { LipSync } from "../src/avatar/speech"

test("the corners of the mouth stay up while the avatar speaks", () => {
  const lips = new LipSync()
  expect(lips.corners(0.46, 0.3)).toBe(0.46)
  for (const shape of ["viseme_aa", "viseme_E", "viseme_O", "viseme_SS"] as const) {
    lips.setSource(null)
    lips.weights[shape] = 0.5
    expect(lips.corners(0, 0.3)).toBeGreaterThan(0.19)
    // A broad smile stays visible but relaxes, and a sad line gets hardly any smile.
    expect(lips.corners(0.7, 0.3)).toBeGreaterThan(0.4)
    expect(lips.corners(0.7, 0.3)).toBeLessThan(0.5)
    expect(lips.corners(0, 0.1)).toBeLessThan(0.11)
  }
})
