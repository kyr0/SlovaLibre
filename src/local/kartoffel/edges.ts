const fadeSeconds = 0.15
/** The model starts and ends every clip with a click of a few milliseconds, always outside the speech. */
const clickSeconds = 0.02
const windowSeconds = 0.005
/** Everything quieter than this part of the loudest moment is silence around the speech. */
const silent = 0.02

/** Where the speech starts and ends, in samples. The clicks at both ends do not count. */
function speech(samples: Float32Array, rate: number) {
  const size = Math.round(windowSeconds * rate)
  const skip = Math.ceil(clickSeconds / windowSeconds)
  const levels = Array.from({ length: Math.floor(samples.length / size) }, (_, i) =>
    Math.sqrt(samples.subarray(i * size, (i + 1) * size).reduce((sum, v) => sum + v * v, 0) / size),
  ).slice(skip, -skip)
  const limit = silent * levels.reduce((top, level) => Math.max(top, level), 0)
  const first = levels.findIndex((level) => level > limit)
  if (first < 0) return { start: samples.length, end: 0 }
  return { start: (first + skip) * size, end: (levels.findLastIndex((level) => level > limit) + skip + 1) * size }
}

/**
 * Remove the clicks and fade both ends over 150 ms. Maxim's clips have less silence than that around the speech.
 * They get the missing part, because the fade would swallow the first and the last sound.
 */
export function softened(samples: Float32Array, rate: number) {
  const fade = Math.round(fadeSeconds * rate)
  const click = Math.round(clickSeconds * rate)
  const { start, end } = speech(samples, rate)
  if (start > end) return new Float32Array(samples.length)
  const before = Math.max(0, fade - start)
  const after = Math.max(0, fade - (samples.length - end))
  const out = new Float32Array(before + samples.length + after)
  out.set(samples, before)
  out.fill(0, 0, before + click)
  out.fill(0, before + samples.length - click)
  for (let i = 0; i < fade; i++) {
    const gain = Math.sin((Math.PI / 2) * (i / fade)) ** 2
    out[i] *= gain
    out[out.length - 1 - i] *= gain
  }
  return out
}
