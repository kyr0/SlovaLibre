import { course } from "./courses/chosen"
import { t, told } from "./i18n"
import { stored } from "./stored"
import { rolling } from "./goal"
import { cheerCard } from "./cheer-view"
import { draw } from "./draw"
import { addResults, isDone, type Result } from "./exercises/results"
import type { Part, Sheet } from "./exercises"
import { picture } from "./learning/content"
import { btn, floatingKeys, ib, icon, s, type View } from "./ui"

/** The worksheets and the component that makes them interactive. They load with the first visit of the view. */
let book: typeof import("./exercises") | undefined
export async function loadSheets() {
  const [sheets] = await Promise.all([import("./exercises"), import("defuss-shadcn/dist/components/ws-practice/ws-practice.js")])
  book = sheets
}
const sheetNow = () => book?.exercises.find(({ id }) => id === s.sheet)
const partNow = () => book?.parts.find(({ id }) => id === s.part) ?? book?.parts[0]
/** The sheet before or after the open one, also in the next part. */
const neighborSheet = (step: -1 | 1) => (book && sheetNow() ? book.exercises[book.exercises.indexOf(sheetNow()!) + step] : undefined)

/** What the open sheet in the page was drawn for. Its fields belong to the Practice component, so later changes leave it alone. */
let shownSheet = ""
/** The last check of the open sheet earned a praise, and nothing has changed since. */
let solved = false
/** Open a sheet, or the overview without one. The answers come from the browser's storage each time. */
export function openSheet(id = "") {
  const sheet = book?.exercises.find((sheet) => sheet.id === id)
  s.sheet = sheet?.id ?? ""
  s.said = undefined
  shownSheet = ""
  solved = false
  if (sheet) choosePart(book!.partOf(sheet).id)
}
export const stepSheet = (step: -1 | 1) => openSheet(neighborSheet(step)?.id)
export function choosePart(id: string) {
  s.part = id
  localStorage.setItem(stored("volna:exercises-part"), id)
}
/** The picture that celebrates a solved sheet. */
export function coverWord() {
  const sheet = sheetNow()
  return sheet && book?.coverOf(sheet)
}
/** Keep the points of a check. True if the sheet counts as done with them. */
export function keepResult(id: string, result: Result) {
  s.results = addResults({ [id]: result })
  return (solved = isDone(result))
}
/** An answer changed, or the sheet starts again: it can be checked once more. */
export function unsolve() {
  solved = false
  offerNext()
}
/**
 * After the praise the button for checking leads to the next sheet. It waits until the card is gone, so that a double click
 * on "Check" does not skip the praise. The bar belongs to the Practice component, so this only adds a button to it.
 */
function offerNext() {
  const check = document.querySelector<HTMLElement>("#sheet-area .ws-practice-button[data-main]")
  if (!check) return
  const offered = check.parentElement!.querySelector<HTMLElement>(".sheet-onward")
  const ready = solved && !s.hit
  if (ready === !!offered) return
  const focused = document.activeElement === (offered ?? check)
  check.hidden = ready
  if (ready) {
    const next = neighborSheet(1)
    check.insertAdjacentHTML("afterend", `<button type="button" class="ws-practice-button sheet-onward" data-action="${next ? "sheet-next" : "sheet-list"}" ${next ? `title="${t("Next sheet")}"` : ""}>${next ? t("Next") + icon("ArrowRight") : t("All sheets")}</button>`)
  } else offered!.remove()
  if (focused) (ready ? (check.nextElementSibling as HTMLElement) : check).focus({ preventScroll: true })
}
/** For the page header: sheets that are done, and all of them. */
export const sheetScore = () =>
  book && { done: book.exercises.filter(({ id }) => isDone(s.results[id])).length, total: book.exercises.length }

export const bookButton = () => btn("sheet-book", icon("Printer") + `<span>${t("Workbook")}</span>`, "outline", `aria-label="${t("Open the workbook to print")}" title="${t("Opens in a new window")}"`)

