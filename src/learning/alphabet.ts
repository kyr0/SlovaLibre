import { course } from "../courses/chosen"
import { words as cards } from "./content"
import type { Phrase } from "./scene"
import { target, tokens, wordId } from "./token"

export type Word = Phrase & {
  /** Written with the accent. */
  stressed: string
}
/** `hint` tells how the letter sounds. */
export type Letter = { letter: string; hint: string; words: Word[] }

/** What the new pictures show. The other words share their picture with a vocabulary card. */
export const letterCues = new Map<string, string>()
const known = new Map(cards.map((card) => [card.text, card]))
function word(row: string): Word {
  const [stressed, cue] = row.trim().split(" ")
  if (!cue) throw Error("Incomplete row " + row)
  const text = tokens(stressed).join("")
  const id = (cue === "-" && known.get(text)?.id) || wordId(text)
  if (cue !== "-") letterCues.set(id, cue)
  else if (!known.has(text)) throw Error("No card shows " + text)
  return { id, text, key: text + "#letter", stressed, mood: "neutral" }
}
export const letters: Letter[] = []
for (const row of course.letters.trim().split("\n")) {
  if (row.startsWith(" ")) letters.at(-1)!.words.push(word(row))
  else {
    const [letter, hint] = row.split("|")
    letters.push({ letter, hint, words: [] })
  }
}
export const letterWords = letters.flatMap((entry) => entry.words)

const bySpelling = new Map(letterWords.map((word) => [target.loose(word.text), word]))
const bySound = new Map(letterWords.map((word) => [target.sound(word.text), word]))
/** Table words in a text, each once. A recognizer may write a spoken word like another one that sounds the same. */
export function wordsIn(text: string, spoken = false) {
  const found = tokens(text).map((word) => bySpelling.get(target.loose(word)) ?? (spoken ? bySound.get(target.sound(word)) : undefined))
  return [...new Set(found)].filter((word) => word !== undefined)
}

/** How many letters must be added, removed or replaced to turn one word into the other. */
function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    row = next
  }
  return row[b.length]
}
/**
 * Whether a spoken text comes close to the word on display. Recognizers miss single sounds in short words,
 * for example "Сэр" for сыр. One sound may differ, in long words two.
 */
export function nearly(text: string, word: Word) {
  const goal = target.rough(word.text)
  return tokens(text).some((said) => distance(target.rough(said), goal) <= (goal.length > 6 ? 2 : 1))
}
