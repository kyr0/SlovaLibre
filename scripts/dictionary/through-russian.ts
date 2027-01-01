import english from "../../src/courses/de/told/en"
import german from "../../src/courses/en/told/de"
import { target as de } from "../../src/courses/de/target"
import { target as en } from "../../src/courses/en/target"
import { english as englishByHand } from "./english-words"
import { entriesIn, type Entry } from "./entries"
import { german as germanByHand } from "./german-words"

/**
 * What a German word means in English, and an English one in German. The courses themselves know most of the usual words, and a list names
 * others. The rest is found through Russian: an English word that shares the Russian meanings of a German one usually means the same.
 * VERIFIED: Without what people wrote for that word, this way gave 733 meanings for 926 English words with a card, and 635 of them
 * matched the card. For German it gave 678 of 769, and 599 matched. Most of the others were near, such as "zornig" for "angry".
 * Below the limit more of them were wrong, so those words stay without a meaning.
 */
const limit = 1
const plain = (text: string) => text.toLowerCase().replaceAll("ё", "е")
const length = (entry: Entry) => Math.hypot(...entry.meanings.values())
const russian = /\p{Script=Cyrillic}/u
const article = /^(?:to|the|an?|der|die|das|sich) /i
const single = (text: string) =>
  text.split(/[,;/]/).map((part) => part.replace(/\([^)]*\)/g, "").replace(article, "").replace(/[!?.]/g, "").trim())
    // The dictionary of the Russian course has Russian words among some meanings.
    .filter((part) => part && !russian.test(part))
/** The texts of a course also hold its explanations, which start from Russian. */
const cards = (texts: Record<string, string>) => Object.entries(texts).filter(([key]) => !key.includes("#") && !russian.test(key)).map(([key, text]) => [key.replace(article, ""), text] as const)
const languages = {
  de: { target: de, own: cards(english), others: cards(german), byHand: englishByHand },
  en: { target: en, own: cards(german), others: cards(english), byHand: germanByHand },
}

/** `database` translates the other one of the two languages into Russian. */
export async function throughRussian(language: "de" | "en", database: string) {
  const { target, byHand, ...lists } = languages[language]
  const own = new Map(lists.own)
  const sharing = new Map<string, Entry[]>()
  for (const entry of entriesIn(database)) for (const meaning of entry.meanings.keys()) sharing.set(plain(meaning), [...(sharing.get(plain(meaning)) ?? []), entry])
  // The cards of the other course, and the dictionary of the Russian course, name a German and an English word side by side.
  const crossed = new Map<string, string[]>()
  for (const [other, text] of lists.others) if (!other.includes(" ")) for (const word of single(text)) crossed.set(word, [...(crossed.get(word) ?? []), other])
  const beside = new Map<string, [word: string, meaning: string][]>()
  for (const line of new TextDecoder().decode(Bun.gunzipSync(await Bun.file("public/dictionary/ru.dict").bytes())).split("\n")) {
    const [left, right, forms] = line.split("\t") as [string, string, string]
    for (const form of forms.split(" ")) beside.set(plain(form), [...(beside.get(plain(form)) ?? []), language === "de" ? [right, left] : [left, right]])
  }
  return (entry: Entry) => {
    const { word, kind, meanings } = entry
    const written = own.get(word) ?? byHand.get(target.loose(word))
    if (written) return written
    const scores = new Map<string, number>()
    // German nouns have a capital letter, so a meaning shows whether it is of the same kind.
    const fits = (text: string) => language === "de" || kind === "name" || kind === "other" || /^\p{Lu}/u.test(text) === (kind === "noun")
    const add = (text: string, score: number) => scores.set(text, (scores.get(text) ?? 0) + score * (fits(text) ? 1 : 0.3))
    const all = length(entry)
    const highest = Math.max(...meanings.values())
    for (const other of crossed.get(word) ?? []) add(other, 1)
    for (const [meaning, weight] of meanings) {
      for (const other of sharing.get(plain(meaning)) ?? []) {
        if (other.kind === "name" && kind !== "name") continue
        const shared = [...other.meanings].find(([text]) => plain(text) === plain(meaning))![1]
        add(other.word, (weight / all) * (shared / length(other)) * (other.kind === kind ? 1 : 0.5) * (0.5 + Math.min(5, other.importance) / 4))
      }
      for (const [from, text] of beside.get(plain(meaning)) ?? [])
        for (const part of single(text)) add(part, ((single(from).includes(word) ? 0.9 : 0.12) * weight) / highest)
    }
    const [first, second] = [...scores].sort((a, b) => b[1] - a[1])
    if (!first || first[1] < limit) return ""
    const pair = second && second[1] > first[1] * 0.55 && first[0].length + second[0].length < 24 ? `${first[0]}, ${second[0]}` : first[0]
    return language === "de" && kind === "verb" ? "to " + pair : pair
  }
}
