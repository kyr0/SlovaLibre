import { course } from "../src/courses/chosen"
import type { Teacher } from "../src/learning/dialogue"
import { target } from "../src/learning/token"
import { synthesize } from "../src/local/speech"

const words = (text: string) => target.loose(text).replace(/[^\p{L}\d]/gu, "")
let recognizer: any
/** Runs in the browser: one line in the voice of a tutor as 16-bit samples, and what the recognizer hears in it. */
export async function record(text: string, teacher: Teacher) {
  const { samples, sampleRate: rate } = await synthesize(text, teacher, new AbortController().signal, () => {}, { language: course.language, mood: "happy" })
  recognizer ??= new (await import(new URL("asr/index.js", document.baseURI).href)).TinyASR()
  await recognizer.start(course.language)
  const offline = new OfflineAudioContext(1, Math.ceil((samples.length / rate + 0.8) * 16000), 16000)
  const buffer = offline.createBuffer(1, samples.length, rate)
  buffer.copyToChannel(samples as Float32Array<ArrayBuffer>, 0)
  const node = new AudioBufferSourceNode(offline, { buffer })
  node.connect(offline.destination)
  node.start(0.3)
  const heardSamples = (await offline.startRendering()).getChannelData(0)
  for (let at = 0; at < heardSamples.length; at += 1600) recognizer.push(heardSamples.slice(at, at + 1600))
  const { text: heard } = await recognizer.finish()
  const whole = Int16Array.from(samples, (value) => Math.max(-1, Math.min(1, value)) * 32767)
  let binary = ""
  for (const byte of new Uint8Array(whole.buffer)) binary += String.fromCharCode(byte)
  return { samples: btoa(binary), rate, heard: { text: heard, same: words(heard) === words(text) } }
}
;(globalThis as any).record = record
