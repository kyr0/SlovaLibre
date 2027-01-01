import { loadedTexts, meaning } from "../i18n"
import type { Phrase } from "./scene"
import { speechMatches, target as language, tokens } from "./token"

export const rotation = ["choice", "type", "speak"] as const
export const modes = ["mixed", ...rotation, "read"] as const
export type Mode = (typeof modes)[number]
export type Exercise = Exclude<Mode, "mixed">
export function initialMode(value: string | null): Mode {
  return modes.find((m) => m === value) ?? "mixed"
}
export function exercise(mode: Mode, cursor: number): Exercise {
  return mode === "mixed" ? rotation[cursor % rotation.length] : mode
}
export function cursorAfterGrade(mode: Mode, cursor: number) {
  return mode === "mixed" ? (cursor + 1) % rotation.length : cursor
}

/** Ignore case and punctuation, but never silently drop extra words. A number has to be written as a word. */
export function typedMatches(answer: string, target: string, sentence?: string) {
  return !/\d/.test(answer) && speechMatches(answer, target, sentence)
}

/** A card gives three tries. After the last one it shows the answer. */
export const maxTries = 3
export function isRight(method: Exercise, answer: string, target: string, sentence?: string) {
  if (method === "choice") return answer === target
  // Recognizers often drop the article, and so do people. Whoever writes the word has to know it.
  if (method === "speak") return speechMatches(answer, target, sentence) || speechMatches(answer, language.headword(target))
  return typedMatches(answer, target, sentence)
}

export function shuffle<T>(items: T[], random: () => number) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

const fold = (label: string) =>
  language
    .loose(label)
    .replace(/[^\p{L}\d]+/gu, " ")
    .trim()
const meanings = (p: Phrase) => loadedTexts().flatMap((lang) => meaning(p, lang).split(/,|\/|\bor\b|\boder\b/iu)).map(fold).filter(Boolean)

/** Same length class first. Use unrelated cards only to fill a small scope.
 * Reject duplicate spellings and competing glosses. */
export function alternatives(
  target: Phrase,
  pool: readonly Phrase[],
  fallback: readonly Phrase[],
  random = Math.random,
) {
  const size = (p: Phrase) => Math.min(3, tokens(p.text).length)
  const tier = size(target)
  const picked = [target]
  const labels = new Set(meanings(target))
  const forms = new Set([fold(target.text)])
  for (const [options, similar] of [
    [pool, true],
    [fallback, true],
    [pool, false],
    [fallback, false],
  ] as const) {
    for (const option of shuffle([...options], random)) {
      if (option.id === target.id || (size(option) === tier) !== similar) continue
      const form = fold(option.text)
      if (!form || forms.has(form)) continue
      const glosses = meanings(option)
      if (glosses.some((label) => labels.has(label))) continue
      forms.add(form)
      for (const label of glosses) labels.add(label)
      picked.push(option)
      if (picked.length === 4) return shuffle(picked, random)
    }
  }
  return shuffle(picked, random)
}
