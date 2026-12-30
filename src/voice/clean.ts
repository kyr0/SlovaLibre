import { gate } from "defuss-audio-processors/effects/gate"
import { limiter } from "defuss-audio-processors/effects/limiter"
import { parametricEq } from "defuss-audio-processors/effects/parametric_eq"
import { compile, Stage } from "./dsp"
import type { MicFrame } from "./mic-frames"

const rates = { vad: 16000, pcm: 24000 } as const
const streams = ["vad", "pcm"] as const
type Chain = Record<(typeof streams)[number], Stage[]>
type Modules = Record<"eq" | "gate" | "limiter", WebAssembly.Module>

let modules: Promise<Modules> | undefined
export function cleanerModules() {
  return (modules ??= Promise.all([parametricEq, gate, limiter].map(compile)).then(
    ([eq, gate, limiter]) => ({ eq, gate, limiter }),
    (error) => {
      modules = undefined
      throw error
    },
  ))
}

function through(frame: MicFrame, chain: Chain): MicFrame {
  const [vad, pcm] = streams.map((stream) => {
    let signal = Float32Array.from(frame[stream], (v) => v / 32768)
    for (const stage of chain[stream]) [signal] = stage.run(signal) as [Float32Array<ArrayBuffer>]
    return Int16Array.from(signal, (v) => Math.max(-32768, Math.min(32767, Math.round(32768 * v))))
  })
  return { vad, pcm }
}
const chain = (build: (rate: number) => Stage[]): Chain => ({ vad: build(rates.vad), pcm: build(rates.pcm) })

/** Level of a frame in dBFS. */
export function level(frame: Int16Array) {
  let sum = 0
  for (const v of frame) sum += v * v
  return 10 * Math.log10(sum / frame.length / 32768 ** 2 + 1e-12)
}

// Four seconds. Even fluent speech has gaps in that time.
const roomFrames = 125
/** Low cut and a gentle noise gate for the running microphone. The gate follows the noise of the room. It only
 * turns pauses down by up to 15 dB, because a hard gate swallows soft consonants. */
export function createCleaner({ eq, gate: gateModule }: Modules) {
  const cut = chain((rate) => [
    new Stage(parametricEq, eq, rate, { b1Type: 4, b1Frequency: 80, b1Slope: 1 }),
  ])
  const gates = chain((rate) => [
    new Stage(gate, gateModule, rate, {
      mode: 1, // Expander
      ratio: 4,
      range: -15,
      threshold: -75,
      hysteresis: 4,
      attack: 0.003,
      hold: 0.2,
      release: 0.2,
    }),
  ])
  const recent: number[] = []
  return (frame: MicFrame) => {
    const clear = through(frame, cut)
    recent.push(level(clear.vad))
    if (recent.length > roomFrames) recent.shift()
    // The gate reacts to peaks, which lie about 12 dB above the level of noise.
    // Someone may speak from the first moment on. Do not take that for the room.
    if (recent.length > 15) {
      const threshold = Math.min(-34, Math.max(-75, Math.min(...recent) + 18))
      for (const stream of streams) gates[stream][0].set("threshold", threshold)
    }
    return through(clear, gates)
  }
}

/** Raise quiet speech to -20 dBFS. The gain stays fixed for the whole sentence: a gain that moves while someone
 * speaks makes the recognizer lose words. `voiced` holds the frames with speech. */
export function createBoost({ limiter: module }: Modules, voiced: Int16Array[]) {
  const levels = voiced.map(level).sort((a, b) => a - b)
  const loud = levels[Math.floor(0.85 * levels.length)] ?? 0
  const gain = Math.min(24, Math.max(0, -20 - loud))
  const limits = chain((rate) => [new Stage(limiter, module, rate, { ceiling: -1, gain }, 0.002)])
  return (frame: MicFrame) => (gain ? through(frame, limits) : frame)
}
