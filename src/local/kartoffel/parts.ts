// GPL-3.0-only
import { marks, symbols, type Phone } from "./phones"

/** A punctuation mark or a spoken word. */
export type Unit = string | Phone[]
export type Tokens = { symbols: string[]; ids: number[]; stress: number[] }

const place = new Map(symbols.map((symbol, i) => [symbol, i]))

/** What the voice model reads: a space between two words, none beside punctuation, and no mark twice in a row. */
export function tokens(units: Unit[]): Tokens {
  const out: Phone[] = [["<bos>", 0]]
  units.forEach((unit, i) => {
    const before = units[i - 1]
    if (typeof unit !== "string") out.push(...(Array.isArray(before) ? [["<sp>", 0] as const] : []), ...unit)
    else if (unit !== before) out.push([unit, 0])
  })
  out.push(["<eos>", 0])
  const names = out.map(([symbol]) => symbol)
  return { symbols: names, ids: names.map((symbol) => place.get(symbol)!), stress: out.map(([, stress]) => stress) }
}

const size = (units: Unit[]) => tokens(units).ids.length
const speaks = (units: Unit[]) => units.some((unit) => typeof unit !== "string")
const ends = (unit?: Unit) => typeof unit === "string" && ".?!…".includes(unit)
const closes = (unit?: Unit) => typeof unit === "string" && "\"')".includes(unit)
const pauses = (unit: Unit) => typeof unit === "string" && marks.includes(unit) && !"\"'()".includes(unit)

/** Further end marks and closing quotes stay with their sentence. Marks without words go to the next one. */
function sentences(units: Unit[]) {
  const out: Unit[][] = []
  let sentence: Unit[] = []
  let ended = false
  units.forEach((unit, i) => {
    sentence.push(unit)
    ended ||= ends(unit)
    if (!ended || ends(units[i + 1]) || closes(units[i + 1])) return
    ended = false
    if (!speaks(sentence)) return
    out.push(sentence)
    sentence = []
  })
  return speaks(sentence) ? [...out, sentence] : out
}

/** Cut a sentence that is too long, if possible after a comma or the like, but not within the first eight units. */
function cut(units: Unit[], limit: number): Unit[][] {
  if (size(units) <= limit) return [units]
  let end = 1
  while (size(units.slice(0, end + 1)) <= limit) end++
  let pause = end
  while (pause >= 8 && !pauses(units[pause - 1])) pause--
  const at = pause >= 8 ? pause : end
  return [units.slice(0, at), ...cut(units.slice(at), limit)].filter(speaks)
}

/** Parts of at most `limit` tokens. Short sentences share a part. */
export function parts(units: Unit[], limit = 200) {
  const out: Unit[][] = []
  for (const piece of sentences(units).flatMap((sentence) => cut(sentence, limit))) {
    const last = out.at(-1)
    if (last && size([...last, ...piece]) <= limit) last.push(...piece)
    else out.push([...piece])
  }
  return out.map(tokens)
}
