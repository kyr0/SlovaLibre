import { course } from "../courses/chosen"
import { marked, meaning, t, told, unmarked, type Key, type Told, type Values } from "../i18n"
import type { Native } from "../languages"
import { letters, letterWords } from "../learning/alphabet"
import { firstWords, phrases, picture, words } from "../learning/content"
import type { Phrase } from "../learning/scene"
import { around, blank } from "./aloud"

const { language, target } = course
/** A text for the learner, in English. i18n/ has it in their language. */
export type Text = { say: Told; values?: Values }
export const say = (text: Told, values?: Values): Text => ({ say: text, values })
/** An instruction that every course can use. */
const task = (text: Key, values?: Values) => say(text, values)
const inWords = (text: Text, lang: Native) => told(text.say, lang, text.values)
type Place = { id: string; number: number }
/** One exercise. It draws itself as markup of defuss-shadcn, which prints and which its Practice component makes interactive. */
export type Task = (lang: Native, place: Place) => string
export type Tone = "teal" | "blue" | "violet" | "rose" | "red" | "orange" | "green"
export type Sheet = {
  id: string
  title: Text
  /** The title in the language of the course, from level A1 on. */
  text?: string
  /** The word whose picture stands for the sheet. */
  cover: string
  tone: Tone
  tasks: Task[]
}
/** `goals` stand on the title page of the workbook. */
export type Part = { id: "letters" | "a1" | "a2" | "b1" | "b2"; level: string; name: Text; goals: Text[]; sheets: Sheet[] }

const esc = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;")
/** The first entry wins: a word of the alphabet has the clearest picture. */
const known = new Map<string, Phrase>()
for (const phrase of [...letterWords, ...firstWords, ...words, ...phrases]) for (const text of [phrase.text, target.headword(phrase.text)]) if (!known.has(text)) known.set(text, phrase)
export function find(text: string) {
  const phrase = known.get(text)
  if (!phrase) throw Error("No word or sentence of the app: " + text)
  return phrase
}
/** Mix a list in an order that never changes, so stored answers still fit. The result differs from the given order. */
export function mix<T>(list: T[], seed: string): T[] {
  let state = 7
  for (const char of seed) state = (state * 31 + char.codePointAt(0)!) % 2147483647
  const mixed = [...list]
  for (let i = mixed.length - 1; i > 0; i--) {
    state = (state * 48271) % 2147483647
    const j = state % (i + 1)
    ;[mixed[i], mixed[j]] = [mixed[j], mixed[i]]
  }
  return mixed.length > 1 && mixed.every((item, i) => item === list[i]) ? [...mixed.slice(1), mixed[0]] : mixed
}

/** Single letters stay in one line: `Old friends: А К М О Т`. */
export const keepLetters = (text: string) => text.replace(/(?<!:) (?=\S(?: |$))/g, "\u00a0")
/** The font has no stress marks. The app draws them over the vowel. */
const accents = (html: string) => html.replace(/(\p{L})\u0301/gu, '<span class="stress">$1</span>')
const own = (text: string) => `<span lang="${language}">${accents(esc(text))}</span>`
/** Reads a word or sentence aloud in the app. Paper leaves it out. `hidden` keeps the text out of the label and off the avatar, because it is the answer. */
export const speaker = (text: string, lang: Native, hidden = false, sense = known.has(text) ? meaning(known.get(text)!, lang) : "") =>
  `<button type="button" class="ws-say" data-action="sheet-say" data-say="${esc(text)}" data-meaning="${esc(sense)}" ${hidden ? 'data-secret="true"' : ""} aria-label="${t("Read aloud", undefined, lang)}${hidden ? "" : ": " + esc(text)}"></button>`
/**
 * Reads a translation or an explanation aloud, where *stars* mark the words of the course. `text` is what it explains. `hidden` keeps
 * that off the avatar while it still has gaps.
 */
export const meaningSpeaker = (sense: string, lang: Native, text: string, hidden = false) =>
  `<button type="button" class="ws-say" data-action="sheet-meaning" data-say="${esc(text)}" data-meaning="${esc(sense)}" ${hidden ? 'data-secret="true"' : ""} aria-label="${t("Read translation aloud", undefined, lang)}: ${esc(unmarked(sense))}"></button>`
/** A text in the learner's language with its speaker. Explanations may contain words of the course. */
const native = (text: Text, lang: Native) =>
  text.say ? `${accents(esc(inWords(text, lang)))} ${meaningSpeaker(marked(text.say, lang, text.values), lang, "", true)}` : ""