function card(sheet: Sheet, next: boolean) {
  const result = s.results[sheet.id]
  const done = isDone(result)
  const score = result
    ? `<span class="sheet-score" data-done="${done}" title="${t("Your best result")}">${done ? icon("Check") : ""}${result.right}/${result.total}</span>`
    : ""
  const title = `<strong>${book!.titleOf(sheet, s.lang)}</strong>` + (sheet.text ? `<small>${told(sheet.title.say)}</small>` : "")
  return `<button type="button" class="btn sheet-card" data-variant="ghost" data-action="sheet-open-${sheet.id}" key="${sheet.id}" data-next="${next}"><img src="${picture(book!.coverOf(sheet)).slice(1)}" alt="" width="144" height="96" loading="lazy" decoding="async"><span class="sheet-number">${book!.numberOf(sheet)}</span>${score}<span>${title}</span></button>`
}
function overview(): View {
  const part = partNow()
  if (!book || !part)
    return { head: '<div class="card-header abc-head"></div>', body: `<p class="sheets-wait" role="status">${t("Loading exercises…")}</p>` }
  const tab = ({ id, level, name }: Part) =>
    btn("part-" + id, `<b>${level}</b><span>${told(name.say)}</span>`, "ghost", `id="part-${id}" role="tab" aria-selected="${part.id === id}" aria-controls="sheets"`)
  const next = part.sheets.find(({ id }) => !isDone(s.results[id]))
  return {
    head: `<div class="card-header abc-head"><div class="tabs level-tabs" role="tablist" aria-label="${t("Level")}">${book.parts.map(tab).join("")}</div></div>`,
    body: `<div id="sheets" role="tabpanel" aria-labelledby="part-${part.id}" tabindex="0">${part.sheets.map((sheet) => card(sheet, sheet === next)).join("")}</div>`,
  }
}
function cheer() {
  const word = coverWord()
  if (!s.hit || !word) return ""
  const { total } = s.results[s.sheet]
  const { serial, praise, counted } = s.hit
  const { done, total: all } = sheetScore()!
  return cheerCard({ serial, image: picture(word).slice(1), praise, won: true, note: `<b>${counted}</b> / ${total} · ${counted === total ? t("Everything right!") : t("Worksheet done!")}</span><span class="cheer-goal">${icon("Trophy")}${rolling("exercises", done, String)} / ${all}` })
}
export function exercises(): View {
  const sheet = sheetNow()
  if (!book || !sheet) return overview()
  const step = (by: -1 | 1, label: string) => {
    const next = neighborSheet(by)
    const ready = by === 1 && isDone(s.results[sheet.id])
    return ib(by === 1 ? "sheet-next" : "sheet-prev", by === 1 ? "ChevronRight" : "ChevronLeft", label, next ? "" : "disabled", ready ? "default" : "outline")
  }
  return {
    head: `<div class="card-header abc-head sheet-head">${btn("sheet-list", icon("ArrowLeft") + `<span>${t("All sheets")}</span>`, "ghost")}
      <strong>${book.titleOf(sheet, s.lang)}</strong>
      ${ib("sheet-print", "Printer", t("Print this sheet (new window)"), "", "ghost")}${step(-1, t("Previous sheet"))}${step(1, t("Next sheet"))}</div>`,
    body: () => {
      const view = document.querySelector<HTMLElement>("#panel-body > .view")!
      const name = [sheet.id, s.lang, s.floatingKeys].join()
      if (shownSheet !== name) {
        shownSheet = name
        view.innerHTML = `<div id="sheet-area">${book!.onScreen(sheet, s.lang)}</div><div id="sheet-keys">${floatingKeys()}</div><div id="sheet-cheer"></div>`
        // The component adds its fields first. A phone keeps its own keyboard closed: the words are there to tap, and free writing has the keys of the language.
        if (s.floatingKeys)
          queueMicrotask(() => {
            for (const field of view.querySelectorAll(`[lang="${course.language}"] .ws-practice-input`)) field.setAttribute("inputmode", "none")
          })
      }
      draw(view.querySelector("#sheet-cheer")!, cheer())
      offerNext()
    },
  }
}
