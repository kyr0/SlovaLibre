/**
 * Build public/dictionary/ru.dict from the OpenRussian CSV files (CC BY-SA 4.0).
 * Usage: bun scripts/dictionary/openrussian.ts <folder with nouns.csv, verbs.csv, adjectives.csv and others.csv>
 * Each line of the gzipped file holds: English, German and all forms of one word, most useful words first.
 */
import "../bun-version"

const folder = Bun.argv[2]
if (!folder) throw new Error("Pass the folder with the OpenRussian CSV files")
// The files list words by frequency. Rare words would triple the download.
const limits = { others: 5000, adjectives: 5000, verbs: 7000, nouns: 10000 }
const labels = new Set(["gender", "partner", "animate", "indeclinable", "sg_only", "pl_only", "aspect"])

const plain = (form: string) =>
  form
    .normalize("NFC")
    .replace(/['*()]/g, "")
    .replaceAll("\u0301", "")
    .replaceAll("ё", "е")
    .trim()
    .toLowerCase()
/** The first meaning, with a second word if both stay short. */
function short(text: string) {
  const senses = text
    .replace(/\([^)]*\)|\[[^\]]*\]|[*"]/g, "")
    .split(";")
    .map((sense) => sense.split(",").map((word) => word.replace(/\s+/g, " ").trim()).filter(Boolean))
    .find((sense) => sense.length)
  if (!senses) return ""
  const pair = senses.slice(0, 2).join(", ")
  return pair.length <= 20 ? pair : senses[0].slice(0, 40)
}

type Entry = { rank: number; en: string; de: string; bare: string; forms: string[] }
const entries: Entry[] = []
for (const [name, limit] of Object.entries(limits)) {
  const [head, ...rows] = (await Bun.file(`${folder}/${name}.csv`).text()).split("\n")
  const columns = head.split("\t")
  let count = 0
  for (const [index, row] of rows.entries()) {
    const cells = row.split("\t")
    const [bare, , en = "", de = ""] = cells
    const meaning = { en: short(en), de: short(de) }
    if (!bare || (!meaning.en && !meaning.de)) continue
    if (++count > limit) break
    const forms = cells
      .filter((_, i) => i > 3 && !labels.has(columns[i]))
      .flatMap((cell) => cell.split(/[,;/]/))
      .map(plain)
    entries.push({
      // Particles, prepositions and pronouns are more frequent than any noun with the same spelling.
      rank: name === "others" ? index / 10 : index,
      ...meaning,
      bare: plain(bare),
      forms: forms.filter((form) => /^[а-я-]+$/.test(form)),
    })
  }
}
// One meaning per spelling: the more frequent word wins, and a base form counts for more than an inflected one.
const best = new Map<string, { score: number; entry: Entry }>()
for (const entry of entries)
  for (const form of new Set([entry.bare, ...entry.forms])) {
    const score = entry.rank * (form === entry.bare ? 0.3 : 1)
    const current = best.get(form)
    if (!current || score < current.score) best.set(form, { score, entry })
  }
const grouped = new Map<Entry, string[]>()
for (const [form, { entry }] of best) grouped.set(entry, [...(grouped.get(entry) ?? []), form])
const lines = [...grouped].map(([entry, forms]) => [entry.en, entry.de, forms.join(" ")].join("\t"))
const packed = Bun.gzipSync(lines.join("\n"), { level: 9 })
await Bun.write("public/dictionary/ru.dict", packed)
console.log(new Date().toISOString(), "INFO dictionary", `words=${lines.length} forms=${best.size} bytes=${packed.length}`)
