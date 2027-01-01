import { course } from "../courses/chosen"
import { marked, t, told } from "../i18n"
import type { Native } from "../languages"
import { picture } from "../learning/content"
import { answersKey } from "./answers"
import { find, keepLetters, meaningSpeaker, speaker, type Part, type Sheet } from "./sheet"

export type { Part }
export type PartId = Part["id"]
/** The sheets belong to the course and load with this module. */
export const { parts, title: bookTitle } = await course.sheets()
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
const explained = (sheet: Sheet, lang: Native) => told(sheet.title.say, lang)
/** The heading: in the language of the course from level A1 on, then with its meaning below. */
export const titleOf = (sheet: Sheet, lang: Native) => (sheet.text ? `<span lang="${course.language}">${keepLetters(sheet.text)}</span>` : keepLetters(explained(sheet, lang)))
/** The title reads itself aloud, and below level A1 its explanation. */
const titleSpeaker = (sheet: Sheet, lang: Native) => (sheet.text ? speaker(sheet.text, lang, false, explained(sheet, lang)) : meaningSpeaker(marked(sheet.title.say, lang), lang, "", true))
const subtitle = (sheet: Sheet, lang: Native) => `${explained(sheet, lang)} ${meaningSpeaker(marked(sheet.title.say, lang), lang, sheet.text!)}`
const attributes = (sheet: Sheet, lang: Native) =>
  `data-tone="${sheet.tone}" data-variant="${partOf(sheet).id === "letters" ? "primer" : "textbook"}" data-sheet="${sheet.id}" lang="${lang}" aria-label="${numberOf(sheet)}. ${explained(sheet, lang)}"`
/** defuss-shadcn stores the answers itself. */
const stored = (sheet: Sheet) => `data-persist="local" data-persist-key="${answersKey(sheet.id)}"`

/** A sheet to solve in the app. */
export const onScreen = (sheet: Sheet, lang: Native) =>
  `<article class="worksheet ws-practice" data-size="fit" ${stored(sheet)} ${attributes(sheet, lang)}>
    <header class="worksheet-head"><div><p class="worksheet-kicker"><span class="worksheet-level">${partOf(sheet).level}</span> ${numberOf(sheet)} / ${partOf(sheet).sheets.length}</p><h2 class="worksheet-title">${titleOf(sheet, lang)} ${titleSpeaker(sheet, lang)}<span class="worksheet-answers-label">${t("Solutions", undefined, lang)}</span></h2>${sheet.text ? `<p class="worksheet-subtitle">${subtitle(sheet, lang)}</p>` : ""}</div><img class="sheet-cover" src="${coverImage(sheet)}" alt="" width="144" height="96"></header>
    <div class="worksheet-body">${tasks(sheet, lang)}</div>
  </article>`

/** How the workbook shows its pages: to fill in on screen, empty for a pen, or with all answers. */
export type Mode = "fill" | "blank" | "key"
/** A sheet as one page of paper. */
export function onPaper(sheet: Sheet, lang: Native, mode: Mode, side: "left" | "right") {
  const part = partOf(sheet)
  return `<div class="workbook-page"><article class="worksheet ${mode === "fill" ? "ws-practice" : ""}" data-page="${side}" ${mode === "key" ? 'data-answers="shown"' : ""} ${mode === "fill" ? stored(sheet) : ""} ${attributes(sheet, lang)}>
    <header class="ws-page-header" data-variant="${part.id === "letters" ? "notebook" : "tab"}"><span class="ws-page-header-unit">${numberOf(sheet)}</span><h2 class="ws-page-header-topic">${titleOf(sheet, lang)} ${titleSpeaker(sheet, lang)} <span class="worksheet-answers-label">${t("Solutions", undefined, lang)}</span></h2>${sheet.text ? `<p class="ws-page-header-label">${subtitle(sheet, lang)}</p>` : ""}</header>
    <div class="worksheet-body">${tasks(sheet, lang)}</div>
    <footer class="ws-page-footer" data-variant="${part.id === "letters" ? "pencil" : "corner"}"><p class="ws-page-footer-topic">SlovaLibre · ${part.level} ${told(part.name.say, lang)}</p><p class="ws-page-number"></p></footer>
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
    `<section class="book-contents"><h3>${level} · ${told(name.say, lang)}</h3><ol>${own.filter((sheet) => sheets.includes(sheet)).map((sheet) => `<li><span class="book-number">${numberOf(sheet)}</span> <span>${titleOf(sheet, lang)}${sheet.text ? ` <small>${explained(sheet, lang)}</small>` : ""}</span> <b>${pageOf(sheet)}</b></li>`).join("")}</ol></section>`
  const page = (side: "left" | "right", label: string, header: string, body: string) =>
    `<div class="workbook-page"><article class="worksheet" data-page="${side}" data-tone="violet" lang="${lang}" aria-label="${label}">
    ${header}
    <div class="worksheet-body">${body}</div>
    <footer class="ws-page-footer" data-variant="line"><p class="ws-page-footer-topic">SlovaLibre</p><p class="ws-page-number"></p></footer>
  </article></div>`
  // A thick workbook names its goals beside the levels below.
  const goals = thick ? "" : `<ul class="ws-page-header-goals" aria-label="${t("What you learn", undefined, lang)}">${groups.flatMap(({ goals }) => goals.map((goal) => `<li>${told(goal.say, lang)}</li>`)).join("")}</ul>`
  const levels = [...new Set([groups[0], groups.at(-1)!].map(({ level }) => level))].join("–")
  const title = `<header class="ws-page-header" data-variant="opener"><span class="ws-page-header-unit"><small>SlovaLibre</small> ${levels}</span><h1 class="ws-page-header-topic">${told(bookTitle.say, lang)}</h1><img class="ws-page-header-art" src="scenes/view-exercises.svg" alt="">${goals}</header>`
  const name = '<dl class="worksheet-fields"><div><dt>Name</dt><dd></dd></div></dl>'
  const heading = t("Contents", undefined, lang)
  if (!thick) return page("right", t("Title page and contents", undefined, lang), title, name + groups.map(contents).join(""))
  const chapters = `<section class="book-contents book-parts"><h3>${heading}</h3><ol>${groups.map(({ level, name, goals, sheets: [first] }) => `<li><b>${level}</b> <span>${told(name.say, lang)}${goals.map((goal) => `<small>${told(goal.say, lang)}</small>`).join("")}</span> <b>${pageOf(first)}</b></li>`).join("")}</ol></section>`
  const header = `<header class="ws-page-header" data-variant="tab"><h2 class="ws-page-header-topic">${heading}</h2></header>`
  // Both halves hold about the same number of sheets.
  const half = groups.findIndex((_, i) => groups.slice(0, i + 1).flatMap(({ sheets }) => sheets).length * 2.2 >= sheets.length) + 1
  return (
    page("right", t("Title page", undefined, lang), title, name + chapters) +
    page("left", heading + " 1", header, groups.slice(0, half).map(contents).join("")) +
    page("right", heading + " 2", header, groups.slice(half).map(contents).join(""))
  )
}
export type { Sheet }
