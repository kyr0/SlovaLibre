import { parametricEq } from "defuss-audio-processors/effects/parametric_eq"
import { plate } from "defuss-audio-processors/effects/plate"
import { compile, Stage } from "./dsp"

/** C major, rising to the octave: C5, E5, G5, C6. `at` is in seconds, `pan` goes from 0 (left) to 1 (right). */
const notes = [
  { hertz: 523.25, at: 0, level: 0.62, pan: 0.38 },
  { hertz: 659.26, at: 0.07, level: 0.7, pan: 0.46 },
  { hertz: 783.99, at: 0.14, level: 0.8, pan: 0.54 },
  { hertz: 1046.5, at: 0.22, level: 1, pan: 0.62 },
]
/** Overtones of a tuned wooden bar. The high ones fade quickly, which makes the sound of the mallet. */
const partials = [
  { ratio: 1, level: 1, seconds: 1.1 },
  { ratio: 3.98, level: 0.2, seconds: 0.2 },
  { ratio: 9.9, level: 0.05, seconds: 0.05 },
]
const attack = 0.0025
const seconds = 1.7
const peak = 0.4
/** Plate reverb next to the dry sound. */
const wet = 0.16

/** One struck bar. `seconds` of a partial is the time in which it falls by 60 dB. */
function strike(out: Float32Array, rate: number, { hertz, at, level }: (typeof notes)[number]) {
  const start = Math.round(at * rate)
  for (const partial of partials) {
    const step = (2 * Math.PI * hertz * partial.ratio) / rate
    // Short bars ring for less time.
    const fall = Math.log(1000) / (partial.seconds * Math.sqrt(1046.5 / hertz) * rate)
    for (let i = 0; start + i < out.length; i++) {
      const rise = Math.min(1, i / (attack * rate))
      out[start + i] += level * partial.level * rise * rise * (3 - 2 * rise) * Math.exp(-fall * i) * Math.sin(step * i)
    }
  }
}

async function render(rate: number) {
  const [eq, room] = await Promise.all([parametricEq, plate].map(compile))
  const bus = new Float32Array(Math.round(seconds * rate))
  const sides = [new Float32Array(bus.length), new Float32Array(bus.length)]
  for (const note of notes) {
    let bar = new Float32Array(bus.length)
    strike(bar, rate, note)
    // Warm up the low notes a little and take the edge off the top.
    ;[bar] = new Stage(parametricEq, eq, rate, {
      b1Type: 4, // Low cut
      b1Frequency: 180,
      b8Type: 5, // High cut
      b8Frequency: 9000,
    }).run(bar)
    const gains = [Math.cos((note.pan * Math.PI) / 2), Math.sin((note.pan * Math.PI) / 2)]
    bar.forEach((v, i) => {
      bus[i] += v
      sides[0][i] += gains[0] * v
      sides[1][i] += gains[1] * v
    })
  }
  const space = new Stage(plate, room, rate, { predelay: 0.012, decay: 1.1, damping: 5200, bandwidth: 9000, mix: 1 }).run(bus)
  const mix = sides.map((side, channel) => side.map((v, i) => v + wet * space[channel][i]))
  const top = Math.max(...mix.map((side) => side.reduce((high, v) => Math.max(high, Math.abs(v)), 0)))
  const fade = Math.round(0.25 * rate)
  return mix.map((side) => side.map((v, i) => (v / top) * peak * Math.min(1, (side.length - 1 - i) / fade)))
}

let sound: Promise<Float32Array[]> | undefined
/** The sound for a right answer: four mallet notes in a bright room, left and right channel. Rendered once. */
export function chime(rate: number) {
  return (sound ??= render(rate).catch((error) => {
    sound = undefined
    throw error
  }))
}
