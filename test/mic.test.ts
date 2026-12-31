import { afterAll, expect, test } from "bun:test"
import { createFramer, type MicFrame } from "../src/voice/mic-frames"
import { createVoiceDetector } from "defuss-vad/silero-node"
import { MicGate, detectorOptions } from "../src/voice/mic-gate"
import { seconds, speechOnly } from "../src/voice/note"

function frames(signal: Float32Array, rate: number, block: number) {
  const out: MicFrame[] = []
  const push = createFramer(rate, (frame) => out.push(frame))
  for (let i = 0; i < signal.length; i += block) push(signal.subarray(i, i + block))
  return out
}

test("VAD and ASR stay on the same clock through arbitrary device quantum boundaries", () => {
  for (const rate of [8000, 16000, 22050, 44100, 48000, 96000]) {
    const input = Float32Array.from({ length: 4 * rate }, (_, i) => 0.6 * Math.sin(i / 11))
    const result = frames(input, rate, 128)
    expect(result).toHaveLength(125)
    expect(result[0]!.vad).toHaveLength(512)
    expect(result[0]!.pcm).toHaveLength(768)
    expect(result).toEqual(frames(input, rate, 503))
  }
})

test("sample conversion clips instead of wrapping outside normalized PCM", () => {
  for (const amp of [-2, 2]) {
    const out = frames(new Float32Array(48000).fill(amp), 48000, 128)
    const expected = amp > 0 ? 32767 : -32768
    expect(out[1]!.pcm.every((v) => v === expected)).toBe(true)
    expect(out[1]!.vad.every((v) => v === expected)).toBe(true)
  }
})

test("downsampling preserves speech-band tones and rejects frequencies above Nyquist", () => {
  function tone(hz: number) {
    return frames(
      Float32Array.from({ length: 4800 }, (_, i) => 0.5 * Math.sin((2 * Math.PI * hz * i) / 48000)),
      48000,
      128,
    )[1]!
  }
  for (const key of ["pcm", "vad"] as const) {
    expect(Math.max(...tone(1000)[key])).toBeGreaterThan(15000)
    expect(Math.max(...tone(15000)[key])).toBeLessThan(150)
  }
})

// The detector's ONNX runtime replaces the global Worker with Node's, which breaks the storage tests that run later.
const { Worker } = globalThis
afterAll(() => {
  globalThis.Worker = Worker
})

test("Silero confirms a turn before uploading pre-roll, bridges silence, and stops cleanly", async () => {
  // Synthetic voiced vowel with a moving fundamental, bounded by silence.
  const input = new Float32Array(4 * 48000)
  let phase = 0
  for (let i = 0; i < 48000; i++) {
    const t = i / 48000
    phase += (2 * Math.PI * (148 + 20 * Math.sin(5 * t))) / 48000
    const mix = (1 + Math.sin(11 * t)) / 2
    let vowel = 0
    for (let h = 1; h <= 24; h++) {
      const f = 148 * h
      const weight =
        Math.exp(-(((f - (700 - 370 * mix)) / 140) ** 2)) +
        0.6 * Math.exp(-(((f - (1100 + 900 * mix)) / 200) ** 2)) +
        0.35 * Math.exp(-(((f - 2500) / 240) ** 2))
      vowel += Math.sin(phase * h) * weight
    }
    input[i + 60000] = 0.1 * vowel * Math.sin(Math.PI * t)
  }
  const audio = frames(input, 48000, 128)
  const sent: Int16Array[] = []
  const local: Int16Array[] = []
  const order: string[] = []
  let started = -1
  let index = 0
  const gate = new MicGate(await createVoiceDetector(detectorOptions), {
    onStart() {
      order.push("interrupt")
      started = index
    },
    onFrame(frame, vad) {
      local.push(vad)
      order.push("audio")
      sent.push(frame)
    },
    onEnd() {
      order.push("end")
    },
    onError(e) {
      throw e
    },
    onLevel(level) {
      if (level < 0 || level > 1) throw Error("Invalid meter level")
    },
  })
  try {
    for (const frame of audio) {
      await gate.consume(frame)
      index++
    }
    expect(order.at(0)).toBe("interrupt")
    expect(order.at(-1)).toBe("end")
    expect(order.filter((x) => x !== "audio")).toEqual(["interrupt", "end"])
    const offset = audio.findIndex((f) => f.pcm === sent[0])
    expect(offset).toBeGreaterThan(0)
    expect(offset).toBeLessThan(started)
    expect(sent.every((pcm, i) => audio[offset + i]?.pcm === pcm)).toBe(true)
    expect(local.length).toBe(sent.length)
    expect(local.every((pcm, i) => audio[offset + i]?.vad === pcm)).toBe(true)
    expect(sent.length + offset).toBeLessThan(audio.length)
  } finally {
    gate.close()
  }
  const count = sent.length
  for (const frame of audio) await gate.consume(frame)
  expect(sent).toHaveLength(count)
}, 20000)

