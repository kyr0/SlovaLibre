import { around } from "../vary"

/**
 * VERIFIED: The voice models read the same text the same way every time, so each line gets its own pace, pitch and
 * melody. The seed picks a way of speaking that the German and the English model know: see styled() for German. The
 * English voices take the style that they have for a slightly shorter or longer text.
 */
export const delivery = (random = Math.random) => ({
  /** Factor for the pace. */
  speed: around(1, 0.05, random),
  /** Semitones. */
  pitch: around(0, 0.4, random),
  /** Factor for how far the melody moves up and down. */
  range: around(1.05, 0.2, random),
  /** 0 to 1. */
  seed: random(),
})
export type Delivery = ReturnType<typeof delivery>
