// GPL-3.0-only. Written anew after engine.py and sentence.py of dizione (Apache-2.0), see vendor/kartoffel/NOTICE.txt.
import network from "../../../vendor/kartoffel/g2p.json"
import caseTable from "../../../vendor/kartoffel/tables/case_lexicon.txt" with { type: "text" }
import exceptionTable from "../../../vendor/kartoffel/tables/exceptions.txt" with { type: "text" }
import functionTable from "../../../vendor/kartoffel/tables/function_words.txt" with { type: "text" }
import letterTable from "../../../vendor/kartoffel/tables/letters.txt" with { type: "text" }
import { dictionary } from "./dictionary"
import { guesser, type Weights } from "./network"
import { reader } from "./normalize"
import { parts, type Unit } from "./parts"
import { parsePhones, settled } from "./phones"
import { rows } from "./tables"
import { derive } from "./words"

const pronunciations = (table: string) => new Map(rows(table).map(([word, sounds]) => [word, settled(parsePhones(sounds))]))
/** Words of the lessons that the dictionary has without stress, or that the network guesses wrong. */
const corrections = `
below  b eː l ˈoː f
belowa  b eː l ˈoː v a
café  k a f ˈeː
cafés  k a f ˈeː s
iwanow  i v ˈaː n ɔ f
rausbringen  ʁ ˈaʊ s b ʁ ˌɪ ŋ ə n
toilette  t o a l ˈɛ t ə
toiletten  t o a l ˈɛ t ə n
ui  ˈʊ ɪ
weichheit  v ˈaɪ ç h aɪ t`
const exceptions = pronunciations(exceptionTable + corrections)
const letters = pronunciations(letterTable)
/** Nouns that sound different from the same word in small letters, for example "der Weg" and "weg". */
const nouns = pronunciations(caseTable)
/** Articles, prepositions and the like have no stress. Some verbs get one at the end of a clause. */
const functionWords = new Map(
  rows(functionTable).map(([word, , weak, final = weak]) => [word, { weak: parsePhones(weak), final: parsePhones(final) }]),
)

/** `weights` is the published g2p.npz. Its tensors are not compressed, and its checksum is known, so their positions are too. */
export function germanFrontend(lexicon: string, weights: ArrayBuffer) {
  const tensors: Weights = {}
  for (const [name, { shape, offset }] of Object.entries(network.tensors))
    tensors[name] = new Float32Array(weights.slice(offset, offset + 4 * shape.reduce((a, b) => a * b, 1)))
  const guess = guesser(network.settings, tensors)
  const find = dictionary(lexicon)

  function known(word: string) {
    const entry = exceptions.get(word) ?? find(word)
    return typeof entry === "string" ? parsePhones(entry) : entry
  }
  const spell = (word: string) => settled([...word].flatMap((letter) => letters.get(letter) ?? []))
  function pronounce(word: string) {
    let phones = known(word) ?? derive(word, known)
    if (!phones && word.endsWith("'s")) {
      const base = word.slice(0, -2)
      const stem = known(base) ?? derive(base, known)
      if (stem) phones = [...stem, ["s", 0]]
    }
    phones ??= guess(word)
    return phones.length ? settled(phones) : spell(word)
  }

  const read = reader((word) => exceptions.has(word) || functionWords.has(word) || find(word) !== undefined)
  /** Tokens for the voice model. A long text comes in parts, because the model takes 512 tokens at most. */
  return (text: string) => {
    const units: Unit[] = []
    for (const clause of read(text)) {
      if (typeof clause === "string") {
        units.push(clause)
        continue
      }
      const words = clause.map(({ word, spelled }, i) => {
        const small = word.toLowerCase()
        const weak = functionWords.get(small)
        if (spelled && !exceptions.has(small)) return { phones: spell(small) }
        if (i && nouns.has(word)) return { phones: nouns.get(word)! }
        if (!weak || exceptions.has(small)) return { phones: pronounce(small) }
        return { phones: weak.weak, final: weak.final }
      })
      const spoken = words.filter(({ phones }) => phones.length)
      units.push(...spoken.map(({ phones, final }, i) => (final && i === spoken.length - 1 ? final : phones)))
    }
    return parts(units)
  }
}
