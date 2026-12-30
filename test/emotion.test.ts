import { test, expect } from "bun:test"
import { emotions } from "../vendor/defuss-backplane/src/russian/emotion"
import { LipSync } from "../src/avatar/speech"
test("streamed control tags stay off the transcript, even when split inside words", () => {
  let text = "",
    moods: string[] = []
  const parse = emotions(
    (m) => moods.push(m),
    (part) => {
      text += part
    },
  )
  for (const delta of ["[hap", "py]Прив", "ет! [cur", "ious]Как ты?"]) parse.push(delta)
  parse.finish()
  expect(moods).toEqual(["happy", "curious"])
  expect(text).toBe("Привет! Как ты?")
})
test("untagged text and unknown expressions never activate arbitrary controls", () => {
  let text = "",
    mood = ""
  const p = emotions(
    (m) => {
      mood = m
    },
    (v) => {
      text += v
    },
  )
  p.push("Unmarked [weird]text.")
  p.finish()
  expect(mood).toBe("neutral")
  expect(text).toBe("Unmarked text.")
})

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
