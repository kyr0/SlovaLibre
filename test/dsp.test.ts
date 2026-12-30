import { expect, test } from "bun:test"
import { chime } from "../src/voice/chime"
import { cleanerModules, createBoost, createCleaner, level } from "../src/voice/clean"
import { sidechainCompressor } from "defuss-audio-processors/effects/sidechain_compressor"
import { doubled } from "../src/voice/double"
import { compile, Stage } from "../src/voice/dsp"
import { compression, gainOf, loudest, readVolume } from "../src/voice/loudness"
import { createFramer, type MicFrame } from "../src/voice/mic-frames"
import { polish } from "../src/voice/polish"

/** How alike two signals are, whatever their level. 1 means the same shape. */
function likeness(a: ArrayLike<number>, b: ArrayLike<number>) {
  let [both, left, right] = [0, 0, 0]
  for (let i = 0; i < a.length; i++) {
    both += a[i] * b[i]
    left += a[i] ** 2
    right += b[i] ** 2
  }
  return both / Math.sqrt(left * right)
}
const decibel = (power: number) => 10 * Math.log10(power + 1e-20)
const power = (x: Float32Array) => x.reduce((sum, v) => sum + v * v, 0) / x.length
/** A recorded sentence between two seconds of room noise, as frames from a 48 kHz microphone. */
async function microphone(gain: number, noise: (i: number) => number) {
  const clip = new Int16Array(await Bun.file("test/fixtures/russian.wav").slice(44).arrayBuffer())
  const pause = 2 * 48000
  const signal = Float32Array.from({ length: clip.length + 2 * pause }, (_, i) => noise(i))
  clip.forEach((v, i) => (signal[pause + i] += (gain * v) / 32768))
  const frames: MicFrame[] = []
  const push = createFramer(48000, (frame) => frames.push(frame))
  for (let i = 0; i < signal.length; i += 128) push(signal.subarray(i, i + 128))
  return frames
}
async function sentence() {
  const frames = await microphone(1, () => 0)
  return Float32Array.from(frames.flatMap(({ pcm }) => Array.from(pcm, (v) => v / 32768)))
}

test("the tone at half the sample rate disappears and the words stay", async () => {
  const clean = await sentence()
  const whistling = clean.map((v, i) => v + (i % 2 ? 0.003 : -0.003))
  const tone = (x: Float32Array) => decibel((x.reduce((sum, v, i) => sum + (i % 2 ? v : -v), 0) / x.length) ** 2)
  expect(tone(whistling)).toBeGreaterThan(-52)
  const { voice } = await polish(whistling, 24000)
  expect(voice).toHaveLength(whistling.length)
  expect(tone(voice)).toBeLessThan(-100)
  // The result is the one of a voice that never had the tone.
  expect(likeness(voice, (await polish(clean, 24000)).voice)).toBeGreaterThan(0.9999)
})

test("loud and quiet lines play equally loud, below full scale, in a quiet room", async () => {
  const clip = await sentence()
  const [loud, quiet] = await Promise.all([1, 0.1].map((gain) => polish(clip.map((v) => v * gain), 24000)))
  expect(Math.abs(decibel(power(loud.voice)) - decibel(power(quiet.voice)))).toBeLessThan(0.3)
  for (const { voice, room } of [loud, quiet]) {
    expect(voice.every((v) => Math.abs(v) < 0.9)).toBe(true)
    expect(room).toHaveLength(2)
    expect(room[0].length).toBeGreaterThan(voice.length)
    const energy = (x: Float32Array) => decibel(power(x) * x.length)
    expect(energy(voice) - energy(room[0])).toBeGreaterThan(27)
    expect(energy(voice) - energy(room[0])).toBeLessThan(40)
    // The room rings out before the clip ends.
    expect(decibel(power(room[0].slice(-480)))).toBeLessThan(-80)
  }
  expect((await polish(new Float32Array(24000), 24000)).voice.every((v) => v === 0)).toBe(true)
})

test("the microphone loses hum and room noise, but no speech", async () => {
  const modules = await cleanerModules()
  const hum = await microphone(0, (i) => 0.05 * Math.sin((2 * Math.PI * 40 * i) / 48000))
  const quieter = hum.map(createCleaner(modules))
  for (const key of ["vad", "pcm"] as const) expect(level(quieter[90][key])).toBeLessThan(level(hum[90][key]) - 20)
  let seed = 1
  const noise = () => 0.004 * ((seed = (seed * 48271) % 2147483647) / 1073741823.5 - 1)
  const frames = await microphone(0.5, noise)
  const cleaned = frames.map(createCleaner(modules))
  expect(level(cleaned[55].vad)).toBeLessThan(level(frames[55].vad) - 12)
  // The recording starts with a click of 4 ms. Speech is loud in neighbouring frames too.
  const loud = frames.map((frame) => level(frame.vad) > -34)
  const spoken = frames.flatMap((_, i) => (loud[i - 1] && loud[i] && loud[i + 1] ? [i] : []))
  expect(spoken.length).toBeGreaterThan(20)
  for (const i of spoken) expect(Math.abs(level(cleaned[i].vad) - level(frames[i].vad))).toBeLessThan(2.5)
})

