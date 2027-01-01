import { course } from "./courses/chosen"
import { meaning } from "./i18n"
import type { Praise } from "./learning/praise"
import { esc, s } from "./ui"

type Cheer = {
  serial: number
  image: string
  praise: Praise
  /** For something bigger than one right answer: more sparks and a golden frame. A text replaces the praise. */
  won?: string | boolean
  /** What this answer added, as HTML. */
  note: string
}
/** Celebrates a right answer for a moment, over the panel. It never takes a tap or the focus. */
export function cheerCard({ serial, image, praise, won, note }: Cheer) {
  const title = typeof won === "string" ? won : undefined
  const count = won ? 28 : 16
  const sparks = Array.from(
    { length: count },
    (_, i) => `<i style="--turn:${(i / count).toFixed(3)}turn;--far:${i % 2 ? 1 : 0.72}"></i>`,
  ).join("")
  return `<div class="cheer" key="cheer-${serial}" data-won="${!!won}" aria-hidden="true"><div class="cheer-sparks">${sparks}</div>
    <div class="cheer-card"><img src="${image}" alt=""><strong lang="${title ? s.lang : course.language}">${title ?? praise.text}</strong>${title ? "" : `<small>${esc(meaning(praise))}</small>`}<span>${note}</span></div></div>`
}