/** Muted translation behind a text. */
const gloss = (sense: string, lang: Native, text: string, hidden = false) =>
  `<small class="ws-gloss">${esc(sense)} ${meaningSpeaker(sense, lang, text, hidden)}</small>`
/** A picture and the speaker that names it, on request with the one for the word itself. */
const image = (word: string, lang: Native, attributes = "", first = "") => {
  const phrase = find(word)
  const sense = meaning(phrase, lang)
  return `<figure class="ws-picture" ${attributes}><img src="${picture(phrase).slice(1)}" alt="${esc(sense)}" width="144" height="96" loading="lazy" decoding="async">${first}${meaningSpeaker(sense, lang, word, true)}</figure>`
}
const section = (kind: string, attributes: string, how: Text, body: string, lang: Native, { number }: Place) =>
  `<section class="${kind}" ${attributes}><header class="ws-task-head"><span class="ws-task-number">${number}</span><p class="ws-task-instruction">${native(how, lang)}</p></header>${body}</section>`

/** A text as most people type it, such as е for ё. Capitals stay. */
const looser = (text: string) => Array.from(text, (char) => (char === char.toLowerCase() ? target.loose(char) : target.loose(char).toUpperCase())).join("")
/** Other spellings that are right as well: е for ё, and a small or capital first letter. */
function spellings(answer: string, others: string[] = [], exact = false) {
  const all = [answer, ...others].flatMap((text) => {
    const first = text.charAt(0)
    const cases = exact ? [text] : [text, first.toLowerCase() + text.slice(1), first.toUpperCase() + text.slice(1)]
    return cases.flatMap((form) => [form, looser(form)])
  })
  return [...new Set(all)].filter((text) => text !== answer).join("|")
}
type GapOptions = { example?: boolean; size?: string; others?: string[]; exact?: boolean }
const gap = (answer: string, { example, size, others, exact }: GapOptions = {}) =>
  `<span class="ws-gap" lang="${language}" data-solution="${esc(answer)}" data-accept="${esc(spellings(answer, others, exact))}" ${size ? `data-size="${size}"` : ""} ${example ? "data-example" : ""}></span>`

/** `Я {живу} здесь.` has a gap. `{!живу}` is solved as an example, `{а/б}` accepts both. */
const gaps = /\{(!?)([^{}]+)\}/g
const answersIn = (text: string) =>
  Array.from(text.matchAll(gaps), ([, example, answer]) => ({ example: !!example, answer: answer.split("/")[0] }))
const filled = (text: string) => text.replace(gaps, (_, __, answer: string) => answer.split("/")[0])
function withGaps(text: string, options: GapOptions = {}) {
  let html = ""
  let at = 0
  for (const match of text.matchAll(gaps)) {
    const [answer, ...others] = match[2].split("/")
    const end = match.index + match[0].length
    // A comma or full stop stays in the line of its gap.
    const [sign] = /^[.,!?:;…»)]*/.exec(text.slice(end))!
    const field = gap(answer, { ...options, others, example: !!match[1] })
    html += own(text.slice(at, match.index)) + (sign ? `<span class="ws-keep">${field}${own(sign)}</span>` : field)
    at = end + sign.length
  }
  return html + own(text.slice(at))
}
/** A text of the course, perhaps with gaps, and its speaker. That one pauses at an empty gap and reads a filled one. */
function line(text: string, lang: Native, options?: GapOptions, sense?: string) {
  const html = withGaps(text, options)
  // A gap inside a word: the learner hears the whole word and writes the missing letters.
  if (/\p{L}\{|\}\p{L}/u.test(text)) return `${html} ${speaker(filled(text), lang, true, sense)}`
  const said = text.replace(gaps, blank)
  if (!target.knows(said)) return html
  if (said === text) return `${html} ${speaker(text, lang, false, sense)}`
  // "о ___" has nothing to read before the gap is filled.
  const button = speaker(said, lang, false, sense)
  return `<span class="ws-line">${html}</span> ${around(said).length ? button : button.replace("<button", "<button data-bare")}`
}
/** `text|its meaning in English`. Without one the app must know the sentence. `text|` has none. */
function parts(row: string, lang: Native) {
  const [text, sense] = row.split("|")
  if (sense === undefined) return { text, sense: meaning(find(filled(text)), lang) }
  return { text, sense: sense ? told(sense, lang) : undefined }
}
const translated = (row: string, lang: Native, options?: GapOptions) => {
  const { text, sense } = parts(row, lang)
  return line(text, lang, options, sense) + (sense ? " " + gloss(sense, lang, filled(text), !!answersIn(text).length) : "")
}
/** A word to tap, with its speaker. */
const chip = (word: string, lang: Native, attributes = "") => `<li ${attributes}>${esc(word)} ${speaker(word, lang)}</li>`
/** The words for the gaps in a mixed order, and some that fit nowhere. */
function bank(texts: string[], lang: Native, extra: string[] = [], variant = "") {
  const answers = texts.flatMap(answersIn)
  const used = answers.filter(({ example }) => example).map(({ answer }) => answer)
  const list = [
    ...answers.filter(({ example }) => !example).map(({ answer }) => ({ word: answer, spare: false })),
    ...extra.map((word) => ({ word, spare: true })),
  ]
  return `<ul class="ws-word-bank" lang="${language}" ${variant ? `data-variant="${variant}"` : ""}>${used.map((word) => chip(word, lang, 'data-state="used"')).join("")}${mix(list, texts.join()).map(({ word, spare }) => chip(word, lang, spare ? "data-distractor" : "")).join("")}</ul>`
}