test("one gain raises a whole quiet turn, and loud speech keeps its level", async () => {
  const modules = await cleanerModules()
  const quiet = await microphone(0.05, () => 0)
  const voiced = quiet.map((frame) => frame.vad).filter((frame) => level(frame) > -60)
  const raised = quiet.map(createBoost(modules, voiced))
  const [before, after] = [quiet, raised].map((list) => list.flatMap(({ vad }) => Array.from(vad)))
  // The limiter looks ahead by 2 ms. Apart from that and the level, nothing changes.
  expect(likeness(before.slice(0, -32), after.slice(32))).toBeGreaterThan(0.999)
  const speech = (list: MicFrame[]) => Math.max(...list.map(({ vad }) => level(vad)))
  expect(speech(raised) - speech(quiet)).toBeGreaterThan(8)
  const loud = await microphone(1.5, () => 0)
  const boost = createBoost(modules, loud.map((frame) => frame.vad).filter((frame) => level(frame) > -30))
  expect(loud.map(boost)).toEqual(loud)
})

test("doubling the sample rate keeps the sound and adds nothing above 12 kHz", () => {
  const tone = (rate: number) => Float32Array.from({ length: rate / 4 }, (_, i) => Math.sin((2 * Math.PI * 9000 * i) / rate))
  const strength = (x: Float32Array, hertz: number) => {
    let [a, b] = [0, 0]
    for (let i = 1000; i < 11000; i++) {
      a += x[i] * Math.cos((2 * Math.PI * hertz * i) / 48000)
      b += x[i] * Math.sin((2 * Math.PI * hertz * i) / 48000)
    }
    return decibel((a * a + b * b) / 5000 ** 2)
  }
  const out = doubled(tone(24000))
  expect(out).toHaveLength(12000)
  expect(Math.abs(strength(out, 9000))).toBeLessThan(0.1)
  // A browser that connects the samples with straight lines leaves a mirrored tone of about -9 dB at 15 kHz.
  expect(strength(out, 15000)).toBeLessThan(-60)
})

test("a line that stops within a sound fades out instead of clicking", async () => {
  const cut = Float32Array.from({ length: 24000 }, (_, i) => 0.3 * Math.sin((2 * Math.PI * 220 * (i + 25)) / 24000))
  const { voice } = await polish(cut, 24000)
  expect(Math.abs(voice.at(-1)!)).toBeLessThan(0.001)
  expect(Math.max(...voice.slice(-1200, -600))).toBeGreaterThan(0.1)
})

test("the sound for a right answer starts at once, rises to the octave and fades out", async () => {
  const [left, right] = await chime(48000)
  const strength = (hertz: number, from: number) => {
    let [a, b] = [0, 0]
    for (let i = 0; i < 2400; i++) {
      const v = left[Math.round(from * 48000) + i]
      a += v * Math.cos((2 * Math.PI * hertz * i) / 48000)
      b += v * Math.sin((2 * Math.PI * hertz * i) / 48000)
    }
    return Math.hypot(a, b)
  }
  const [low, high] = [523.25, 1046.5]
  expect(strength(low, 0.01)).toBeGreaterThan(10 * strength(high, 0.01))
  expect(strength(high, 0.24)).toBeGreaterThan(strength(low, 0.24))
  expect(power(left.slice(0, 960))).toBeGreaterThan(1e-4)
  const loudest = Math.max(...[left, right].map((side) => side.reduce((top, v) => Math.max(top, Math.abs(v)), 0)))
  expect(loudest).toBeCloseTo(0.4)
  expect(Math.abs(left.at(-1)!)).toBeLessThan(1e-6)
  // The reverb makes the two sides differ.
  expect(likeness(left, right)).toBeLessThan(0.97)
  expect(await chime(48000)).toBe(await chime(48000))
})

test("150 percent is about half as loud again without clipping, and 100 percent changes nothing", async () => {
  const { voice } = await polish(await sentence(), 24000)
  const top = (x: Float32Array) => x.reduce((high, v) => Math.max(high, Math.abs(v)), 0)
  // A line with high peaks, just below the level where the limiter starts.
  const even = doubled(voice)
  const gain = 0.8 / top(even)
  const line = even.map((v) => v * gain)
  const module = await compile(sidechainCompressor)
  const delay = Math.round(compression.lookahead * 48000)
  const play = (volume: number) =>
    new Stage(sidechainCompressor, module, 48000, compression)
      .run(line.map((v) => v * gainOf(volume)), delay)[0]
      .slice(delay)
  const normal = play(1)
  expect(top(normal.map((v, i) => v - line[i]))).toBeLessThan(0.01)
  const loud = play(loudest)
  // Without the limiter it would clip.
  expect(top(line.map((v) => v * gainOf(loudest)))).toBeGreaterThan(1.5)
  expect(top(loud)).toBeLessThan(1)
  const louder = Math.sqrt(power(loud) / power(line))
  expect(louder).toBeGreaterThan(1.35)
  expect(louder).toBeLessThan(1.75)
  expect(play(0).every((v) => v === 0)).toBeTrue()
})

test("a stored volume is used only if the slider can show it", () => {
  expect(["0", "0.45", "1.5"].map(readVolume)).toEqual([0, 0.45, 1.5])
  expect([null, "", "loud", "-1", "9"].map(readVolume)).toEqual([1, 1, 1, 1, 1])
})