test("a turn waits for its level, then arrives complete and in order with one gain", async () => {
  const clip = new Int16Array(await Bun.file("test/fixtures/russian.wav").slice(44).arrayBuffer())
  const signal = new Float32Array(clip.length + 5 * 48000)
  clip.forEach((v, i) => (signal[2 * 48000 + i] = v / 32768))
  const audio = frames(signal, 48000, 128)
  async function turn(boost?: ConstructorParameters<typeof MicGate>[2]) {
    const order: string[] = []
    const sent: Int16Array[] = []
    const gate = new MicGate(
      await createVoiceDetector(detectorOptions),
      {
        onStart: () => order.push("start"),
        onFrame(_, vad) {
          sent.push(vad)
          order.push("audio")
        },
        onEnd: () => order.push("end"),
        onError(error) {
          throw error
        },
        onLevel() {},
      },
      boost,
    )
    for (const frame of audio) await gate.consume(frame)
    gate.close()
    return { order, sent }
  }
  const heard: number[] = []
  const plain = await turn()
  const even = await turn((voiced) => {
    heard.push(voiced.length)
    return ({ vad, pcm }) => ({ vad: vad.map((v) => v / 2), pcm })
  })
  expect(even.order).toEqual(plain.order)
  expect(even.sent).toEqual(plain.sent.map((frame) => frame.map((v) => v / 2)))
  // One decision per turn, from about 320 ms of speech.
  expect(heard).toEqual([10])
}, 20000)

test("a word right after the last one keeps the half second before it", async () => {
  const clip = new Int16Array(await Bun.file("test/fixtures/russian.wav").slice(44).arrayBuffer())
  const pause = 20
  // The sentence lasts 1.5 s. Its repetition starts 150 ms after the pause that ended the first turn.
  const rate = 48000
  const speech = Float32Array.from(clip, (v) => v / 32768)
  const second = Math.round((1.5 + pause * 0.032 + 0.15) * rate)
  const signal = new Float32Array(second + speech.length + 2 * rate)
  signal.set(speech.subarray(0, second))
  signal.set(speech, second)
  const turns: boolean[][] = []
  const gate = new MicGate(await createVoiceDetector({ ...detectorOptions, debounceOff: pause }), {
    onStart: () => turns.push([]),
    onFrame: (_, __, voiced = false) => turns.at(-1)!.push(voiced),
    onEnd() {},
    onLevel() {},
    onError(error) {
      throw error
    },
  })
  try {
    for (const frame of frames(signal, rate, 128)) await gate.consume(frame)
  } finally {
    gate.close()
  }
  expect(turns).toHaveLength(2)
  for (const turn of turns) expect(turn.indexOf(true)).toBeGreaterThanOrEqual(16)
}, 20000)

test("a voice message loses its silence, but none of its speech", async () => {
  const clip = new Int16Array(await Bun.file("test/fixtures/russian.wav").slice(44).arrayBuffer())
  // Room noise, the sentence, a long pause to think, the sentence again, room noise.
  const rate = 48000
  const second = 2 * rate + clip.length + 2 * rate
  const signal = new Float32Array(second + clip.length + 2 * rate)
  for (let i = 0; i < signal.length; i++) signal[i] = 0.002 * Math.sin(i * i)
  clip.forEach((v, i) => {
    signal[2 * rate + i] += v / 32768
    signal[second + i] += v / 32768
  })
  const audio = frames(signal, rate, 128)
  const session = await createVoiceDetector({ ...detectorOptions, debounceOff: 1 })
  const voiced: boolean[] = []
  for (const { vad } of audio) voiced.push((await session.process(vad)).isVoice)
  await session.destroy()
  const kept = speechOnly(audio.map((f) => f.pcm), voiced)
  const energy = (list: Int16Array[]) => list.reduce((sum, f) => sum + f.reduce((a, v) => a + (v / 32768) ** 2, 0), 0)
  expect(energy(kept) / energy(audio.map((f) => f.pcm))).toBeGreaterThan(0.995)
  // Twice 1.5 s of speech plus margins, out of more than 14 s.
  expect(seconds(audio.map((f) => f.pcm))).toBeGreaterThan(14)
  expect(seconds(kept)).toBeLessThan(5.1)
  expect(seconds(kept)).toBeGreaterThan(3)
  // It starts and ends with speech: at most two quiet frames of 32 ms remain on each side.
  const loud = kept.map((frame) => Math.sqrt(energy([frame]) / frame.length) > 0.004)
  expect(loud.indexOf(true)).toBeLessThanOrEqual(2)
  expect(loud.toReversed().indexOf(true)).toBeLessThanOrEqual(2)
  expect(speechOnly(kept.slice(0, 2), [false, false])).toEqual([])
}, 20000)
