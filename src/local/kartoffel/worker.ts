import * as ort from "ort-speech/wasm"
import { clear } from "./clear"
import { softened } from "./edges"
import { loadFiles } from "./files"
import { germanFrontend } from "./german"
import { melody } from "./melody"
import { sampleRate as rate } from "./rate"

/** `speed` is the pace of the model: 1.15 speaks 15 percent faster at the same pitch. For `softR` see clear(), for `emotion` and `strength` styled(), for `pitch` and `range` melody(). */
export type Manner = { speaker: number; softR: boolean; emotion: number; strength: number; speed: number; pitch: number; range: number }
export type Request = ({ id: number; text?: string } & Manner) | { cancel: number }
export type Reply = { id: number } & (
  | { stage: "loading"; loaded: number; total: number }
  | { stage: "initializing" | "synthesizing" }
  | { samples: Float32Array<ArrayBuffer> }
  | { error: string }
)
const send = (reply: Reply, transfer: Transferable[] = []) => self.postMessage(reply, { transfer })

async function dictionary() {
  const response = await fetch(new URL("lexicon.tsv.gz", self.location.href))
  if (!response.ok) throw new Error("German dictionary unavailable")
  const data = await response.blob()
  const [a, b] = new Uint8Array(await data.slice(0, 2).arrayBuffer())
  // Some hosts label the file, so that the browser has already unpacked it.
  if (a !== 0x1f || b !== 0x8b) return data.text()
  return new Response(data.stream().pipeThrough(new DecompressionStream("gzip"))).text()
}

async function load(id: number) {
  // One thread: more need headers that a static host cannot send.
  ort.env.wasm.numThreads = 1
  ort.env.wasm.wasmPaths = { wasm: new URL("../tts/ort-wasm-simd-threaded.wasm", self.location.href).href }
  const [files, lexicon] = await Promise.all([
    loadFiles((loaded, total) => send({ id, stage: "loading", loaded, total })),
    dictionary(),
  ])
  send({ id, stage: "initializing" })
  const parts = germanFrontend(lexicon, files.g2p.buffer)
  const acoustic = await ort.InferenceSession.create(files.acoustic)
  const vocoder = await ort.InferenceSession.create(files.vocoder)
  const whole = (values: number[], dims: number[]) => new ort.Tensor("int64", BigInt64Array.from(values, BigInt), dims)
  const factor = (value = 1) => new ort.Tensor("float32", [value], [1])
  return async (text: string, { speaker, softR, emotion, strength, speed, pitch, range }: Manner, stopped: () => boolean) => {
    const audio: Float32Array[] = []
    for (const { ids, stress, pace } of parts(text).map((part) => clear(part, softR))) {
      // The runtime never leaves room for messages, so a cancellation would arrive after the last part.
      await new Promise((resolve) => setTimeout(resolve))
      if (stopped()) break
      const { mel, f0, uv } = await acoustic.run({
        tokens: whole(ids, [1, ids.length]),
        stress: whole(stress, [1, ids.length]),
        speaker: whole([speaker], [1]),
        emotion: whole([emotion], [1]),
        strength: factor(strength),
        speed: factor(speed * pace),
        noise_scale: factor(),
      })
      const curve = melody(f0.data as Float32Array, uv.data as Float32Array, pitch, range)
      const { wave } = await vocoder.run({ mel, f0: new ort.Tensor("float32", curve, f0.dims), uv })
      audio.push(softened(wave.data as Float32Array, rate))
    }
    const samples = new Float32Array(audio.reduce((sum, part) => sum + part.length, 0))
    let offset = 0
    for (const part of audio) {
      samples.set(part, offset)
      offset += part.length
    }
    return samples
  }
}

let voice: ReturnType<typeof load> | undefined
const cancelled = new Set<number>()
let queue = Promise.resolve()
self.onmessage = ({ data }: MessageEvent<Request>) => {
  if ("cancel" in data) return void cancelled.add(data.cancel)
  const { id, text } = data
  queue = queue.then(async () => {
    try {
      const speak = await (voice ??= load(id))
      if (text !== undefined) send({ id, stage: "synthesizing" })
      const samples = await speak(text ?? "", data, () => cancelled.has(id))
      send({ id, samples }, [samples.buffer])
    } catch (error) {
      voice = undefined
      send({ id, error: error instanceof Error ? error.message : String(error) })
    }
    cancelled.delete(id)
  })
}
