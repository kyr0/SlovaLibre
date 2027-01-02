import type { Native } from "../languages"
import { meaning as meaningOf, notes } from "../i18n"
import { glossary, meaningIn, plain } from "./content"
import { meaning } from "./dictionary"

/** `inLines` names what a word means in a line, `others` are all meanings but the usual one. */
type Sense = { usual: string; inLines: Map<string, string[]>; others: string[] }
const senses = new Map<Native, Map<string, Sense>>()
function sensesIn(lang: Native) {
  let found = senses.get(lang)
  if (!found) {
    found = new Map(
      Object.entries(notes(lang).senses).map(([word, [usual, special = {}]]) => {
        const inLines = new Map(Object.entries(special).flatMap(([meaning, lines]) => lines.split(" ").map((line) => [line, meaning.split(";")] as const)))
        return [word, { usual, inLines, others: Object.keys(special).flatMap((meaning) => meaning.split(";")) }]
      }),
    )
    senses.set(lang, found)
  }
  return found
}

/** `words` holds translations of single forms, which a dictionary only lists by their base form. */
type Hint = { line?: string; sentence?: string; words?: Map<string, string> }
// A 1:1 translation shows one meaning. Dictionaries list the most common one first.
const separator = /[,;] | oder | or /
const closing = /^[,.!?…:;»)]+/

/**
 * Split a text of the course into words with one meaning each. In a lesson `line` the meaning is written for it.
 * Elsewhere the translated `sentence` picks one of the known meanings, else the usual one applies.
 * `missing` names a word that has neither a card nor a written meaning.
 * Punctuation stays with its word.
 */
export function annotate(text: string, lang: Native, hint: Hint = {}) {
  const parts = glossary(text)
  const { idioms } = notes(lang)
  const senses = sensesIn(lang)
  const seen = new Map<string, number>()
  const out: { text: string; note?: string; missing?: string }[] = []
  for (let i = 0; i < parts.length; i++) {
    const { text, word, card } = parts[i]
    const last = out.at(-1)
    if (!word) {
      const end = last?.note ? (text.match(closing)?.[0] ?? "") : ""
      if (last) last.text += end
      if (text.length > end.length) out.push({ text: text.slice(end.length) })
      continue
    }
    const key = plain(text)
    const idiom = parts[i + 1]?.text === " " && parts[i + 2]?.word && idioms[key + " " + plain(parts[i + 2].text)]
    if (idiom) {
      // "Что такое?" asks what is wrong. "Что такое борщ?" asks for an explanation.
      const longer = parts[i + 3]?.text === " " && parts[i + 4]?.word ? idioms[key + " " + plain(parts[i + 2].text) + " …"] : undefined
      out.push({ text: text + " " + parts[i + 2].text, note: longer ?? idiom })
      i += 2
      continue
    }
    const sense = senses.get(key)
    const nth = seen.get(key) ?? 0
    seen.set(key, nth + 1)
    const written = sense?.inLines.get(hint.line ?? "") ?? (hint.line?.startsWith("a0-") ? sense?.inLines.get("a0") : undefined)
    const listed = (card ? meaningOf(card, lang) : meaning(text, lang))?.split(separator) ?? []
    // A word with written meanings already has the right one for every line of a dialogue.
    const sentence = sense && hint.line && !hint.line.startsWith("a0-") ? undefined : hint.sentence
    const note =
      (hint.line && written && (written[nth] ?? written[0])) ||
      (sentence && meaningIn(sentence, [...listed, ...(sense ? [...sense.usual.split(";"), ...sense.others] : [])])) ||
      (sense?.usual ?? (card ? undefined : hint.words?.get(key)) ?? listed[0])
    out.push({ text, note, missing: card || sense ? undefined : key })
  }
  return out
}
