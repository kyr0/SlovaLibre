import type { Mood } from "../learning/scene"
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

/**
 * How a mood sounds. The German model has learned to speak sadly and happily: `joy` goes from -1 to 1, see styled(). The
 * Russian one has not, so its voice gets higher and livelier, or lower and flatter: `pitch` in semitones, `range` as a
 * factor. Its library refuses a line with a factor above 1.5, the one of delivery() included. The English voice knows
 * neither and reads every mood alike.
 */
export const tones: Record<Mood, { joy: number; pitch: number; range: number }> = {
  neutral: { joy: 0, pitch: 0, range: 1 },
  happy: { joy: 0.4, pitch: 1, range: 1.15 },
  surprised: { joy: 0.5, pitch: 1.5, range: 1.19 },
  encouraging: { joy: 0.3, pitch: 0.5, range: 1.1 },
  curious: { joy: 0.15, pitch: 0.5, range: 1.1 },
  thoughtful: { joy: -0.35, pitch: -0.5, range: 0.9 },
  sad: { joy: -0.45, pitch: -1, range: 0.8 },
}
