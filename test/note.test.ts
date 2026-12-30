import { expect, test } from "bun:test"
import { createFramer } from "../src/voice/mic-frames"
import { clock, seconds, waveform, wordFrames } from "../src/voice/note"

function record(signal: Float32Array, rate = 48000) {
  const out: Int16Array[] = []
  createFramer(rate, (frame) => out.push(frame.pcm))(signal)
  return out
}
const tone = (length: number, amp: (i: number) => number) =>
  Float32Array.from({ length }, (_, i) => amp(i) * Math.sin(i / 20))

test("a voice message shows its length and where the learner spoke", () => {
  const rate = 48000
  // One second of silence, then one second of speech-like sound.
  const audio = record(tone(2 * rate, (i) => (i < rate ? 0 : 0.4)))
  expect(seconds(audio)).toBeCloseTo(2, 1)
  expect(clock(seconds(audio))).toBe("0:01")
  expect(clock(75.4)).toBe("1:15")
  const bars = waveform(audio, 10)
  expect(bars).toHaveLength(10)
  expect(bars.slice(0, 4)).toEqual([0, 0, 0, 0])
  for (const bar of bars.slice(6)) expect(bar).toBeGreaterThan(0.8)
  // Fewer frames than bars still fill the whole width.
  for (const bar of waveform(audio.slice(-3), 10)) expect(bar).toBeGreaterThan(0.8)
})

test("a single word keeps half a second before it and loses the other silence", () => {
  const voiced = Array.from({ length: 60 }, (_, i) => i === 20 || i === 25)
  const kept = wordFrames(
    voiced.map((_, i) => i),
    voiced,
  )
  expect([kept[0], kept.at(-1)]).toEqual([4, 31])
  expect(wordFrames([1, 2], [true, false])).toEqual([1, 2])
  expect(wordFrames([1, 2], [false, false])).toEqual([])
})
