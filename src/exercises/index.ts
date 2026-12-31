import type { Native } from "../learning/scene"
import { picture } from "../learning/content"
import { a1Sheets } from "./a1"
import { a2Sheets } from "./a2"
import { b1Sheets } from "./b1"
import { b2Sheets } from "./b2"
import { letterSheets } from "./letters"
import { answersKey } from "./answers"
import { find, keepLetters, meaningSpeaker, say, speaker, type Sheet, type Text } from "./sheet"

export type PartId = "letters" | "a1" | "a2" | "b1" | "b2"
/** `goals` stand on the title page of the workbook. */
export type Part = { id: PartId; level: string; name: Text; goals: Text[]; sheets: Sheet[] }
export const parts: Part[] = [
  { id: "letters", level: "A0", name: { en: "Alphabet and reading", de: "Alphabet und Lesen" }, goals: [say("read and write all 33 letters", "alle 33 Buchstaben lesen und schreiben"), say("read signs, names and menus", "Schilder, Namen und Speisekarten lesen")], sheets: letterSheets },
  { id: "a1", level: "A1", name: { en: "First sentences", de: "Erste Sätze" }, goals: [say("introduce yourself, order, ask for the way", "dich vorstellen, bestellen, nach dem Weg fragen"), say("talk about family, daily life and the weather", "über Familie, Alltag und Wetter sprechen")], sheets: a1Sheets },
  { id: "a2", level: "A2", name: { en: "Everyday life", de: "Im Alltag" }, goals: [say("say what you did, are doing and will do", "sagen, was war, ist und sein wird"), say("invite people, travel, explain a problem", "einladen, verreisen, ein Problem erklären")], sheets: a2Sheets },
  { id: "b1", level: "B1", name: { en: "Telling and explaining", de: "Erzählen und erklären" }, goals: [say("tell stories, give reasons and advice", "Geschichten erzählen, Gründe und Ratschläge geben"), say("master job interviews, flat hunting and letters", "Vorstellungsgespräch, Wohnungssuche und Briefe meistern")], sheets: b1Sheets },
  { id: "b2", level: "B2", name: { en: "Opinions and style", de: "Meinung und Stil" }, goals: [say("argue, disagree and find a compromise", "diskutieren, widersprechen, Kompromisse finden"), say("understand and write longer texts", "längere Texte verstehen und schreiben")], sheets: b2Sheets },
]
export const exercises = parts.flatMap(({ sheets }) => sheets)
export const partOf = (sheet: Sheet) => parts.find(({ sheets }) => sheets.includes(sheet))!
/** Its place in its part, counted from 1. */
export const numberOf = (sheet: Sheet) => partOf(sheet).sheets.indexOf(sheet) + 1
export const coverOf = (sheet: Sheet) => find(sheet.cover)
const coverImage = (sheet: Sheet) => picture(coverOf(sheet)).slice(1)

/** The exercises with their numbers. A rule has none, because there is nothing to do. */
function tasks(sheet: Sheet, lang: Native) {
  let number = 0
  return sheet.tasks.map((task) => task(lang, { id: `${sheet.id}-${(number += "quiet" in task ? 0 : 1)}`, number })).join("")
}
/** The heading: Russian from level A1 on, then with its meaning below. */
export const titleOf = (sheet: Sheet, lang: Native) => (sheet.ru ? `<span lang="ru">${keepLetters(sheet.ru)}</span>` : keepLetters(sheet.title[lang]))
const attributes = (sheet: Sheet, lang: Native) =>
  `data-tone="${sheet.tone}" data-variant="${partOf(sheet).id === "letters" ? "primer" : "textbook"}" data-sheet="${sheet.id}" lang="${lang}" aria-label="${numberOf(sheet)}. ${sheet.title[lang]}"`
/** defuss-shadcn stores the answers itself. */
const stored = (sheet: Sheet) => `data-persist="local" data-persist-key="${answersKey(sheet.id)}"`

/** A sheet to solve in the app. */
export const onScreen = (sheet: Sheet, lang: Native) =>
  `<article class="worksheet ws-practice" data-size="fit" ${stored(sheet)} ${attributes(sheet, lang)}>
    <header class="worksheet-head"><div><p class="worksheet-kicker"><span class="worksheet-level">${partOf(sheet).level}</span> ${numberOf(sheet)} / ${partOf(sheet).sheets.length}</p><h2 class="worksheet-title">${titleOf(sheet, lang)} ${sheet.ru ? speaker(sheet.ru, lang, false, sheet.title[lang]) : meaningSpeaker(sheet.title[lang], lang, "", true)}<span class="worksheet-answers-label">${lang === "de" ? "Lösungen" : "Solutions"}</span></h2>${sheet.ru ? `<p class="worksheet-subtitle">${sheet.title[lang]} ${meaningSpeaker(sheet.title[lang], lang, sheet.ru)}</p>` : ""}</div><img class="sheet-cover" src="${coverImage(sheet)}" alt="" width="144" height="96"></header>
    <div class="worksheet-body">${tasks(sheet, lang)}</div>
  </article>`

