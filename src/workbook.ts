/** All worksheets, or one, as a book in a window of its own: to fill in, to print and with the solutions. */
import "defuss-shadcn/dist/components/core.js"
import "defuss-shadcn/dist/components/ws-practice/ws-practice.js"
import { exercises, frontPage, onPaper, parts, type Mode } from "./exercises"
import { onSpeaker, piecesOf } from "./exercises/aloud"
import { addResults } from "./exercises/results"
import { withStress } from "./learning/stress"
import { synthesize } from "./local/speech"
import { readVolume } from "./voice/loudness"
import { Playback } from "./voice/playback"

const lang = localStorage.getItem("native") === "de" ? "de" : "en"
const t = (en: string, de: string) => (lang === "en" ? en : de)
document.documentElement.lang = lang
document.title = "SlovaLibre · " + t("Workbook", "Arbeitsheft")

const address = new URLSearchParams(location.search)
const choices: [string, string][] = [["all", t("Everything", "Alles")], ...parts.map(({ id, level, name }): [string, string] => [id, `${level} · ${name[lang]}`])]
const single = exercises.find(({ id }) => id === address.get("pages"))
if (single) choices.push([single.id, t("Only this sheet", "Nur dieses Blatt") + ": " + single.title[lang]])
const modes: [Mode, string][] = [
  ["fill", t("With my answers", "Mit meinen Antworten")],
  ["blank", t("Without answers", "Ohne Antworten")],
  ["key", t("With solutions", "Mit Lösungen")],
]
const picked = <T extends string>(list: [T, string][], name: string) => (list.find(([id]) => id === address.get(name)) ?? list[0])[0]
let pages = picked(choices, "pages")
let mode = picked(modes, "answers")

const options = (list: [string, string][], now: string) => list.map(([id, name]) => `<option value="${id}" ${id === now ? "selected" : ""}>${name}</option>`).join("")
document.getElementById("book-tools")!.innerHTML = `<img src="logo.svg" alt="SlovaLibre" height="32">
  <label>${t("Pages", "Seiten")} <select class="select" id="book-pages">${options(choices, pages)}</select></label>
  <label>${t("Answers", "Antworten")} <select class="select" id="book-answers">${options(modes, mode)}</select></label>
  <output id="book-voice"></output>
  <button type="button" class="btn" id="book-print">${t("Print", "Drucken")}</button>`

/** A short sheet may use more of its page. */
const largest = 1.12
/** One sheet of paper per page: the exercises shrink in steps until they fit. All pages are measured together, so the browser lays them out only a few times. */
function fit(name: "--fit" | "--fit-paper") {
  let left = [...document.querySelectorAll<HTMLElement>("#book .worksheet")]
  for (const page of left) page.style.alignSelf = "start"
  const tooLong = (page: HTMLElement) => {
    const bar = page.querySelector<HTMLElement>(".ws-practice-bar")
    return page.scrollHeight - (bar ? bar.offsetHeight + Number.parseFloat(getComputedStyle(bar).marginTop) : 0) > (page.offsetWidth * 297) / 210
  }
  const set = (page: HTMLElement, size: number) => {
    page.style.setProperty("--fit", String(size))
    page.style.setProperty(name, String(size))
  }
  for (const page of left) set(page, largest)
  for (let size = largest; left.length && size > 0.5; size -= 0.04) {
    left = left.filter(tooLong)
    for (const page of left) set(page, size - 0.04)
  }
  for (const page of document.querySelectorAll<HTMLElement>("#book .worksheet")) page.style.alignSelf = ""
}
function show() {
  const sheets = pages === "all" ? exercises : (parts.find(({ id }) => id === pages)?.sheets ?? exercises.filter(({ id }) => id === pages))
  const alone = sheets.length === 1
  // The title page lies on the right, so the first sheet opens the first spread on the left.
  const front = alone ? "" : frontPage(sheets, lang)
  document.getElementById("book")!.innerHTML = `<div class="workbook" data-layout="${alone ? "stack" : "spread"}">${front}${sheets.map((sheet, i) => onPaper(sheet, lang, mode, i % 2 === 0 ? "left" : "right")).join("")}</div>`
  // The Practice component adds its fields first.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      // Paper has no speakers, so its exercises can be larger than those on the screen.
      document.body.dataset.measure = "paper"
      fit("--fit-paper")
      delete document.body.dataset.measure
      fit("--fit")
    }),
  )
}
await document.fonts.ready
show()
document.addEventListener("change", ({ target }) => {
  const { id, value } = target as HTMLSelectElement
  if (id === "book-pages") pages = value
  else if (id === "book-answers") mode = value as Mode
  else return
  history.replaceState(null, "", "?" + new URLSearchParams({ pages, answers: mode }))
  show()
})
const player = new Playback()
player.volume = readVolume(localStorage.getItem("volna:volume"))
const teacher = localStorage.getItem("teacher") === "maxim" ? "maxim" : "anya"
let reading = new AbortController()
let speaking: HTMLElement | undefined
function silence() {
  reading.abort()
  player.stop()
  delete speaking?.dataset.speaking
  speaking = undefined
}
/** The voice that the app uses as well. A second tap on the same speaker stops it. */
async function read(button: HTMLButtonElement) {
  const again = speaking === button
  silence()
  if (again) return
  const { signal } = (reading = new AbortController())
  const voice = document.getElementById("book-voice")!
  speaking = button
  button.dataset.speaking = ""
  try {
    await player.ready()
    for (const [i, { text, lang: language }] of piecesOf(button, lang).entries()) {
      const { samples, sampleRate } = await synthesize(language === "ru" ? withStress(text) : text, teacher, signal, (event) => {
        if (!signal.aborted && event.stage === "loading" && event.total) voice.textContent = t("Loading voice", "Stimme laden") + " · " + Math.round((100 * event.loaded) / event.total) + "%"
      }, language)
      signal.throwIfAborted()
      voice.textContent = ""
      if (i) player.rest(0.5)
      await player.synthesized(samples, sampleRate, signal)
    }
    player.finish(silence)
  } catch {
    if (signal.aborted) return
    silence()
    voice.textContent = t("Could not play audio.", "Wiedergabe fehlgeschlagen.")
  }
}
onSpeaker((button) => void read(button))
document.getElementById("book-print")!.addEventListener("click", () => print())
// A checked sheet counts in the app as well.
document.addEventListener("ws-practice-check", (event) => {
  const { sheet } = (event.target as HTMLElement).dataset
  const { right, total } = (event as CustomEvent<{ right: number; total: number }>).detail
  if (sheet && total) addResults({ [sheet]: { right, total } })
})
// Pictures further down load only when they come into view. Paper needs all of them.
addEventListener("beforeprint", () => {
  for (const image of document.images) image.loading = "eager"
})
