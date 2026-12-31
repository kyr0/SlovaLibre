/** The fades lie outside the speech, in what silence there is. */
const fadeSeconds = 0.04
/** Silence on each side of a clip. Maxim's voice leaves less, and the sentences of a long text would run together. */
const marginSeconds = 0.15
/** The model starts and ends every clip with a click of a few milliseconds, always outside the speech. */
const clickSeconds = 0.02
const windowSeconds = 0.005
/** Everything quieter than this is silence around the speech. All levels are decibels below the loudest moment. */
const silent = -46
/** From here on a sound at the edge counts as clear. */
const clear = -14
/** How far a softer sound rises towards that level. The last sound of a sentence is meant to die away. */
const lifts = { start: 0.6, end: 0.4 }

/** Level of each window. The clicks count as silence. */
function levels(samples: Float32Array, size: number, skip: number) {
  const count = Math.floor(samples.length / size)
  const power = Array.from({ length: count }, (_, i) =>
    i < skip || i >= count - skip ? 0 : samples.subarray(i * size, (i + 1) * size).reduce((sum, v) => sum + v * v, 0),
  )
  const top = power.reduce((a, b) => Math.max(a, b), 0)
  return power.map((p) => 10 * Math.log10(p / top || 1e-10))
}

/**
 * Remove the clicks and the noise around the speech, and make the first and the last sound of a clip clear.
 * VERIFIED: Masha's voice starts a word like "Rubel" with 100 ms of sound about 30 dB below the vowel. It sounds as if
 * the R was cut off, so soft sounds at both edges get louder.
 */
export function softened(samples: Float32Array, rate: number) {
  const size = Math.round(windowSeconds * rate)
  const click = Math.round(clickSeconds * rate)
  const level = levels(samples, size, Math.ceil(clickSeconds / windowSeconds))
  const first = level.findIndex((v) => v > silent)
  if (first < 0) return new Float32Array(samples.length)
  const last = level.findLastIndex((v) => v > silent)
  const [opening, closing] = [level.findIndex((v) => v > clear), level.findLastIndex((v) => v > clear)]
  const lift = level.map((v, i) => (i < opening ? lifts.start : i > closing ? lifts.end : 0) * (clear - v))
  /** Decibels at a sample, between the middles of two windows. */
  const raised = (sample: number) => {
    const at = Math.min(last, Math.max(first, (sample + 0.5) / size - 0.5))
    const [left, part] = [Math.floor(at), at % 1]
    return lift[left] + (part && part * (lift[left + 1] - lift[left]))
  }
  const [start, end] = [first * size, (last + 1) * size]
  const [fade, margin] = [fadeSeconds * rate, Math.round(marginSeconds * rate)]
  const [fadeIn, fadeOut] = [Math.min(fade, start - click), Math.min(fade, samples.length - click - end)]
  const before = Math.max(0, margin - start)
  const out = new Float32Array(before + Math.max(samples.length, end + margin))
  for (let i = start - fadeIn; i < end + fadeOut; i++) {
    const outside = i < start ? (start - i) / fadeIn : i < end ? 0 : (i + 1 - end) / fadeOut
    out[before + i] = samples[i] * 10 ** (raised(i) / 20) * Math.cos((Math.PI / 2) * outside) ** 2
  }
  return out
}