type Options = { how?: Text; extra?: string[] }

/** Letters and words to draw over. Above a letter stands a word that begins with it or contains it. `strokes` draws the script of the course. */
export const tracing =
  (strokes: (text: string) => { path: string; box: number[] }) =>
  (texts: string[], how = task("Trace the letters. Start where you see a 1.")): Task =>
  (lang, place) => {
    const cells = texts.map((text) => {
      const { path, box } = strokes(text)
      const starts = Array.from(path.matchAll(/M(-?[\d.]+) (-?[\d.]+)/g), ([, x, y], i) => ({ x: Number(x), y: Number(y), i }))
      const numbers = text.length > 3 ? [] : starts.map(({ x, y, i }) => {
        // Strokes that start at the same place get their numbers side by side.
        const before = starts.slice(0, i).filter((other) => Math.hypot(other.x - x, other.y - y) < 9).length
        return `<text x="${x - 9 + before * 10}" y="${y - 6}" data-decor>${i + 1}</text>`
      })
      const example = letters.find(({ letter }) => letter === text[0] && text[1] === " ")?.words[0].text
      return `<li><p class="ws-draw-grid-prompt">${example ? `<span>${own(text)} ${speaker(text, lang)}</span>` : ""}<span>${own(example ?? text)} ${speaker(example ?? text, lang)}</span>${gloss(meaning(find(example ?? text), lang), lang, example ?? text)}</p><div class="ws-trace" data-size="fill" data-tolerance="7"><svg viewBox="${box.join(" ")}" role="img" aria-label="${text}"><line data-decor x1="${box[0]}" x2="${box[0] + box[2]}" y1="100" y2="100"/>${numbers.join("")}<path d="${path}"/></svg></div></li>`
    })
    return section("ws-draw-grid", 'data-columns="3" data-size="sm"', how, `<ul class="ws-draw-grid-cells">${cells.join("")}</ul>`, lang, place)
  }

/** One right option for each picture. `кот: Т К М` has the letter К, `кот: кит кот` the word. The right one is the start of the word or the word. */
const pickFor = (rows: string[], how: Text, variant: "syllable" | "words", columns: number): Task =>
  (lang, place) => {
    const items = rows.map((row, i) => {
      const [word, list] = row.split(": ")
      const options = list.split(" ")
      const right = options.find((option) => option === word) ?? options.find((option) => word.toLowerCase().startsWith(option.toLowerCase()))
      if (!right) throw Error("No right option in " + row)
      const choice = (option: string) =>
        `<label class="ws-choice" ${option === right ? "data-correct" : ""} ${variant === "syllable" ? 'data-variant="syllable"' : ""}><input type="radio" name="${place.id}-${i}"> ${own(option)} ${speaker(option, lang)}</label>`
      return `<li>${image(word, lang, "", speaker(word, lang, true))}<fieldset class="ws-picture-choice-options" aria-label="${esc(meaning(find(word), lang))}">${options.map(choice).join("")}</fieldset></li>`
    })
    return section("ws-picture-choice", `data-variant="${variant}" data-columns="${columns}"`, how, `<ul class="ws-picture-choice-items">${items.join("")}</ul>`, lang, place)
  }
