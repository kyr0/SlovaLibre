import { around } from "../vary"

/**
 * VERIFIED: The voice models read the same text the same way every time. A seed would not help: only the German model
 * draws random numbers, and they change its sound too little to hear. So each line gets its own pace, pitch and melody.
 */
export const delivery = (random = Math.random) => ({
  /** Factor for the pace. */
  speed: around(1, 0.05, random),
  /** Semitones. */
  pitch: around(0, 0.4, random),
  /** Factor for how far the melody moves up and down. */
  range: around(1.05, 0.2, random),
})
export type Delivery = ReturnType<typeof delivery>
