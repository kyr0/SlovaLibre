import { picture, type Phrase } from "./learning/content"
import { praiseText, type Praise } from "./learning/praise"
import { esc, s } from "./ui"

type Cheer = {
  serial: number
  word: Phrase
  praise: Praise
  /** Replaces the praise for something bigger than one right answer. */
  won?: string
  /** What this answer added, as HTML. */
  note: string
}
/** Celebrates a right answer for a moment, over the panel. It never takes a tap or the focus. */
export function cheerCard({ serial, word, praise, won, note }: Cheer) {
  const count = won ? 28 : 16
  const sparks = Array.from(
    { length: count },
    (_, i) => `<i style="--turn:${(i / count).toFixed(3)}turn;--far:${i % 2 ? 1 : 0.72}"></i>`,
  ).join("")
  return `<div class="cheer" key="cheer-${serial}" data-won="${!!won}" aria-hidden="true"><div class="cheer-sparks">${sparks}</div>
    <div class="cheer-card"><img src="${picture(word).slice(1)}" alt=""><strong lang="${won ? s.lang : "ru"}">${won ?? praiseText(praise)}</strong>${won ? "" : `<small>${esc(praise[s.lang])}</small>`}<span>${note}</span></div></div>`
}
