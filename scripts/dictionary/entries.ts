import { Database } from "bun:sqlite"

export type Entry = { word: string; kind: string; importance: number; meanings: Map<string, number>; senses: string[][] }
type Row = { lexentry: string; word: string; translations: string; score: number; importance: number }
const kinds: Record<string, string> = { Verb: "verb", Substantiv: "noun", Noun: "noun", Adjektiv: "adjective", Adjective: "adjective", Proper_noun: "name", Eigenname: "name" }
const clean = (text: string) => text.replace(/\[\[|\]\]/g, "").replaceAll("\u0301", "").replace(/\([^)]*\)/g, "").replace(/\s+/g, " ").trim()

/** The words of a WikDict database that translates into Russian, each with its weighted Russian meanings. */
export function entriesIn(file: string) {
  const rows = new Database(file, { readonly: true })
    .query<Row, []>("select lexentry, written_rep as word, trans_list as translations, score, importance from translation where is_good and lexentry is not null")
    .all()
  const entries = new Map<string, Entry>()
  for (const { lexentry, word, translations, score, importance } of rows) {
    if (!/^[\p{Script=Latin}' -]+$/u.test(word) || word.length < 2 && !/^[aI]$/.test(word)) continue
    const kind = kinds[lexentry.split("__")[1] ?? ""] ?? "other"
    const key = word + "|" + kind
    let entry = entries.get(key)
    if (!entry) entries.set(key, (entry = { word, kind, importance: 0, meanings: new Map(), senses: [] }))
    entry.importance = Math.max(entry.importance, importance)
    // The first translation of a sense is the best one, and a word that translates several senses is the usual one.
    const sense = translations.split("|").map(clean).filter((meaning) => /^[а-яё][а-яё -]*$/iu.test(meaning))
    entry.senses.push(sense)
    for (const [i, meaning] of sense.entries()) {
      entry.meanings.set(meaning, (entry.meanings.get(meaning) ?? 0) + (score + 20) / (i + 1))
    }
  }
  return [...entries.values()].filter((entry) => entry.meanings.size)
}
