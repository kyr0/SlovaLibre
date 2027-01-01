/**
 * Build public/dictionary/de.dict or en.dict from WikDict databases (CC BY-SA 3.0, from Wiktionary).
 * Usage: bun scripts/dictionary/wikdict.ts de <de-ru.sqlite3> <en-ru.sqlite3>
 *        bun scripts/dictionary/wikdict.ts en <en-ru.sqlite3> <de-ru.sqlite3>
 * Each line of the gzipped file holds the meaning of one word in every language that explains the course, in the order of `from` in
 * src/courses/chosen.ts, and all its forms. The most useful words come first. WikDict names the Russian meanings, and through-russian.ts
 * finds the English and the German ones.
 */
import "../bun-version"
import { entriesIn, type Entry } from "./entries"
import { throughRussian } from "./through-russian"

const [language, file, second] = Bun.argv.slice(2)
if ((language !== "de" && language !== "en") || !file || !second) throw new Error("Pass de, de-ru.sqlite3 and en-ru.sqlite3, or en, en-ru.sqlite3 and de-ru.sqlite3")
const { forms } = (await import(`./forms-${language}`)) as { forms: Record<string, (word: string) => string[]> }
const { target } = (await import(`../../src/courses/${language}/target`)) as typeof import("../../src/courses/de/target")
/** Rare words would triple the download. */
const limit = 24_000
const entries = entriesIn(file).filter((entry) => !entry.word.includes(" "))
const best = (entry: Entry) => {
  const [first, ...others] = [...entry.meanings].sort((a, b) => b[1] - a[1]).map(([meaning]) => meaning)
  // The second word explains the first one only if both belong to the same sense.
  const second = others.find((meaning) => entry.senses.some((sense) => sense.includes(first!) && sense.includes(meaning)))
  const pair = second ? `${first}, ${second}` : first!
  return pair.length <= 24 ? pair : first!.slice(0, 40)
}
const useful = entries.sort((a, b) => b.importance - a.importance).slice(0, limit)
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
const other = await throughRussian(language, second)
const lines = [...grouped].map(([entry, list]) => [...(language === "de" ? [other(entry), best(entry)] : [best(entry), other(entry)]), list.join(" ")].join("\t"))
const packed = Bun.gzipSync(lines.join("\n"), { level: 9 })
await Bun.write(`public/dictionary/${language}.dict`, packed)
console.log(new Date().toISOString(), "INFO dictionary", `words=${lines.length} forms=${owner.size} bytes=${packed.length}`)
