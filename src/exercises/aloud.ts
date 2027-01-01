/** What the speakers on a worksheet read. The app and the window with the workbook share this. */
import { course } from "../courses/chosen"
import type { Language, Native } from "../languages"

const { target, language } = course
/** Marks a gap in the text of a speaker. */
export const blank = "___"
export type Piece = { text: string; lang: Language }

const spoken = (text: string) => /[\p{L}\d]/u.test(text)
const trimmed = (text: string) => text.replace(/^[\s,;:–—.!?)»“”"-]+|[\s,;:–—(«„“"-]+$/gu, "")

/** A text with gaps: what stands before, between and after the empty ones. The voice pauses there instead of telling the answer. */
export function around(text: string, given: string[] = []): Piece[] {
  let gap = 0
  const known = text.replaceAll(blank, () => given[gap++]?.trim() || blank)
  const parts = known.split(blank)
  return (parts.length === 1 ? parts : parts.map((part, i) => trimmed(i < parts.length - 1 ? target.beforeGap(part) : part))).filter(spoken).map((part) => ({ text: target.spelled(part), lang: language }))
}
/** An explanation with *stars* around the words of the course. Each voice reads its own part: "Nach *в* steht oft ein *е*." */
export const mixed = (text: string, lang: Native): Piece[] =>
  text.split(/\*([^*]+)\*/).flatMap((run, i) => {
    const part = trimmed(run)
    if (!spoken(part)) return []
    return [i % 2 ? { text: target.spelled(part), lang: language } : { text: part, lang }]
  })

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
