/** Pure helpers for voice messages, recorded as 24 kHz PCM in frames of 32 ms. */
export const frameSeconds = 0.032
export const frameSamples = 768
export const waveBars = 32

/** Loudness of a passage from 0 (-50 dBFS, room noise) to 1 (-10 dBFS, clear speech). */
function loudness(frames: Int16Array[]) {
  let sum = 0
  let count = 0
  for (const frame of frames) {
    for (const v of frame) sum += v * v
    count += frame.length
  }
  if (!sum) return 0
  const level = 20 * Math.log10(Math.sqrt(sum / count) / 32768)
  return Math.round(100 * Math.min(1, Math.max(0, (level + 50) / 40))) / 100
}
/** The whole recording as a fixed number of bars. */
export function waveform(audio: Int16Array[], bars = waveBars) {
  return Array.from({ length: bars }, (_, i) => {
    const start = Math.floor((i * audio.length) / bars)
    return loudness(audio.slice(start, Math.max(start + 1, Math.floor(((i + 1) * audio.length) / bars))))
  })
}
// The detector hears soft consonants late, by up to a quarter of a second. Margins of 512 ms before
// and 320 ms after speech keep them and a natural short pause.
const before = 16
const after = 10
const level = (frame: Int16Array) => Math.sqrt(frame.reduce((sum, v) => sum + v * v, 0) / (frame.length || 1))
const ranked = (levels: number[], share: number) => levels.sort((a, b) => a - b)[Math.floor(levels.length * share)] ?? 0
/**
 * The speech of a recording. A long pause within it becomes a short one, and the silence around it goes.
 * The detector alone would cut a soft first or last consonant, so its limits move outward to the last frame that is
 * clearly louder than the room.
 */
export function speechOnly(frames: Int16Array[], voiced: boolean[]) {
  const [first, last] = [voiced.indexOf(true), voiced.lastIndexOf(true)]
  if (first < 0) return []
  const levels = frames.map(level)
  const room = ranked(levels.filter((_, i) => !voiced[i]), 0.2)
  const speech = ranked(levels.filter((_, i) => voiced[i]), 0.5)
  // Twice the room is 6 dB above it. A soft consonant lies up to 34 dB below the vowels.
  const sound = levels.map((v) => v > Math.max(2 * room, speech / 50))
  const start = sound.indexOf(true, Math.max(0, first - before / 2))
  const end = sound.lastIndexOf(true, last + after)
  // One more frame on each side holds the beginning and the end of the sound.
  const [from, to] = [Math.min(first, start < 0 ? first : start) - 1, Math.max(last, end) + 1]
  return frames.filter((_, i) => i >= from && i <= to && voiced.slice(Math.max(0, i - after), i + before + 1).includes(true))
}
/** A single word without the silence around it. 512 ms before and 192 ms after keep its first and last sound. */
export function wordFrames<T>(frames: T[], voiced: boolean[]) {
  const last = voiced.lastIndexOf(true)
  return last < 0 ? [] : frames.slice(Math.max(0, voiced.indexOf(true) - before), last + 7)
}
export const seconds = (audio: Int16Array[]) => audio.length * frameSeconds
export function clock(time: number) {
  const whole = Math.floor(time)
  return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0")
}
