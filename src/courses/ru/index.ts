import analyzer from "defuss-lexicalsearch/ru"
import type { Course } from "../types"
import { bank } from "./bank"
import { chat } from "./chat"
import { firstWords } from "./first-words"
import { highlights } from "./highlights"
import { letters } from "./letters"
import { lexicon } from "./lexicon"
import { rules } from "./rules"
import { tables } from "./tables"
import { target } from "./target"

/** The stop list also holds words that tell something. */
const telling = "человек жизнь сегодня сейчас потом всегда никогда хорошо лучше больше много один два три можно нельзя сказать сказал сказала".split(" ")

export const course: Course = {
  language: "ru",
  target,
  tutors: {
    // Masha's upper lip rises further. Higher teeth fill the gap instead of gums. Without a smile she would look stern.
    f: { id: "anya", name: "Маша", files: "ru/female", look: { teeth: 0.0035, lower: 0, warmth: 0.2 }, about: "a teacher and live in Moscow" },
    // Maxim lowers his head a little. Moving the camera down brings his eyes to the same row. He smiles in the model.
    m: { id: "maxim", name: "Максим", files: "ru/male", look: { teeth: 0, lower: 60, warmth: 0 }, about: "a young man and live in Moscow" },
  },
  highlights,
  lexicon,
  ownPictures: true,
  currency: "RussianRuble",
  firstWords,
  letters,
  rules,
  tables,
  bank,
  chat,
  keyboard: ["ё1234567890-⌫", "йцукенгшщзхъ", "фывапролджэ", "ячсмитьбю."],
  placeholder: "По-русски…",
  winner: "отлично",
  search: { analyzer, silent: new Set([...(analyzer.stopWords ?? []).map(target.loose).filter((word) => !telling.includes(word)), "это", "эта", "эти", "этому", "всей"]) },
  sheets: () => import("./sheets"),
  told: { en: () => import("./told/en"), de: () => import("./told/de") },
  notes: { en: () => import("./told/en-notes"), de: () => import("./told/de-notes") },
}