export const firstLetter = (rows: string[], how = task("Which letter does the word start with?")) =>
  pickFor(rows, how, "syllable", 3)
export const whichWord = (rows: string[], how = task("Which word fits the picture?")) => pickFor(rows, how, "words", 3)

/** A picture with a word or sentence below it that has gaps. The picture shows the first word unless `кот: ` names another one. */
export const pictureGaps =
  (rows: string[], { how = task("Complete the words with the letters from the list."), extra, size = "end" }: Options & { size?: string } = {}): Task =>
  (lang, place) => {
    const texts = rows.map((row) => row.split(": ").at(-1)!)
    const items = rows.map((row, i) => {
      const word = row.includes(": ") ? row.split(": ")[0] : filled(row)
      const text = texts[i]
      const sense = text.includes("|") ? parts(text, lang).sense : undefined
      const shown = withGaps(text.split("|")[0], { size }) + (sense ? " " + gloss(sense, lang, filled(text.split("|")[0]), true) : "")
      return `<li>${image(word, lang)}<p class="ws-picture-gaps-text">${shown} ${speaker(filled(text.split("|")[0]), lang, true, sense)}</p></li>`
    })
    return section("ws-picture-gaps", 'data-variant="grid"', how, bank(texts, lang, extra) + `<ol class="ws-picture-gaps-items">${items.join("")}</ol>`, lang, place)
  }

/** Numbered sentences with gaps and the words for them. */
export const fill =
  (rows: string[], { how = task("Complete the sentences with the words from the list."), extra, size, exact }: Options & { size?: string; exact?: boolean } = {}): Task =>
  (lang, place) =>
    section("ws-gap-text", 'data-variant="sentences"', how, bank(rows.map((row) => row.split("|")[0]), lang, extra) + `<ol class="ws-gap-text-items">${rows.map((row) => `<li>${translated(row, lang, { size, exact })}</li>`).join("")}</ol>`, lang, place)

/** A running text with gaps. */
export const story =
  (text: string, { how = task("Complete the text."), extra, size, exact }: Options & { size?: string; exact?: boolean } = {}): Task =>
  (lang, place) =>
    section("ws-gap-text", "", how, bank([text], lang, extra) + `<p class="ws-gap-text-body">${line(text, lang, { size, exact })}</p>`, lang, place)

/** `Анна: Как {дела}?|How are things?` */
export const dialogue =
  (rows: string[], { how = task("Complete the dialogue."), extra }: Options = {}): Task =>
  (lang, place) => {
    const lines = rows.map((row) => row.split(/: (.*)/s))
    return section("ws-gap-text", 'data-variant="dialogue"', how, bank(lines.map(([, said]) => said.split("|")[0]), lang, extra) + `<dl class="ws-gap-text-dialogue">${lines.map(([who, said]) => `<dt lang="${language}">${esc(who)}</dt><dd>${translated(said, lang)}</dd>`).join("")}</dl>`, lang, place)
  }

/** What stands on one side of a pair: a word of the course, a text in the learner's language, or a picture. */
export type Side = string | Text | { show: string }
const side = (value: Side, lang: Native) =>
  typeof value === "string" ? own(value) + (target.knows(value) ? " " + speaker(value, lang) : "") : "show" in value ? image(value.show, lang, 'data-size="sm"') : native(value, lang)
/** Two lists to connect. `extra` items on the right fit nowhere. */
export const match =
  (pairs: [Side, Side][], { how = task("What belongs together? Connect the pairs."), extra = [], variant = "list" }: { how?: Text; extra?: Side[]; variant?: "list" | "across" } = {}): Task =>
  (lang, place) => {
    const right = mix([...pairs.map(([, value]) => value), ...extra], place.id)
    const letter = (value: Side) => "abcdefghijkl"[right.indexOf(value)]
    const item = (key: string | number, value: Side) => `<li><span class="ws-matching-key">${key}</span> ${side(value, lang)}</li>`
    return section(
      "ws-matching",
      `data-variant="${variant}"`,
      how,
      `<div class="ws-matching-columns"><ol class="ws-matching-left">${pairs.map(([value], i) => item(i + 1, value)).join("")}</ol><ol class="ws-matching-right">${right.map((value) => item(letter(value), value)).join("")}</ol></div><ol class="ws-matching-answers">${pairs.map(([, value], i) => `<li>${i + 1} <span class="ws-answer-box" data-key="${letter(value)}"></span></li>`).join("")}</ol>`,
      lang,
      place,
    )
  }
