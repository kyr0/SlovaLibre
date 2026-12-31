/** What the speakers on a worksheet read. The app and the window with the workbook share this. */
import type { Native } from "../learning/scene"

/** Marks a gap in the text of a speaker. */
export const blank = "___"
export type Piece = { text: string; lang: Native | "ru" }

/** The names of the letters that no voice can read alone. */
const names: Record<string, string> = {
  б: "бэ", в: "вэ", г: "гэ", д: "дэ", ж: "жэ", з: "зэ", й: "и кра́ткое", к: "ка", л: "эль", м: "эм", н: "эн", п: "пэ", р: "эр", с: "эс", т: "тэ",
  ф: "эф", х: "ха", ц: "цэ", ч: "че", ш: "ша", щ: "ща", ъ: "твёрдый знак", ь: "мя́гкий знак",
}
const plain = (text: string) => text.toLowerCase().trim()
/** `Ж`, `Ж ж` and `г, к, х` are letters, not words. So is a prefix like `в-`. */
export function spelled(text: string) {
  // The voice stresses the ending -ее wrong when it stands alone.
  if (/^-?ее$/.test(plain(text))) return "е\u0301е"
  const letters = plain(text).split(/[\s,;/-]+/).filter(Boolean)
  if (!letters.length || !letters.every((letter) => /^[а-яё]$/.test(letter))) return text
  return [...new Set(letters)].map((letter) => names[letter] ?? letter).join(", ")
}
const spoken = (text: string) => /[\p{L}\d]/u.test(text)
/** A preposition right before an empty gap belongs to the missing word. Alone it would be read as a letter. */
const beforeGap = (text: string) => text.replace(/(^|\s)[вксуо]\s*$/iu, "$1")
const trimmed = (text: string) => text.replace(/^[\s,;:–—.!?)»“”"-]+|[\s,;:–—(«„“"-]+$/gu, "")

/** Russian with gaps: what stands before, between and after the empty ones. The voice pauses there instead of telling the answer. */
export function around(text: string, given: string[] = []): Piece[] {
  let gap = 0
  const known = text.replaceAll(blank, () => given[gap++]?.trim() || blank)
  const parts = known.split(blank)
  return (parts.length === 1 ? parts : parts.map((part, i) => trimmed(i < parts.length - 1 ? beforeGap(part) : part))).filter(spoken).map((part) => ({ text: spelled(part), lang: "ru" }))
}
/** An explanation in the learner's language. Each voice reads its own part: "Nach в steht oft ein е." */
export function mixed(text: string, lang: Native): Piece[] {
  const runs = text.match(/(?:[\u0400-\u04ff]|\u0301)+(?:[\s,;–-]+(?:[\u0400-\u04ff]|\u0301)+)*|[^\u0400-\u04ff]+/gu) ?? []
  return runs.map(trimmed).filter(spoken).map((run) => (/[\u0400-\u04ff]/u.test(run) ? { text: spelled(run), lang: "ru" } : { text: run, lang }))
}

/** What stands in the gaps beside a speaker, or what the solution shows there. */
function answers(button: HTMLElement) {
  const line = button.previousElementSibling
  if (!line?.matches(".ws-line")) return []
  const solved = !!button.closest('[data-answers="shown"]')
  return [...line.querySelectorAll<HTMLElement>(".ws-gap")].map((gap) =>
    solved || "example" in gap.dataset ? (gap.dataset.solution ?? "") : (gap.querySelector<HTMLInputElement>("input")?.value ?? ""),
  )
}
export function piecesOf(button: HTMLElement, lang: Native): Piece[] {
  const { action, say = "", meaning = "" } = button.dataset
  return action === "sheet-meaning" ? mixed(meaning, lang) : around(say, answers(button))
}

/** Read aloud with a tap on a speaker. The word that it belongs to stays where it is, and the cursor stays in its gap. */
export function onSpeaker(read: (button: HTMLButtonElement) => void) {
  const at = ({ target }: Event) => (target instanceof Element ? target.closest<HTMLButtonElement>(".ws-say") : null)
  for (const type of ["pointerdown", "mousedown", "keydown", "click"])
    window.addEventListener(
      type,
      (event) => {
        const button = at(event)
        if (!button || (event instanceof KeyboardEvent && event.key !== "Enter" && event.key !== " ")) return
        event.stopPropagation()
        if (type === "mousedown" || type === "click") event.preventDefault()
        if (type === "click") read(button)
      },
      true,
    )
}
