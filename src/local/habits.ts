import { asked } from "../courses/ru/questions"
import { withStress } from "../courses/ru/stress"
import type { Language } from "../languages"
import { endingIn } from "./names"

type Habits = {
  /** The speaker of the voice model, where it is not the first one. */
  voices?: Partial<Record<"F" | "M", string>>
  /** The pace of the voice model that the player shows as 1×. */
  pace?: number
  /** The text as the voice needs it. */
  say?(text: string): string
  /** What the recognizer often mishears. */
  heard?(text: string): string
}
/** VERIFIED: The English voice made "Your dog is called maximum" of "Your dog is called Max.", and "January", "Sunday", "figure", "reference" and "Honourable" of the others. */
const noAbbreviations = new RegExp(String.raw`(?<!\d )\b${endingIn("Max|Min|Jan|Sun|fig|ref|hon")}`, "gu")

/** What the voices and the recognizer need in single languages. They count for every course, because a voice also reads translations. */
export const habits: Partial<Record<Language, Habits>> = {
  en: {
    voices: { F: "Martha" },
    // The voice looks for abbreviations first and takes the space out afterwards.
    say: (text) => text.replace(noAbbreviations, (word) => word.slice(0, -1) + " ."),
  },
  ru: {
    // The voices speak too fast for learners.
    pace: 0.85,
    // The voice takes a plus for its own accent mark and rejects "шесть + шесть".
    say: (text) => asked(withStress(text)).replace(/\s*\+\s*/g, " плюс ").replace(/\s*−\s*/g, " минус "),
    // Nearly every chat starts with "Как дела?", and the recognizer sometimes writes "Как деда?", which is no sentence.
    // "Как деда зовут?" is one, so only the end of a sentence counts.
    heard: (text) => text.replace(/(?<!\p{L})(как (?:у тебя |у вас |твои |ваши )?)(?:деда|дело|тела)(?=\s*(?:[.,?!…]|$))/giu, "$1дела"),
  },
}
