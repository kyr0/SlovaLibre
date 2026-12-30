/** Pure helpers for voice messages, recorded as 24 kHz PCM in frames of 32 ms. */
export const frameSeconds = 0.032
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
/** Which frames of a recording to keep: the speech with its margins. Everything else is silence or noise. */
export function speechFrames(voiced: boolean[]) {
  return voiced.map((_, i) => voiced.slice(Math.max(0, i - after), i + before + 1).includes(true))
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
