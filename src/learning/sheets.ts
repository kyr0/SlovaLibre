import { course } from "../courses/chosen"
import type { SheetId } from "../courses/types"
import type { Word } from "./alphabet"
import { spokenForm, target, tokens, wordId } from "./token"

export type { SheetId }
/** `sign` is what the first column shows, such as 7, 7:30 or 100 ₽. */
export type SheetWord = Word & { sign: string }
type Group = { rule: string; words: SheetWord[] }
export type Sheet = { id: SheetId; groups: Group[]; words: SheetWord[] }

function sheet(id: SheetId): Sheet {
  const groups: Group[] = []
  for (const row of course.tables[id].trim().split("\n")) {
    if (row.startsWith(">")) {
      groups.push({ rule: row.slice(2), words: [] })
      continue
    }
    const [sign, stressed] = row.split(" | ")
    if (!stressed) throw Error("Incomplete row " + row)
    const text = stressed.replaceAll("\u0301", "")
    const image = wordId(tokens(text).join("-")).replace("word", id)
    groups.at(-1)!.words.push({ id: image, sign, text, key: text + "#table", stressed, mood: "neutral" })
  }
  return { id, groups, words: groups.flatMap((group) => group.words) }
}
export const sheets = [sheet("numbers"), sheet("clock"), sheet("prices")]

/** What the learner typed must have the right letters. A spoken number may arrive as digits, and other words as they sound. */
const typed = (text: string) => tokens(text).map(target.loose)
const heard = (text: string) => spokenForm(text).map((part) => (/^\d/.test(part) ? part : target.sound(part)))
const keys = new Map(sheets.flatMap(({ words }) => words.map((word) => [word, { typed: typed(word.text), heard: heard(word.text) }])))
/** The rows that a text names, each once. The longest one wins, so "двадцать пять" is not also "пять". */
export function rowsIn({ words }: Sheet, text: string, spoken = false) {
  const way = spoken ? "heard" : "typed"
  const parts = (spoken ? heard : typed)(text)
  const found = new Set<SheetWord>()
  for (let at = 0; at < parts.length; ) {
    let best: SheetWord | undefined
    for (const word of words) {
      const key = keys.get(word)![way]
      if (key.every((part, i) => parts[at + i] === part) && key.length > (best ? keys.get(best)![way].length : 0)) best = word
    }
    if (best) found.add(best)
    at += best ? keys.get(best)![way].length : 1
  }
  return [...found]
}