/** Pictures and word cards to connect. */
export const matchPictures =
  (list: string[], how = task("Read the words and connect them with the pictures.")): Task =>
  (lang, place) =>
    section(
      "ws-matching",
      'data-variant="cards"',
      how,
      `<div class="ws-matching-columns"><ul class="ws-matching-left">${list.map((word) => `<li data-key="${word}">${image(word, lang)}</li>`).join("")}</ul><ul class="ws-matching-right">${mix(list, place.id).map((word) => `<li><span class="ws-word-card" data-variant="outline" lang="${language}">${esc(word)} ${speaker(word, lang)}</span></li>`).join("")}</ul></div>`,
      lang,
      place,
    )

/** Where to cross a picture that is 400 wide. */
const mark = (x: number, y: number, height: number) => `<span class="ws-picture-mark" style="--ws-picture-x:${x / 4}%;--ws-picture-y:${(y / height) * 100}%"></span>`
/** Twelve pictures, some to cross. */
export const board =
  (how: Text, right: string[], wrong: string[]): Task =>
  (lang, place) => {
    const columns = 4
    const all = mix([...right, ...wrong], place.id)
    // Below each picture is room for its speakers.
    const [width, tall, height] = [100, 68, 94]
    const total = Math.ceil(all.length / columns) * height
    const at = (i: number) => ({ x: (i % columns) * width, y: Math.floor(i / columns) * height })
    const pictures = all.map((word, i) => {
      const { x, y } = at(i)
      return `<image href="${picture(find(word)).slice(1)}" x="${x + 2}" y="${y + 2}" width="${width - 4}" height="${tall - 4}"/>`
    })
    const marks = right.map((word) => {
      const { x, y } = at(all.indexOf(word))
      return mark(x + width / 2, y + tall / 2, total)
    })
    const names = all.map((word) => meaning(find(word), lang)).join(", ")
    const speakers = all.map((word, i) => {
      const { x, y } = at(i)
      return `<span class="ws-board-speakers" style="left:${x / 4}%;top:${((y + tall) / total) * 100}%;height:${((height - tall) / total) * 100}%">${speaker(word, lang)}${meaningSpeaker(meaning(find(word), lang), lang, word)}</span>`
    })
    return section("ws-picture-search", "", how, `<div class="ws-picture-search-body"><figure class="ws-picture" data-tolerance="12"><svg viewBox="0 0 400 ${total}" role="img" aria-label="${esc(names)}">${pictures.join("")}</svg>${marks.join("")}${speakers.join("")}</figure></div>`, lang, place)
  }
/** Find every copy of a letter among others that look alike. */
export const hunt =
  (letter: string, others: string, count = 6): Task =>
  (lang, place) => {
    const [columns, rows, height] = [9, 4, 210]
    const cells = mix(Array.from({ length: columns * rows }, (_, i) => i), place.id + letter)
    const wrong = Array.from({ length: columns * rows - count - 2 }, (_, i) => others[i % others.length])
    const placed = [...Array.from({ length: count }, () => letter), ...wrong].map((char, i) => {
      const turn = ((cells[i] * 37) % 50) - 25
      const x = 24 + (cells[i] % columns) * 44 + ((cells[i] * 13) % 9) - 4
      const y = 27 + Math.floor(cells[i] / columns) * 52 + ((cells[i] * 17) % 11) - 5
      return { char, x, y, turn, size: 26 + ((cells[i] * 7) % 4) * 4, right: i < count }
    })
    const text = placed.map(({ char, x, y, turn, size }) => `<text x="${x}" y="${y}" font-size="${size}" transform="rotate(${turn} ${x} ${y})" text-anchor="middle" dominant-baseline="central">${char}</text>`)
    const how = task("Find every *{letter}* and mark it with a cross. There are {count}.", { letter, count })
    return section("ws-picture-search", "", how, `<div class="ws-picture-search-body"><figure class="ws-picture ws-hunt" data-tolerance="6"><svg viewBox="0 0 400 ${height}" role="img" aria-label="${letter}">${text.join("")}</svg>${placed.filter(({ right }) => right).map(({ x, y }) => mark(x, y, height)).join("")}</figure></div>`, lang, place)
  }

