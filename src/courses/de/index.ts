import analyzer from "defuss-lexicalsearch/de"
import type { Course } from "../types"
import { bank } from "./bank"
import { changes } from "./changes"
import { chat } from "./chat"
import { firstWords } from "./first-words"
import { highlights } from "./highlights"
import { letters } from "./letters"
import { lexicon } from "./lexicon"
import { rules } from "./rules"
import { tables } from "./tables"
import { target } from "./target"

/** Words that often open a sentence and have no card of their own. */
const openers = "woher wohin heute morgen gestern wohnt weißt je weder entweder obwohl nachdem bevor trotzdem deshalb falls sobald solange seit trotz wegen aufgrund".split(" ")
/** Words that stand small on their card. All others are nouns or names and keep their capital in a sentence. */
const small = new Set([...openers, ...(analyzer.stopWords ?? []), ...lexicon.flatMap(({ entries }) => entries.trim().split("\n")).map((row) => row.split("|")[0]).filter((word) => word === word.toLowerCase())])
/** The stop list also holds words that tell something. */
const telling = "leben heute jetzt morgen immer nie gut besser viel mehr eins zwei drei mensch sagen sagt machen macht kommen kommt gehen geht neu neue".split(" ")
/** Small words that are not on the list. */
const empty = "ein eine einen einem einer eines der die das den dem des ist bin bist sind seid es mal ja doch denn halt wohl zu so".split(" ")

export const course: Course = {
  language: "de",
  target: { ...target, inside: (words) => words.replace(/^\p{L}+/u, (word) => (word !== "Sie" && small.has(word.toLowerCase()) ? word.charAt(0).toLowerCase() + word.slice(1) : word)) },
  tutors: {
    f: { id: "marie", name: "Marie", files: "de/female", look: { teeth: 0, lower: 0, warmth: 0 }, about: "a teacher and live in Berlin" },
    m: { id: "michi", name: "Michi", files: "de/male", look: { teeth: 0, lower: 0, warmth: 0 }, about: "a young man and live in Munich" },
  },
  changes,
  highlights,
  lexicon,
  currency: "Euro",
  firstWords,
  letters,
  rules,
  tables,
  bank,
  chat,
  keyboard: ["1234567890ß⌫", "qwertzuiopü", "asdfghjklöä", "yxcvbnm.-"],
  placeholder: "Auf Deutsch…",
  withArticle: "Mit der, die oder das…",
  winner: "super",
  search: { analyzer, silent: new Set([...(analyzer.stopWords ?? []).map(target.loose).filter((word) => !telling.includes(word)), ...empty]) },
  sheets: () => import("./sheets"),
  told: { ru: () => import("./told/ru"), en: () => import("./told/en") },
  notes: { ru: () => import("./told/ru-notes"), en: () => import("./told/en-notes") },
}
