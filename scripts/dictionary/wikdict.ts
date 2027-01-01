/**
 * Build public/dictionary/de.dict or en.dict from a WikDict database (CC BY-SA 3.0, from Wiktionary).
 * Usage: bun scripts/dictionary/wikdict.ts <de|en> <de-ru.sqlite3 or en-ru.sqlite3>
 * Each line of the gzipped file holds the Russian meaning and all forms of one word, most useful words first.
 */
import "../bun-version"
import { Database } from "bun:sqlite"

const [language, file] = Bun.argv.slice(2)
if ((language !== "de" && language !== "en") || !file) throw new Error("Pass de or en and the WikDict database")
const { forms } = (await import(`./forms-${language}`)) as { forms: Record<string, (word: string) => string[]> }
const { target } = (await import(`../../src/courses/${language}/target`)) as typeof import("../../src/courses/de/target")
/** Rare words would triple the download. */
const limit = 24_000
const kinds: Record<string, string> = { Verb: "verb", Substantiv: "noun", Noun: "noun", Adjektiv: "adjective", Adjective: "adjective", Proper_noun: "name", Eigenname: "name" }

type Row = { lexentry: string; word: string; translations: string; score: number; importance: number }
const rows = new Database(file, { readonly: true })
  .query<Row, []>("select lexentry, written_rep as word, trans_list as translations, score, importance from translation where is_good and lexentry is not null")
  .all()
const clean = (text: string) => text.replace(/\[\[|\]\]/g, "").replaceAll("\u0301", "").replace(/\([^)]*\)/g, "").replace(/\s+/g, " ").trim()

type Entry = { word: string; kind: string; importance: number; meanings: Map<string, number>; senses: string[][] }
const entries = new Map<string, Entry>()
for (const { lexentry, word, translations, score, importance } of rows) {
  if (!/^[\p{L}'-]+$/u.test(word) || word.length < 2 && !/^[aI]$/.test(word)) continue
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
const best = (entry: Entry) => {
  const [first, ...others] = [...entry.meanings].sort((a, b) => b[1] - a[1]).map(([meaning]) => meaning)
  // The second word explains the first one only if both belong to the same sense.
  const second = others.find((meaning) => entry.senses.some((sense) => sense.includes(first!) && sense.includes(meaning)))
  const pair = second ? `${first}, ${second}` : first!
  return pair.length <= 24 ? pair : first!.slice(0, 40)
}
const useful = [...entries.values()].filter((entry) => entry.meanings.size).sort((a, b) => b.importance - a.importance).slice(0, limit)
// One meaning per spelling: a base form counts for more than an inflected one, then the more important word wins.
const owner = new Map<string, { score: number; entry: Entry }>()
for (const [rank, entry] of useful.entries()) {
  const base = target.loose(entry.word)
  for (const form of new Set([base, ...(forms[entry.kind]?.(entry.word) ?? []).map(target.loose)])) {
    const score = (rank + 50) * (form === base ? 0.05 : 1)
    const current = owner.get(form)
    if (!current || score < current.score) owner.set(form, { score, entry })
  }
}
const grouped = new Map<Entry, string[]>()
for (const [form, { entry }] of owner) grouped.set(entry, [...(grouped.get(entry) ?? []), form])
const lines = [...grouped].map(([entry, list]) => best(entry) + "\t" + list.join(" "))
const packed = Bun.gzipSync(lines.join("\n"), { level: 9 })
await Bun.write(`public/dictionary/${language}.dict`, packed)
console.log(new Date().toISOString(), "INFO dictionary", `words=${lines.length} forms=${owner.size} bytes=${packed.length}`)