/** Words to sort into columns, in any order within a column. The first word is solved as an example. */
export const sort =
  (columns: [Side, string[]][], { how = task("Sort the words into the table.") }: { how?: Text } = {}): Task =>
  (lang, place) => {
    const rows = Math.max(...columns.map(([, list]) => list.length))
    const all = columns.flatMap(([, list]) => list)
    const [example] = all
    const items = mix(all.slice(1), place.id)
    const cell = (list: string[], word?: string) =>
      word === undefined ? "" : gap(word, { example: word === example, others: list.filter((other) => other !== word && other !== example), exact: true })
    return section(
      "ws-category-table",
      "",
      how,
      `<ul class="ws-word-bank" lang="${language}">${chip(example, lang, 'data-state="used"')}${items.map((word) => chip(word, lang)).join("")}</ul><table class="ws-category-table-table"><colgroup>${columns.map((_, i) => `<col data-tone="${i + 1}">`).join("")}</colgroup><thead><tr>${columns.map(([name]) => `<th scope="col">${side(name, lang)}</th>`).join("")}</tr></thead><tbody>${Array.from({ length: rows }, (_, i) => `<tr>${columns.map(([, list]) => `<td>${cell(list, list[i])}</td>`).join("")}</tr>`).join("")}</tbody></table>`,
      lang,
      place,
    )
  }
/** A table of forms with gaps. The first cell of a row is its name. */
export const paradigm =
  (head: Side[], rows: string[][], { how = task("Complete the table."), extra }: Options = {}): Task =>
  (lang, place) =>
    section(
      "ws-category-table",
      'data-variant="boxed"',
      how,
      bank(rows.flat(), lang, extra) +
        `<table class="ws-category-table-table"><thead><tr>${head.map((name) => `<th scope="col">${side(name, lang)}</th>`).join("")}</tr></thead><tbody>${rows.map(([name, ...cells]) => `<tr><th scope="row">${line(name, lang)}</th>${cells.map((cell) => `<td>${line(cell, lang)}</td>`).join("")}</tr>`).join("")}</tbody></table>`,
      lang,
      place,
    )
/** Pairs of forms: `стол – {столы}`. A name that stands in the language of the learner comes as a text in front of its gap. */
export const forms =
  (rows: (string | [Text, string])[], { how = task("Write the matching form."), extra, columns = 2, exact }: Options & { columns?: number; exact?: boolean } = {}): Task =>
  (lang, place) =>
    section("ws-word-forms", `data-variant="pairs" data-columns="${columns}"`, how, bank(rows.map((row) => (typeof row === "string" ? row : row[1])), lang, extra) + `<ul class="ws-word-forms-items">${rows.map((row) => `<li>${typeof row === "string" ? line(row, lang, { size: "sm", exact }) : `${esc(inWords(row[0], lang))} – ${withGaps(row[1], { size: "sm", exact })}`}</li>`).join("")}</ul>`, lang, place)

/** The items in their right order. The sheet mixes them. */
export const order =
  (rows: string[], how: Text): Task =>
  (lang, place) => {
    const items = mix(rows, place.id)
    const label = (row: string) => "ABCDEFGHIJ"[items.indexOf(row)]
    return section(
      "ws-ordering",
      "",
      how,
      `<ul class="ws-ordering-items">${items.map((row) => `<li><span class="ws-ordering-label">${label(row)}</span> <span>${translated(row, lang)}</span></li>`).join("")}</ul><ol class="ws-ordering-answers">${rows.map((row, i) => `<li>${i + 1}. <span class="ws-answer-box" data-key="${label(row)}"></span></li>`).join("")}</ol>`,
      lang,
      place,
    )
  }

/** Mixed words to put into a sentence. `в_Москве` stays together, `;` separates another right order. */
export const build =
  (rows: string[], how = task("Put the words in the right order.")): Task =>
  (lang, place) => {
    const items = rows.map((row) => {
      const [orders, sense] = row.split("|")
      const [main, ...others] = orders.split(";")
      const sentence = main.replaceAll("_", " ")
            const tiles = main.replace(/[.!?]+$/, "").split(" ").map((tile, i) => {
        const text = tile.replaceAll("_", " ")
        return i ? text : target.inside(text)
      })
      const right = [sentence, ...others.map((text) => text.replaceAll("_", " "))]
      const accepted = right.flatMap((text) => [text, text.replace(/[.!?]+$/, "")]).flatMap((text) => [text, looser(text)])
      return `<li>${gloss(sense === undefined ? meaning(find(sentence), lang) : told(sense, lang), lang, sentence, true)}<ul class="ws-tiles" lang="${language}">${mix(tiles, sentence).map((tile) => chip(tile, lang)).join("")}</ul><div class="ws-write-lines" lang="${language}"><span data-solution="${esc(sentence)}" data-accept="${esc([...new Set(accepted)].filter((text) => text !== sentence).join("|"))}"></span></div></li>`
    })
    return section("ws-sentence-build", "", how, `<ol class="ws-sentence-build-items">${items.join("")}</ol>`, lang, place)
  }

