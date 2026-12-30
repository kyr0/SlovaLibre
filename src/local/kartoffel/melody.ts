/** Lowest and highest pitch that the model was trained with, in Hz. */
const limits = [50, 600]

/**
 * Shift a pitch curve in Hz by semitones and stretch it around its middle.
 * `voicing` is the output `uv` of the model. Despite its name it is close to 1 where the voice sounds. Only these frames set the middle.
 */
export function melody(f0: Float32Array, voicing: Float32Array, semitones: number, range: number) {
  const voiced = f0.filter((_, i) => voicing[i] > 0.5)
  if (!voiced.length) return f0
  const middle = voiced.reduce((sum, hz) => sum + Math.log2(hz), 0) / voiced.length
  return f0.map((hz) =>
    Math.min(limits[1], Math.max(limits[0], 2 ** (middle + (Math.log2(hz) - middle) * range + semitones / 12))),
  )
}
