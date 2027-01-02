import { expect, test } from "bun:test"
import { germanFrontend } from "../src/local/kartoffel/german"
import { clear } from "../src/local/kartoffel/clear"
import { softened } from "../src/local/kartoffel/edges"
import { tones } from "../src/local/delivery"
import { styled } from "../src/local/kartoffel/style"
import { melody } from "../src/local/kartoffel/melody"
import { symbols } from "../src/local/kartoffel/phones"
import { files } from "../src/local/kartoffel/files"
import { mirrored } from "../src/local/mirror"
import { modelFile } from "../scripts/model-cache"
import { loadTexts, meaning } from "../src/i18n"
import { moods, phrases, type Mood } from "../src/learning/content"

await loadTexts("de")
// The real dictionary and the real network for unknown words. The network is downloaded once.
const lexicon = new TextDecoder().decode(Bun.gunzipSync(await Bun.file("vendor/kartoffel/lexicon.tsv.gz").bytes()))
const parts = germanFrontend(lexicon, await Bun.file(await modelFile(mirrored(files.g2p.url))).arrayBuffer())
const spoken = (text: string) =>
  parts(text)
    .map(({ symbols, stress }) => symbols.map((s, i) => ["", "ˈ", "ˌ"][stress[i]] + s).join(" "))
    .join(" | ")