/** Statements that are right or wrong. One in the language of the course can stand beside a picture: `кот: Это кот.` */
export const truth =
  (rows: [string | Text, boolean][], how = task("True or false?")): Task =>
  (lang, place) => {
    const [yes, no] = [t("true", undefined, lang), t("false", undefined, lang)]
    const statement = (value: string | Text) => {
      if (typeof value !== "string") return native(value, lang)
      const [first, rest] = value.split(": ")
      return rest ? `<span class="ws-beside">${image(first, lang, 'data-size="sm"')} <span>${translated(rest, lang)}</span></span>` : translated(value, lang)
    }
    const option = (i: number, label: string, right: boolean) =>
      `<td><label class="ws-choice" ${right ? "data-correct" : ""}><input type="radio" name="${place.id}-${i}" aria-label="${label}"></label></td>`
    return section(
      "ws-true-false",
      "",
      how,
      `<table class="ws-true-false-table"><thead><tr><th scope="col"></th><th scope="col">${yes}</th><th scope="col">${no}</th></tr></thead><tbody>${rows.map(([value, right], i) => `<tr><td>${statement(value)}</td>${option(i, yes, right)}${option(i, no, !right)}</tr>`).join("")}</tbody></table>`,
      lang,
      place,
    )
  }

/** A question and its options. The right one starts with `+`. `heard` reads the question aloud and never shows it. */
export type Question = [Side | { heard: string }, ...Side[]]
export const choose =
  (rows: Question[], how = task("Which answer is right?"), variant: "row" | "stacked" | "columns" = "row"): Task =>
  (lang, place) => {
    const items = rows.map(([question, ...options], i) => {
      const heard = typeof question === "object" && "heard" in question
      const asked = heard ? speaker(question.heard, lang, true) : side(question as Side, lang)
      const choice = (option: Side) => {
        const right = (typeof option === "string" ? option : "say" in option ? option.say : "").startsWith("+")
        const shown = !right ? option : typeof option === "string" ? option.slice(1) : say((option as Text).say.slice(1))
        return `<label class="ws-choice" ${right ? "data-correct" : ""}><input type="radio" name="${place.id}-${i}"> ${side(shown, lang)}</label>`
      }
      return `<li><p class="ws-choice-list-question">${asked}</p><fieldset class="ws-choice-list-options" aria-label="${i + 1}">${options.map(choice).join("")}</fieldset></li>`
    })
    const aloud = rows.some(([question]) => typeof question === "object" && "heard" in question)
    const paper = aloud ? `<p class="ws-paper">${t("On paper: have someone read the words from the solutions to you.", undefined, lang)}</p>` : ""
    return section("ws-choice-list", `data-variant="${variant}"`, how, paper + `<ol class="ws-choice-list-items">${items.join("")}</ol>`, lang, place)
  }

/** Short texts, each with a letter, and statements to match with them. */
export const read =
  (texts: { kind: "card" | "chat" | "mail" | "news" | "forum" | "notice"; title?: string; text: string }[], statements: [Text, string][] = [], how = task("Read the texts. Which text fits?")): Task =>
  (lang, place) => {
    const cards = texts.map(({ kind, title, text }, i) => {
      const spoken = text.replaceAll("\n", " ")
      return `<article class="ws-text-card" data-variant="${kind}">${texts.length > 1 ? `<span class="ws-text-card-label">${"ABCDEF"[i]}</span>` : ""}<div class="ws-text-card-body" lang="${language}">${title ? `<h3>${esc(title)} ${speaker(title, lang)}</h3>` : ""}<p>${text.split("\n").map(esc).join("<br>")} ${speaker(spoken, lang, true)}</p></div></article>`
    })
    const rows = statements.map(([statement, key]) => `<li><span>${native(statement, lang)}</span><span class="ws-answer-box" data-key="${key}"></span></li>`)
    return section("ws-reading", texts.length > 1 ? 'data-variant="columns"' : "", how, `<div class="ws-reading-texts">${cards.join("")}</div>${rows.length ? `<ol class="ws-reading-statements">${rows.join("")}</ol>` : ""}`, lang, place)
  }

