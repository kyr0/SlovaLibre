import { expect, test } from "bun:test"
import { readings, unrepeated } from "../src/local/asr"
import { packFor } from "../vendor/tinyasr/asr/index"

test("ASR ships its Russian model address and its browser ABI", async () => {
  expect(packFor("ru").bytes).toBeGreaterThan(1e7)
  expect(() => packFor("fr" as never)).toThrow()
  const binary = await Bun.file("vendor/tinyasr/asr/native/tinyasr.wasm").arrayBuffer()
  const { instance } = await WebAssembly.instantiate(binary, { env: { now: () => performance.now() / 1000 } })
  expect(instance.exports.tinyasr_session_mean_logp).toBeFunction()
  expect(instance.exports.tinyasr_load_asr).toBeFunction()
})

test("a short recording is read twice in a row first, a sentence as it is", () => {
  const frames = (count: number) => Array.from({ length: count }, () => new Int16Array(512).fill(9))
  const [twice, once, ...none] = readings(frames(20))
  expect(none).toEqual([])
  const speech = (samples: Int16Array) => samples.filter((v) => v === 9).length
  expect([twice.repeated, once.repeated]).toEqual([true, false])
  expect([speech(twice.samples), speech(once.samples)]).toEqual([2 * 20 * 512, 20 * 512])
  // Stillness surrounds the word.
  for (const { samples } of [twice, once]) expect(samples[0] || samples.at(-1)).toBe(0)
  const [sentence, ...rest] = readings(frames(90))
  expect(rest).toEqual([])
  expect(sentence.samples).toHaveLength(90 * 512)
})

test("the repetition disappears from the text and nothing else does", () => {
  expect(unrepeated("Код, код.")).toBe("Код")
  expect(unrepeated("Доброе утро! Доброе утро!")).toBe("Доброе утро!")
  expect(unrepeated("Да, да, да, да.")).toBe("Да, да")
  expect(unrepeated("Кот.")).toBe("Кот.")
  expect(unrepeated("Кот кит")).toBe("Кот кит")
  expect(unrepeated(" ")).toBe("")
})
