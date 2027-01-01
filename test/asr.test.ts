import { expect, test } from "bun:test"
import { hearings, readings } from "../src/local/asr"
import { habits } from "../src/local/habits"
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
  expect(hearings("Код, код.")[0]).toBe("Код")
  expect(hearings("Доброе утро! Доброе утро!")[0]).toBe("Доброе утро!")
  expect(hearings("Да, да, да, да.")[0]).toBe("Да, да")
  expect(hearings("Кот.")[0]).toBe("Кот.")
  expect(hearings("Кот кит")[0]).toBe("Кот кит")
  expect(hearings(" ")[0]).toBe("")
})

test("the misheard greeting is corrected and nothing else", () => {
  const corrected = habits.ru!.heard!
  expect(corrected("Привет, как Деда")).toBe("Привет, как дела")
  expect(corrected("Как деда? Как деда?")).toBe("Как дела? Как дела?")
  expect(corrected("Как у тебя дело?")).toBe("Как у тебя дела?")
  for (const text of ["Как деда зовут?", "Это мой деда.", "Как дела?"]) expect(corrected(text)).toBe(text)
})

test("two different hearings of a repeated word both count", () => {
  expect(hearings("Эта книга, это книга.")).toEqual(["Эта книга, это книга.", "Эта книга", "это книга."])
  expect(hearings("Код, код.")).toEqual(["Код"])
  expect(hearings("Мне 30 лет")).toEqual(["Мне 30 лет"])
})