/** Output of the Python frontend in the model repository, v0.3.3. The JavaScript port by Martin Rauscher gives the same. */
const REFERENCE: [text: string, ids: number[], stress: number[]][] = [
  ["Guten Morgen!", [1, 22, 55, 19, 64, 37, 3, 36, 46, 40, 22, 64, 37, 8, 2], [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0]],
  ["Wasser oder Saft?", [1, 24, 43, 25, 65, 3, 54, 20, 65, 3, 26, 43, 23, 19, 7, 2], [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0]],
  ["Ich hätte gern 2 Kaffee für 3,50 € um 14:30 Uhr.", [1, 45, 29, 3, 31, 44, 19, 64, 3, 22, 44, 40, 37, 3, 33, 24, 66, 3, 21, 43, 23, 51, 3, 23, 56, 65, 3, 20, 40, 66, 3, 68, 40, 60, 3, 23, 48, 37, 23, 33, 45, 21, 3, 47, 36, 3, 23, 45, 40, 33, 51, 37, 3, 55, 65, 3, 20, 40, 66, 25, 45, 21, 6, 2], [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0]],
  ["Schön, dass du da bist – möchtest du „Tee“?", [1, 27, 57, 37, 5, 20, 43, 25, 3, 20, 55, 3, 20, 50, 3, 18, 45, 25, 19, 15, 36, 49, 29, 19, 64, 25, 19, 3, 20, 55, 11, 19, 51, 11, 7, 2], [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0]],
  ["Straßenbahnhaltestelle", [1, 27, 19, 40, 50, 25, 64, 37, 18, 50, 37, 31, 43, 39, 19, 64, 27, 19, 44, 39, 64, 2], [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Wie geht’s? Mir geht es gut, danke.", [1, 24, 53, 3, 22, 51, 33, 7, 36, 53, 65, 3, 22, 51, 19, 3, 44, 25, 3, 22, 55, 19, 5, 20, 43, 38, 21, 64, 6, 2], [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0]],
]

test("German text becomes the tokens of the published Python version", () => {
  expect(REFERENCE.length).toBeGreaterThan(4)
  for (const [text, ids, stress] of REFERENCE) expect(parts(text).map((p) => [p.ids, p.stress])).toEqual([[ids, stress]])
})

/** Output of the JavaScript port by Martin Rauscher, which this code replaces. Most of these words are not in the dictionary. */
const PORT: [text: string, sounds: string][] = [
  ["Flumbelgrotz", "f l ˈʊ m b ə l ɡ ʁ ˌɔ ts"],
  ["Der Trölfé knurpst.", "d eː ɐ <sp> t ʁ ˈœ l f ə <sp> k n ˈʊ ʁ p s t ."],
  ["Das 数 ist da.", "d a s <sp> ɪ s t <sp> d aː ."],
  ["Er ist da, wo sie ist.", "eː ɐ <sp> ɪ s t <sp> d aː , v ˈoː <sp> z iː <sp> ˈɪ s t ."],
  ["Am Weg ist er weg.", "a m <sp> v ˈeː k <sp> ɪ s t <sp> eː ɐ <sp> v ˈɛ k ."],
  ["OpenAI's App", "ˈoː p ə n eː ˌaɪ s <sp> ˈɛ p"],
  ["Gibt's Zwumpf's Hund?", "ɡ ˈiː p t s <sp> ts v ˈʊ m pf s <sp> h ˈʊ n t ?"],
  ["Die USA, kurz ZDF", "d iː <sp> uː ɛ s ˈaː , k ˈʊ ʁ ts <sp> ts ˈɛ t d ˌeː ˌɛ f"],
  ["Waldmeisterbrausetablettendosen", "v ˈa l t m aɪ s t ɐ b ʁ aʊ z ə t a b l ˌɛ t ə n d ˌoː z ə n"],
  ["Er hat ChatGPT und Knorzelbärchen.", "eː ɐ <sp> h a t <sp> tʃ ˈɛ t dʒ iː p iː t ˌiː <sp> ʊ n t <sp> k n ˈɔ ʁ ts ə l b ˌɛː ɐ ç ə n ."],
]
test("words without an entry sound as in the version before", () => {
  for (const [text, sounds] of PORT) expect([text, spoken(text)]).toEqual([text, `<bos> ${sounds} <eos>`])
  // The version before failed on a text that starts with the end of a sentence.
  expect(spoken("… und dann?")).toBe("<bos> … ʊ n t <sp> d ˈa n ? <eos>")
  expect(parts("?!")).toEqual([])
})

test("words of the lessons that the dictionary gets wrong are corrected", () => {
  expect(spoken("Café")).toBe("<bos> k a f ˈeː <eos>")
  expect(spoken("Toilette")).toBe("<bos> t o a l ˈɛ t ə <eos>")
})

test("every German card and line fits the model without unknown sounds", () => {
  for (const p of phrases)
    for (const { ids } of parts(meaning(p, "de"))) {
      expect(ids.every(Number.isInteger)).toBe(true)
      expect(ids.length).toBeLessThanOrEqual(512)
    }
})

test("a long text is split between sentences and loses nothing", () => {
  const sentence = "Wir treffen uns morgen um acht Uhr vor dem Bahnhof."
  const sounds = (list: ReturnType<typeof parts>) => list.flatMap((p) => p.symbols.filter((s) => !/^<|^[.]$/.test(s)))
  const long = parts(Array(20).fill(sentence).join(" "))
  expect(long.length).toBeGreaterThan(1)
  for (const { ids, symbols } of long) {
    expect(ids.length).toBeLessThanOrEqual(200)
    expect(symbols.at(-2)).toBe(".")
  }
  expect(sounds(long)).toEqual(Array(20).fill(sounds(parts(sentence))).flat())
  expect(symbols).toHaveLength(73)
})

test("a word gets a full stop, and weak sounds at the edges of a sentence are said twice", () => {
  const read = (text: string, softR = true) => {
    const [part] = parts(text).map((tokens) => clear(tokens, softR))
    expect(part.ids).toEqual(part.symbols.map((symbol) => symbols.indexOf(symbol)))
    expect(part.stress).toHaveLength(part.ids.length)
    return [part.symbols.slice(1, -1).join(" "), part.pace] as const
  }
  expect(read("Rubel")).toEqual(["ʁ ʁ uː b ə l l .", 1.13])
  expect(read("Rubel", false)).toEqual(["ʁ uː b ə l l .", 1.13])
  // A text with an end mark keeps its pace.
  expect(read("Rubel!")).toEqual(["ʁ ʁ uː b ə l l !", 1])
  expect(read("Brot, Rubel.")).toEqual(["b ʁ oː t , ʁ ʁ uː b ə l l .", 1])
  // Only at the edges, and only an L after an unstressed E. The full stop stretches just the last of two words.
  expect(read("Rubel sammeln")[0]).toBe("ʁ ʁ uː b ə l <sp> z a m ə l n .")
  expect(read("roter Müll")).toEqual(["ʁ ʁ oː t ɐ <sp> m ʏ l .", 1.065])
})

test("a clip keeps its speech, loses clicks and noise, and its soft edges get louder", () => {
  const rate = 24000
  const ms = (n: number) => (n * rate) / 1000
  /** A click, noise, a soft and a loud tone, a soft tone, noise and a click, as the model returns them. */
  const clip = (before: number, after: number) => {
    const levels = [0.0001, 0.015, 0.5, 0.015, 0.0001]
    const lengths = [before, 100, 300, 100, after]
    const samples = Float32Array.from(
      lengths.flatMap((length, part) => Array.from({ length: ms(length) }, (_, i) => levels[part] * Math.sin((2 * Math.PI * 200 * i) / rate))),
    )
    for (let i = 0; i < ms(5); i++) samples[i] = samples[samples.length - 1 - i] = 0.02
    return samples
  }
  const peak = (samples: Float32Array, from: number, to: number) => samples.slice(ms(from), ms(to)).reduce((top, v) => Math.max(top, Math.abs(v)), 0)
  // Little silence around the speech: it grows to 150 ms. Enough silence: the length stays.
  for (const [before, after, start, length] of [[60, 40, 150, 800], [400, 300, 400, 1200]]) {
    const out = softened(clip(before, after), rate)
    expect(out.length).toBe(ms(length))
    // Silence up to the fade, then the soft tone at more than twice its level, from its first moment on.
    expect(peak(out, 0, start - 41)).toBe(0)
    expect(peak(out, start - 41, start - 1)).toBeLessThan(0.001)
    expect(peak(out, start + 5, start + 90)).toBeGreaterThan(0.045)
    expect(peak(out, start + 5, start + 90)).toBeLessThan(0.1)
    expect(peak(out, start + 110, start + 390)).toBeCloseTo(0.5, 3)
    expect(peak(out, start + 410, start + 495)).toBeGreaterThan(0.03)
    expect(peak(out, start + 541, length)).toBe(0)
  }
  expect(softened(new Float32Array(ms(200)), rate).every((v) => v === 0)).toBe(true)
})

test("the melody moves as a whole and swings wider around its middle", () => {
  const curve = Float32Array.of(100, 200, 400, 60)
  const voicing = Float32Array.of(0.9, 0.9, 0.9, 0.1)
  const rounded = (values: Float32Array) => [...values].map(Math.round)
  expect(rounded(melody(curve, voicing, 12, 1))).toEqual([200, 400, 600, 120])
  // The middle of the voiced part is 200 Hz. At half the range everything comes closer to it.
  expect(rounded(melody(curve, voicing, 0, 0.5))).toEqual([141, 200, 283, 110])
  expect(rounded(melody(curve, voicing, 0, 1.5))).toEqual([71, 200, 566, 50])
  expect(melody(curve, new Float32Array(4), 12, 2)).toBe(curve)
})

test("a mood gives the German voice its emotion, and the seed a little more or less of it", () => {
  const [happy, sad] = [2, 3]
  for (const teacher of ["f", "m"] as const) {
    const felt = (mood: Mood) => Array.from({ length: 101 }, (_, i) => styled(teacher, tones[mood].joy, i / 100))
    for (const mood of ["happy", "surprised", "encouraging"] as const) expect(new Set(felt(mood).map((style) => style.emotion))).toEqual(new Set([happy]))
    for (const mood of ["sad", "thoughtful"] as const) expect(new Set(felt(mood).map((style) => style.emotion))).toEqual(new Set([sad]))
    for (const mood of moods) {
      const strengths = felt(mood).map((style) => style.strength)
      expect(Math.max(...strengths) - Math.min(...strengths)).toBeGreaterThan(0.14)
      // Stronger sadness made Marie harder to understand.
      expect(Math.max(...strengths)).toBeLessThanOrEqual(0.65 + 1e-9)
    }
    // A single word and a plain sentence stay close to the plain voice.
    for (const { strength } of felt("neutral")) expect(strength).toBeLessThanOrEqual(0.15 + 1e-9)
  }
  expect(styled("f", 0, 0.5)).toMatchObject({ strength: 0, pace: 1 })
})
