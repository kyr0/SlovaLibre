import analyzer from "defuss-lexicalsearch/en"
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

/** The stop list also holds words that tell something. */
const telling = "today now always never good better many more one two three people say said make go come new work".split(" ")
/** Small words that are not on the list. */
const empty = "a an the is are am do does did be been i'm it's that's you're he's she's we're they're to so of".split(" ")

export const course: Course = {
  language: "en",
  target,
  tutors: {
    f: { id: "mary", name: "Mary", files: "en/female", look: { teeth: 0, lower: 0, warmth: 0 }, about: "a teacher and live in Boston" },
    m: { id: "max", name: "Max", files: "en/male", look: { teeth: 0, lower: 0, warmth: 0 }, about: "a young man and live in Boston" },
  },
  changes,
  highlights,
  lexicon,
  currency: "DollarSign",
  firstWords,
  letters,
  rules,
  tables,
  bank,
  chat,
  keyboard: ["1234567890-⌫", "qwertyuiop", "asdfghjkl'", "zxcvbnm."],
  placeholder: "In English…",
  winner: "great",
  search: { analyzer, silent: new Set([...(analyzer.stopWords ?? []).map(target.loose).filter((word) => !telling.includes(word)), ...empty.map(target.loose), ...empty]) },
  sheets: () => import("./sheets"),
  told: { ru: () => import("./told/ru"), de: () => import("./told/de") },
  notes: { ru: () => import("./told/ru-notes"), de: () => import("./told/de-notes") },
}
