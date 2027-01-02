import { expect, test } from "bun:test"
import { blinking, sway } from "../src/avatar/motion"
import { delivery, tones } from "../src/local/delivery"

/** The same random numbers in every run. */
function dice(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32
  }
}
const frame = 1 / 60
const film = (move: (t: number) => number, seconds: number) => Array.from({ length: seconds / frame }, (_, i) => move(i * frame))

test("the head swings to both sides, each time a different way, and never jumps", () => {
  const seen = film(sway(6, dice(1)), 300)
  const turns = seen.filter((v, i) => i > 0 && i < seen.length - 1 && (v - seen[i - 1]) * (seen[i + 1] - v) < 0)
  // A swing lasts three seconds on average.
  expect(turns.length).toBeGreaterThan(80)
  expect(turns.length).toBeLessThan(120)
  expect(new Set(turns.map((v) => v.toFixed(4))).size).toBeGreaterThan(turns.length * 0.95)
  turns.forEach((v, i) => {
    expect(Math.abs(v)).toBeGreaterThan(0.59)
    expect(Math.abs(v)).toBeLessThanOrEqual(1.4)
    if (i) expect(Math.sign(v)).toBe(-Math.sign(turns[i - 1]))
  })
  // The widest swing in the shortest time moves by 0.035 per frame.
  for (let i = 1; i < seen.length; i++) expect(Math.abs(seen[i] - seen[i - 1])).toBeLessThan(0.036)
  expect(film(sway(6, dice(2)), 10)).not.toEqual(seen.slice(0, 600))
})

test("the eyes blink about 19 times a minute, at uneven intervals and sometimes twice", () => {
  const lids = film(blinking(2, dice(3)), 1200)
  expect(Math.min(...lids)).toBe(0)
  expect(Math.max(...lids)).toBeGreaterThan(0.99)
  const starts = lids.flatMap((v, i) => (v > 0 && !lids[i - 1] ? [i * frame] : []))
  expect(starts[0]).toBeCloseTo(2, 1)
  expect(starts.length / 20).toBeGreaterThan(15)
  expect(starts.length / 20).toBeLessThan(23)
  const gaps = starts.slice(1).map((at, i) => at - starts[i])
  expect(gaps.filter((gap) => gap < 0.6).length / gaps.length).toBeGreaterThan(0.08)
  expect(Math.max(...gaps)).toBeGreaterThan(5)
  expect(Math.max(...gaps)).toBeLessThan(7.2)
  // The lids are closed for a quarter of a second at most.
  let closed = 0
  for (const v of lids) expect((closed = v ? closed + 1 : 0)).toBeLessThanOrEqual(Math.ceil(0.25 / frame))
})

test("every line gets its own pace, pitch, melody and seed within narrow limits", () => {
  const random = dice(4)
  const lines = Array.from({ length: 500 }, () => delivery(random))
  expect(new Set(lines.map((line) => JSON.stringify(line))).size).toBe(500)
  for (const [key, low, high] of [["speed", 0.95, 1.05], ["pitch", -0.4, 0.4], ["range", 0.85, 1.25], ["seed", 0, 1]] as const) {
    const values = lines.map((line) => line[key])
    const width = high - low
    expect(Math.min(...values)).toBeWithin(low, low + width / 20)
    expect(Math.max(...values)).toBeWithin(high - width / 20, high + 1e-9)
  }
})

test("no mood leaves the limits of the speech library", () => {
  const extremes = [delivery(() => 0), delivery(() => 1)]
  for (const [mood, tone] of Object.entries(tones))
    for (const line of extremes)
      // The man starts three semitones lower.
      for (const start of [0, -3]) {
        const [pitch, range] = [start + line.pitch + tone.pitch, line.range * tone.range]
        expect([mood, Math.abs(pitch) <= 6, range >= 0.5 && range <= 1.5]).toEqual([mood, true, true])
      }
})
