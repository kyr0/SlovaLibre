/** Samples on each side that shape a new value. */
const reach = 24
/** A sine curve cut to `reach` samples with a soft window. The weights add up to one. */
const weights = (() => {
  const raw = Array.from({ length: 2 * reach }, (_, i) => {
    const x = Math.PI * (i - reach + 0.5)
    return (Math.sin(x) / x) * Math.cos(x / (2 * reach)) ** 2
  })
  const sum = raw.reduce((a, b) => a + b)
  return Float32Array.from(raw, (v) => v / sum)
})()

/**
 * Double the sample rate of a complete line. The voice models give 24 kHz and most devices play 48 kHz.
 * A browser would draw straight lines between the samples, which adds hiss above 12 kHz.
 */
export function doubled(samples: Float32Array) {
  const out = new Float32Array(2 * samples.length)
  for (let i = 0; i < samples.length; i++) {
    out[2 * i] = samples[i]
    let between = 0
    for (let k = 0; k < weights.length; k++) between += (samples[i - reach + 1 + k] ?? 0) * weights[k]
    out[2 * i + 1] = between
  }
  return out
}
