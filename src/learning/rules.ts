import { course } from "../courses/chosen"
import { words as cards } from "./content"
import type { Phrase } from "./scene"
import { tokens, wordId } from "./token"

/**
 * `sound` stays empty where the word sounds as written.
 * VERIFIED: The Russian course writes it in Cyrillic letters with ’ for a soft consonant, as the page explains. This is the script
 * that the page teaches, while Latin letters stand for different sounds in English and German, and IPA would be a third script.
 */
export type Example = Phrase & { stressed: string; sound: string }
export type Rule = { title: string; text: string; examples: Example[] }
const known = new Map(cards.map((card) => [card.text, card.id]))
export const rules: Rule[] = []
for (const row of course.rules.trim().split("\n")) {
  const last = rules.at(-1)
  if (row.startsWith("#")) rules.push({ title: row.slice(2), text: "", examples: [] })
  else if (row.startsWith(">")) last!.text = row.slice(2)
  else {
    const [stressed, sound] = row.split(" | ")
    const text = tokens(stressed).join("")
    last!.examples.push({ id: known.get(text) ?? wordId(text), text, key: text + "#rule", stressed, sound: sound === "-" ? "" : sound, mood: "neutral" })
  }
}