/** Free writing with a suggestion in the solutions. Nothing is checked. */
export const write =
  ({ how, situation, points = [], help = [], lines = 4, model }: { how: Text; situation?: string; points?: Text[]; help?: (string | Text)[]; lines?: number; model: string }): Task =>
  (lang, place) => {
    const title = t("You can write", undefined, lang)
    return section(
      "ws-writing",
      situation ? 'data-variant="message"' : "",
      how,
      (situation ? `<p class="ws-writing-situation" lang="${language}">${esc(situation)} ${speaker(situation, lang)}</p>` : "") +
        (points.length ? `<ul class="ws-writing-points">${points.map((point) => `<li>${native(point, lang)}</li>`).join("")}</ul>` : "") +
        (help.length ? `<div class="ws-phrases" data-variant="card"><p class="ws-phrases-title">${title}</p><ul lang="${language}">${help.map((text) => `<li>${side(text, lang)}</li>`).join("")}</ul></div>` : "") +
        `<div class="ws-write-lines" lang="${language}">${"<span></span>".repeat(lines)}</div><div class="ws-model-answer"><p class="ws-model-answer-title">${t("Suggested answer", undefined, lang)}</p><p lang="${language}">${esc(model)} ${speaker(model, lang)}</p></div>`,
      lang,
      place,
    )
  }
/** Words to read and draw. Nothing is checked. */
export const draw =
  (list: string[], how = task("Read the word and draw it.")): Task =>
  (lang, place) =>
    section("ws-draw-grid", 'data-columns="3" data-size="sm"', how, `<ul class="ws-draw-grid-cells">${list.map((word) => `<li><p class="ws-draw-grid-prompt">${own(word)} ${speaker(word, lang)}</p></li>`).join("")}</ul>`, lang, place)

/** What the learner can do now, judged with faces. */
export const check =
  (statements: Text[]): Task =>
  (lang, place) => {
    const [good, ok, bad] = (["well", "so-so", "not yet"] as const).map((label) => t(label, undefined, lang))
    const face = (i: number, label: string, look: string) =>
      `<label><input type="radio" name="${place.id}-${i}" aria-label="${label}"><span class="ws-face" data-face="${look}"></span></label>`
    return section(
      "ws-self-check",
      "",
      task("Now I can …"),
      `<ul class="ws-self-check-items">${statements.map((text, i) => `<li><span>${native(text, lang)}</span><fieldset class="ws-face-scale" aria-label="${esc(inWords(text, lang))}">${face(i, good, "good")}${face(i, ok, "ok")}${face(i, bad, "bad")}</fieldset></li>`).join("")}</ul>`,
      lang,
      place,
    )
  }

/** The corner of a table whose first column names the rows. */
export const nothing = say("")
/** A rule to remember. It has no number, because there is nothing to do. */
export type Rule = { title: Text; text: Text; examples?: string[]; table?: { head: Side[]; rows: Side[][] } }
export function rule({ title, text, examples = [], table }: Rule): Task {
  const draw: Task = (lang) =>
    `<section class="ws-grammar" data-variant="boxed"><div class="ws-grammar-body"><header class="ws-task-head" data-variant="plain"><h3 class="ws-task-title">${native(title, lang)}</h3></header><p>${native(text, lang)}</p>${
      table
        ? `<table class="ws-grammar-table"><thead><tr>${table.head.map((name) => `<th scope="col">${side(name, lang)}</th>`).join("")}</tr></thead><tbody>${table.rows.map((cells) => `<tr>${cells.map((cell, i) => (i || table.head[0] !== nothing ? `<td>${side(cell, lang)}</td>` : `<th scope="row">${side(cell, lang)}</th>`)).join("")}</tr>`).join("")}</tbody></table>`
        : ""
    }${
      examples.length
        ? `<ul class="ws-grammar-examples">${examples
            .map((row) => {
              const { text: example, sense } = parts(row, lang)
              return `<li><b lang="${language}">${esc(example)}</b> ${speaker(example, lang, false, sense)}${sense ? `<span class="ws-grammar-gloss">${esc(sense)} ${meaningSpeaker(sense, lang, example)}</span>` : ""}</li>`
            })
            .join("")}</ul>`
        : ""
    }</div></section>`
  return Object.assign(draw, { quiet: true })
}