/** How the workbook shows its pages: to fill in on screen, empty for a pen, or with all answers. */
export type Mode = "fill" | "blank" | "key"
/** A sheet as one page of paper. */
export function onPaper(sheet: Sheet, lang: Native, mode: Mode, side: "left" | "right") {
  const part = partOf(sheet)
  return `<div class="workbook-page"><article class="worksheet ${mode === "fill" ? "ws-practice" : ""}" data-page="${side}" ${mode === "key" ? 'data-answers="shown"' : ""} ${mode === "fill" ? stored(sheet) : ""} ${attributes(sheet, lang)}>
    <header class="ws-page-header" data-variant="${part.id === "letters" ? "notebook" : "tab"}"><span class="ws-page-header-unit">${numberOf(sheet)}</span><h2 class="ws-page-header-topic">${titleOf(sheet, lang)} ${sheet.ru ? speaker(sheet.ru, lang, false, sheet.title[lang]) : meaningSpeaker(sheet.title[lang], lang, "", true)} <span class="worksheet-answers-label">${lang === "de" ? "Lösungen" : "Solutions"}</span></h2>${sheet.ru ? `<p class="ws-page-header-label">${sheet.title[lang]} ${meaningSpeaker(sheet.title[lang], lang, sheet.ru)}</p>` : ""}</header>
    <div class="worksheet-body">${tasks(sheet, lang)}</div>
    <footer class="ws-page-footer" data-variant="${part.id === "letters" ? "pencil" : "corner"}"><p class="ws-page-footer-topic">SlovaLibre · ${part.level} ${part.name[lang]}</p><p class="ws-page-number"></p></footer>
  </article></div>`
}
/** More entries than this are too small to read on the title page. */
const onTitlePage = 60
/** The title page: a name to write in and the contents. A thick workbook gets two more pages for them, so the first sheet still lies on the left. */
export function frontPage(sheets: Sheet[], lang: Native) {
  const groups = parts.filter((part) => part.sheets.some((sheet) => sheets.includes(sheet)))
  const thick = sheets.length > onTitlePage
  const pageOf = (sheet: Sheet) => sheets.indexOf(sheet) + (thick ? 4 : 2)
  const contents = ({ level, name, sheets: own }: Part) =>
    `<section class="book-contents"><h3>${level} · ${name[lang]}</h3><ol>${own.filter((sheet) => sheets.includes(sheet)).map((sheet) => `<li><span class="book-number">${numberOf(sheet)}</span> <span>${titleOf(sheet, lang)}${sheet.ru ? ` <small>${sheet.title[lang]}</small>` : ""}</span> <b>${pageOf(sheet)}</b></li>`).join("")}</ol></section>`
  const page = (side: "left" | "right", label: string, header: string, body: string) =>
    `<div class="workbook-page"><article class="worksheet" data-page="${side}" data-tone="violet" lang="${lang}" aria-label="${label}">
    ${header}
    <div class="worksheet-body">${body}</div>
    <footer class="ws-page-footer" data-variant="line"><p class="ws-page-footer-topic">SlovaLibre</p><p class="ws-page-number"></p></footer>
  </article></div>`
  // A thick workbook names its goals beside the levels below.
  const goals = thick ? "" : `<ul class="ws-page-header-goals" aria-label="${lang === "de" ? "Das lernst du" : "What you learn"}">${groups.flatMap(({ goals }) => goals.map((goal) => `<li>${goal[lang]}</li>`)).join("")}</ul>`
  const levels = [...new Set([groups[0], groups.at(-1)!].map(({ level }) => level))].join("–")
  const title = `<header class="ws-page-header" data-variant="opener"><span class="ws-page-header-unit"><small>SlovaLibre</small> ${levels}</span><h1 class="ws-page-header-topic">${lang === "de" ? "Mein Russisch-Arbeitsheft" : "My Russian workbook"}</h1><img class="ws-page-header-art" src="scenes/view-exercises.svg" alt="">${goals}</header>`
  const name = '<dl class="worksheet-fields"><div><dt>Name</dt><dd></dd></div></dl>'
  const heading = lang === "de" ? "Inhalt" : "Contents"
  if (!thick) return page("right", lang === "de" ? "Titelseite und Inhalt" : "Title page and contents", title, name + groups.map(contents).join(""))
  const chapters = `<section class="book-contents book-parts"><h3>${heading}</h3><ol>${groups.map(({ level, name, goals, sheets: [first] }) => `<li><b>${level}</b> <span>${name[lang]}${goals.map((goal) => `<small>${goal[lang]}</small>`).join("")}</span> <b>${pageOf(first)}</b></li>`).join("")}</ol></section>`
  const header = `<header class="ws-page-header" data-variant="tab"><h2 class="ws-page-header-topic">${heading}</h2></header>`
  // Both halves hold about the same number of sheets.
  const half = groups.findIndex((_, i) => groups.slice(0, i + 1).flatMap(({ sheets }) => sheets).length * 2.2 >= sheets.length) + 1
  return (
    page("right", lang === "de" ? "Titelseite" : "Title page", title, name + chapters) +
    page("left", heading + " 1", header, groups.slice(0, half).map(contents).join("")) +
    page("right", heading + " 2", header, groups.slice(half).map(contents).join(""))
  )
}
export type { Sheet }
