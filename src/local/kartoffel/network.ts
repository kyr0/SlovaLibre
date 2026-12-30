// GPL-3.0-only. Written anew after g2p.py of dizione (Apache-2.0), see vendor/kartoffel/NOTICE.txt.
import { isVowel, parsePhones, type Phone } from "./phones"

export type Settings = { convs: number; kernel: number; layers: number; slots: number; letters: string; symbols: string[] }
export type Weights = Record<string, Float32Array>
type Row = Float32Array

/** Multiply a row with a weight matrix and add the bias. Nearly all the time goes here, so these are plain loops. */
function linear(row: Row, weight: Row, bias: Row) {
  const out = new Float32Array(bias.length)
  let at = 0
  for (let o = 0; o < out.length; o++) {
    let sum = bias[o]
    for (let i = 0; i < row.length; i++) sum += row[i] * weight[at++]
    out[o] = sum
  }
  return out
}

function normalized(row: Row, weight: Row, bias: Row) {
  const mean = row.reduce((sum, v) => sum + v, 0) / row.length
  const variance = row.reduce((sum, v) => sum + (v - mean) ** 2, 0) / row.length
  return row.map((v, i) => ((v - mean) / Math.sqrt(variance + 1e-5)) * weight[i] + bias[i])
}

const sigmoid = (x: number) => 1 / (1 + Math.exp(-x))

/** Guesses the sounds of a word that no rule covers: convolutions and two-way GRU layers over its letters, read out with CTC. */
export function guesser(settings: Settings, w: Weights) {
  const { convs, kernel, layers, slots } = settings
  const letters = new Map([...settings.letters].map((letter, i) => [letter, i + 1]))
  const width = w.slot.length / slots

  /** Each output looks at a letter position and its neighbours. */
  function convolve(rows: Row[], block: number) {
    const near = rows.map((row) => normalized(row, w[`norms__${block}__weight`], w[`norms__${block}__bias`]))
    return rows.map((row, t) => {
      const window = Float32Array.from({ length: width * kernel }, (_, i) => near[t + (i % kernel) - (kernel >> 1)]?.[Math.floor(i / kernel)] ?? 0)
      const change = linear(window, w[`convs__${block}__weight`], w[`convs__${block}__bias`])
      return row.map((v, i) => v + Math.max(0, change[i]))
    })
  }
  /** One direction of a recurrent layer, in reading order of `rows`. */
  function recur(rows: Row[], layer: string) {
    let state: Row = new Float32Array(w["gru__bias_hh_" + layer].length / 3)
    const size = state.length
    return rows.map((row) => {
      const input = linear(row, w["gru__weight_ih_" + layer], w["gru__bias_ih_" + layer])
      const memory = linear(state, w["gru__weight_hh_" + layer], w["gru__bias_hh_" + layer])
      state = state.map((old, i) => {
        const reset = sigmoid(input[i] + memory[i])
        const keep = sigmoid(input[size + i] + memory[size + i])
        return (1 - keep) * Math.tanh(input[2 * size + i] + reset * memory[2 * size + i]) + keep * old
      })
      return state
    })
  }

  return (word: string): Phone[] => {
    // Letters with foreign accents lose them: é becomes e. The German umlauts have their own weights.
    const known = [...word.normalize("NFC")].flatMap((c) => (letters.has(c) ? [c] : [...c.normalize("NFKD")].filter((part) => letters.has(part))))
    const spelled = known.join("").replace(/^'+|'+$/g, "")
    let rows = [...spelled].flatMap((letter) =>
      Array.from({ length: slots }, (_, slot) =>
        w.slot.slice(slot * width, (slot + 1) * width).map((v, i) => v + w.embed__weight[letters.get(letter)! * width + i]),
      ),
    )
    for (let block = 0; block < convs; block++) rows = convolve(rows, block)
    for (let layer = 0; layer < layers; layer++) {
      const forward = recur(rows, "l" + layer)
      const backward = recur(rows.toReversed(), `l${layer}_reverse`).reverse()
      rows = forward.map((row, t) => Float32Array.of(...row, ...backward[t]))
    }
    const best = rows.map((row) => {
      const scores = linear(row, w.out__weight, w.out__bias)
      return scores.indexOf(Math.max(...scores))
    })
    // Label 0 is a blank. The same label twice in a row is one sound.
    const heard = best.filter((label, t) => label && label !== best[t - 1]).map((label) => settings.symbols[label - 1])
    return heard.flatMap(parsePhones).map(([sound, stress]) => [sound, isVowel(sound) ? stress : 0])
  }
}
