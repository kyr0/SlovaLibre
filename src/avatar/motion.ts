import { around } from "../vary"

/**
 * Swings from side to side like a sine wave. Every swing gets its own width around 1 and its own duration,
 * so the head never repeats a movement. `t` is in seconds.
 */
export function sway(period: number, random = Math.random) {
  let side = random() < 0.5 ? -1 : 1
  let from = 0
  let to = 0
  let start = 0
  let end = 0
  return (t: number) => {
    if (t >= end) {
      from = to
      side = -side
      to = side * around(1, 0.4, random)
      start = t
      end = t + (period / 2) * around(1, 0.3, random)
    }
    return from + ((to - from) * (1 - Math.cos((Math.PI * (t - start)) / (end - start)))) / 2
  }
}

/** How far the eyelids are closed, from 0 to 1. The first blink starts at `first` seconds. */
export function blinking(first: number, random = Math.random) {
  let start = first
  let length = 0.18
  return (t: number) => {
    const phase = t - start
    if (phase <= length) return Math.max(0, Math.min(1, phase / (0.36 * length), (length - phase) / (0.58 * length)))
    // Some blinks come in pairs. Short pauses are more common than long ones, about 19 blinks a minute.
    start = t + (random() < 0.15 ? around(0.12, 0.05, random) : 1.3 + 5.5 * random() ** 1.6)
    length = around(0.2, 0.05, random)
    return 0
  }
}
