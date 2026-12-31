// GPL-3.0-only
import type { Tokens } from "./parts"
import { marks, symbols as alphabet } from "./phones"

/** The full stop makes a single word this much longer. */
const stretch = 0.13

/**
 * Make up for sounds that the voices nearly drop at the edges of a sentence. `softR` is for a voice with a weak R.
 * VERIFIED: A speech recognizer heard Masha's "Rubel" as "Hube". With the R twice it understood 10 instead of 6 of 11
 * words with that sound. With the L twice it understood the three words on "-el" that it had missed in both voices.
 * Other sounds, and Maxim's R, got worse that way.
 * A text without an end mark gets a full stop, or the last word ends 100 ms early, as if the sentence went on. `pace`
 * takes back that the last word also gets longer.
 */
export function clear({ symbols, ids, stress }: Tokens, softR: boolean): Tokens & { pace: number } {
  const border = (i: number) => /^<[be]os>$/.test(symbols[i]) || marks.includes(symbols[i])
  const twice = (i: number) =>
    (softR && symbols[i] === "ʁ" && border(i - 1)) || (symbols[i] === "l" && symbols[i - 1] === "ə" && border(i + 1))
  const order = symbols.flatMap((_, i) => (twice(i) ? [i, i] : [i]))
  const result = { symbols: order.map((i) => symbols[i]), ids: order.map((i) => ids[i]), stress: order.map((i) => stress[i]) }
  if (border(symbols.length - 2)) return { ...result, pace: 1 }
  result.symbols.splice(-1, 0, ".")
  result.ids.splice(-1, 0, alphabet.indexOf("."))
  result.stress.splice(-1, 0, 0)
  return { ...result, pace: 1 + stretch / symbols.join(" ").split("<sp>").length }
}
