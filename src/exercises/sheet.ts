import { around, blank } from "./aloud"
import { letters, letterWords } from "../learning/alphabet"
import { firstWords, phrases, picture, words } from "../learning/content"
import type { Native, Phrase } from "../learning/scene"
import { strokes } from "./strokes"

/** A text for the learner in both languages of the app. */
export type Text = Record<Native, string>
export const say = (en: string, de: string): Text => ({ en, de })
type Place = { id: string; number: number }
/** One exercise. It draws itself as markup of defuss-shadcn, which prints and which its Practice component makes interactive. */
export type Task = (lang: Native, place: Place) => string
export type Tone = "teal" | "blue" | "violet" | "rose" | "red" | "orange" | "green"
export type Sheet = {
  id: string
  title: Text
  /** The Russian title of a sheet for level A1. */
  ru?: string
  /** The Russian word whose picture stands for the sheet. */
  cover: string
  tone: Tone
  tasks: Task[]
}

const esc = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;")
/** The first entry wins: a word of the alphabet has the clearest picture. */
const known = new Map<string, Phrase>()
for (const phrase of [...letterWords, ...firstWords, ...words, ...phrases]) if (!known.has(phrase.ru)) known.set(phrase.ru, phrase)
export function find(ru: string) {
  const phrase = known.get(ru)
  if (!phrase) throw Error("No word or sentence of the app: " + ru)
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
const accents = (html: string) => html.replace(/([\u0400-\u04ff])\u0301/g, '<span class="stress">$1</span>')
const ru = (text: string) => `<span lang="ru">${accents(esc(text))}</span>`
/** Reads a word or sentence aloud in the app. Paper leaves it out. `hidden` keeps the text out of the label and off the avatar, because it is the answer. */
export const speaker = (text: string, lang: Native, hidden = false, meaning = known.get(text)?.[lang]) =>
  `<button type="button" class="ws-say" data-action="sheet-say" data-say="${esc(text)}" data-meaning="${esc(meaning ?? "")}" ${hidden ? 'data-secret="true"' : ""} aria-label="${lang === "de" ? "Vorlesen" : "Read aloud"}${hidden ? "" : ": " + esc(text)}"></button>`
/** Reads a translation aloud. `text` is the Russian that it belongs to. `hidden` keeps that off the avatar while it still has gaps. */
export const meaningSpeaker = (meaning: string, lang: Native, text: string, hidden = false) =>
  `<button type="button" class="ws-say" data-action="sheet-meaning" data-say="${esc(text)}" data-meaning="${esc(meaning)}" ${hidden ? 'data-secret="true"' : ""} aria-label="${lang === "de" ? "Übersetzung vorlesen" : "Read translation aloud"}: ${esc(meaning)}"></button>`
/** A text in the learner's language with its speaker. Explanations may contain Russian. */
const native = (text: Text, lang: Native) => (text[lang] ? `${accents(esc(text[lang]))} ${meaningSpeaker(text[lang], lang, "", true)}` : "")
/** Muted translation behind a Russian text. */
const gloss = (meaning: string, lang: Native, text: string, hidden = false) =>
  `<small class="ws-gloss">${esc(meaning)} ${meaningSpeaker(meaning, lang, text, hidden)}</small>`
/** A picture and the speaker that names it, on request with the one for the Russian word. */
const image = (word: string, lang: Native, attributes = "", russian = "") => {
  const phrase = find(word)
  return `<figure class="ws-picture" ${attributes}><img src="${picture(phrase).slice(1)}" alt="${esc(phrase[lang])}" width="144" height="96" loading="lazy" decoding="async">${russian}${meaningSpeaker(phrase[lang], lang, word, true)}</figure>`
}
const section = (kind: string, attributes: string, how: Text, body: string, lang: Native, { number }: Place) =>
  `<section class="${kind}" ${attributes}><header class="ws-task-head"><span class="ws-task-number">${number}</span><p class="ws-task-instruction">${native(how, lang)}</p></header>${body}</section>`

/** Other spellings that are right as well: е for ё, and a small or capital first letter. */
function spellings(answer: string, others: string[] = [], exact = false) {
  const all = [answer, ...others].flatMap((text) => {
    const first = text.charAt(0)
    const cases = exact ? [text] : [text, first.toLowerCase() + text.slice(1), first.toUpperCase() + text.slice(1)]
    return cases.flatMap((form) => [form, form.replaceAll("ё", "е").replaceAll("Ё", "Е")])
  })
  return [...new Set(all)].filter((text) => text !== answer).join("|")
}
type GapOptions = { example?: boolean; size?: string; others?: string[]; exact?: boolean }
const gap = (answer: string, { example, size, others, exact }: GapOptions = {}) =>
  `<span class="ws-gap" lang="ru" data-solution="${esc(answer)}" data-accept="${esc(spellings(answer, others, exact))}" ${size ? `data-size="${size}"` : ""} ${example ? "data-example" : ""}></span>`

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
    html += ru(text.slice(at, match.index)) + (sign ? `<span class="ws-keep">${field}${ru(sign)}</span>` : field)
    at = end + sign.length
  }
  return html + ru(text.slice(at))
}
/** A Russian text, perhaps with gaps, and its speaker. That one pauses at an empty gap and reads a filled one. */
function line(text: string, lang: Native, options?: GapOptions, meaning?: string) {
  const html = withGaps(text, options)
  // A gap inside a word: the learner hears the whole word and writes the missing letters.
  if (/[а-яё]\{|\}[а-яё]/iu.test(text)) return `${html} ${speaker(filled(text), lang, true, meaning)}`
  const said = text.replace(gaps, blank)
  if (!/[а-яё]/iu.test(said)) return html
  if (said === text) return `${html} ${speaker(text, lang, false, meaning)}`
  // "о ___" has nothing to read before the gap is filled.
  const button = speaker(said, lang, false, meaning)
  return `<span class="ws-line">${html}</span> ${around(said).length ? button : button.replace("<button", "<button data-bare")}`
}
/** `ru|en|de`. Without translations the app must know the sentence. `ru|` has none. */
function parts(row: string) {
  const [text, en, de] = row.split("|")
  if (en === undefined) return { text, meaning: find(filled(text)) as Text }
  return { text, meaning: en ? ({ en, de } as Text) : undefined }
}
const translated = (row: string, lang: Native, options?: GapOptions) => {
  const { text, meaning } = parts(row)
  return line(text, lang, options, meaning?.[lang]) + (meaning ? " " + gloss(meaning[lang], lang, filled(text), !!answersIn(text).length) : "")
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
  return `<ul class="ws-word-bank" lang="ru" ${variant ? `data-variant="${variant}"` : ""}>${used.map((word) => chip(word, lang, 'data-state="used"')).join("")}${mix(list, texts.join()).map(({ word, spare }) => chip(word, lang, spare ? "data-distractor" : "")).join("")}</ul>`
}

type Options = { how?: Text; extra?: string[] }

/** Letters and words to draw over. Above a letter stands a word that begins with it or contains it. */
export const trace =
  (texts: string[], how = say("Trace the letters. Start where you see a 1.", "Fahre die Buchstaben nach. Beginne bei der 1.")): Task =>
  (lang, place) => {
    const cells = texts.map((text) => {
      const { path, box } = strokes(text)
      const starts = Array.from(path.matchAll(/M(-?[\d.]+) (-?[\d.]+)/g), ([, x, y], i) => ({ x: Number(x), y: Number(y), i }))
      const numbers = text.length > 3 ? [] : starts.map(({ x, y, i }) => {
        // Strokes that start at the same place get their numbers side by side.
        const before = starts.slice(0, i).filter((other) => Math.hypot(other.x - x, other.y - y) < 9).length
        return `<text x="${x - 9 + before * 10}" y="${y - 6}" data-decor>${i + 1}</text>`
      })
      const example = letters.find(({ letter }) => letter === text[0] && text[1] === " ")?.words[0].ru
      return `<li><p class="ws-draw-grid-prompt">${example ? `<span>${ru(text)} ${speaker(text, lang)}</span>` : ""}<span>${ru(example ?? text)} ${speaker(example ?? text, lang)}</span>${gloss(find(example ?? text)[lang], lang, example ?? text)}</p><div class="ws-trace" data-size="fill" data-tolerance="7"><svg viewBox="${box.join(" ")}" role="img" aria-label="${text}"><line data-decor x1="${box[0]}" x2="${box[0] + box[2]}" y1="100" y2="100"/>${numbers.join("")}<path d="${path}"/></svg></div></li>`
    })
    return section("ws-draw-grid", 'data-columns="3" data-size="sm"', how, `<ul class="ws-draw-grid-cells">${cells.join("")}</ul>`, lang, place)
  }

/** One right option for each picture. `кот: Т К М` has the letter К, `кот: кит кот` the word. The right one is the start of the word or the word. */
const pickFor = (rows: string[], how: Text, variant: "syllable" | "words", columns: number): Task =>
  (lang, place) => {
    const items = rows.map((row, i) => {
      const [word, list] = row.split(": ")
      const options = list.split(" ")
      const right = options.find((option) => option === word) ?? options.find((option) => word.startsWith(option.toLowerCase()))
      if (!right) throw Error("No right option in " + row)
      const choice = (option: string) =>
        `<label class="ws-choice" ${option === right ? "data-correct" : ""} ${variant === "syllable" ? 'data-variant="syllable"' : ""}><input type="radio" name="${place.id}-${i}"> ${ru(option)} ${speaker(option, lang)}</label>`
      return `<li>${image(word, lang, "", speaker(word, lang, true))}<fieldset class="ws-picture-choice-options" aria-label="${esc(find(word)[lang])}">${options.map(choice).join("")}</fieldset></li>`
    })
    return section("ws-picture-choice", `data-variant="${variant}" data-columns="${columns}"`, how, `<ul class="ws-picture-choice-items">${items.join("")}</ul>`, lang, place)
  }
export const firstLetter = (rows: string[], how = say("Which letter does the word start with?", "Mit welchem Buchstaben beginnt das Wort?")) =>
  pickFor(rows, how, "syllable", 3)
export const whichWord = (rows: string[], how = say("Which word fits the picture?", "Welches Wort passt zum Bild?")) => pickFor(rows, how, "words", 3)

/** A picture with a word or sentence below it that has gaps. The picture shows the first word unless `кот: ` names another one. */
export const pictureGaps =
  (rows: string[], { how = say("Complete the words with the letters from the list.", "Ergänze die Wörter mit den Buchstaben aus der Liste."), extra, size = "end" }: Options & { size?: string } = {}): Task =>
  (lang, place) => {
    const texts = rows.map((row) => row.split(": ").at(-1)!)
    const items = rows.map((row, i) => {
      const word = row.includes(": ") ? row.split(": ")[0] : filled(row)
      const text = texts[i]
      const meaning = text.includes("|") ? parts(text).meaning : undefined
      const shown = withGaps(text.split("|")[0], { size }) + (meaning ? " " + gloss(meaning[lang], lang, filled(text.split("|")[0]), true) : "")
      return `<li>${image(word, lang)}<p class="ws-picture-gaps-text">${shown} ${speaker(filled(text.split("|")[0]), lang, true, meaning?.[lang])}</p></li>`
    })
    return section("ws-picture-gaps", 'data-variant="grid"', how, bank(texts, lang, extra) + `<ol class="ws-picture-gaps-items">${items.join("")}</ol>`, lang, place)
  }

/** Numbered sentences with gaps and the words for them. */
export const fill =
  (rows: string[], { how = say("Complete the sentences with the words from the list.", "Ergänze die Sätze mit den Wörtern aus der Liste."), extra, size, exact }: Options & { size?: string; exact?: boolean } = {}): Task =>
  (lang, place) =>
    section("ws-gap-text", 'data-variant="sentences"', how, bank(rows.map((row) => row.split("|")[0]), lang, extra) + `<ol class="ws-gap-text-items">${rows.map((row) => `<li>${translated(row, lang, { size, exact })}</li>`).join("")}</ol>`, lang, place)

/** A running text with gaps. */
export const story =
  (text: string, { how = say("Complete the text.", "Ergänze den Text."), extra, size, exact }: Options & { size?: string; exact?: boolean } = {}): Task =>
  (lang, place) =>
    section("ws-gap-text", "", how, bank([text], lang, extra) + `<p class="ws-gap-text-body">${line(text, lang, { size, exact })}</p>`, lang, place)

/** `Анна: Как {дела}?|How are things?|Wie geht’s?` */
export const dialogue =
  (rows: string[], { how = say("Complete the dialogue.", "Ergänze den Dialog."), extra }: Options = {}): Task =>
  (lang, place) => {
    const lines = rows.map((row) => row.split(/: (.*)/s))
    return section("ws-gap-text", 'data-variant="dialogue"', how, bank(lines.map(([, said]) => said.split("|")[0]), lang, extra) + `<dl class="ws-gap-text-dialogue">${lines.map(([who, said]) => `<dt lang="ru">${esc(who)}</dt><dd>${translated(said, lang)}</dd>`).join("")}</dl>`, lang, place)
  }

/** What stands on one side of a pair: Russian, a text in the learner's language, or a picture. */
export type Side = string | Text | { show: string }
const side = (value: Side, lang: Native) =>
  typeof value === "string" ? ru(value) + (/[а-яё]/i.test(value) ? " " + speaker(value, lang) : "") : "show" in value ? image(value.show, lang, 'data-size="sm"') : native(value, lang)
/** Two lists to connect. `extra` items on the right fit nowhere. */
export const match =
  (pairs: [Side, Side][], { how = say("What belongs together? Connect the pairs.", "Was gehört zusammen? Verbinde die Paare."), extra = [], variant = "list" }: { how?: Text; extra?: Side[]; variant?: "list" | "across" } = {}): Task =>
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
  (list: string[], how = say("Read the words and connect them with the pictures.", "Lies die Wörter und verbinde sie mit den Bildern.")): Task =>
  (lang, place) =>
    section(
      "ws-matching",
      'data-variant="cards"',
      how,
      `<div class="ws-matching-columns"><ul class="ws-matching-left">${list.map((word) => `<li data-key="${word}">${image(word, lang)}</li>`).join("")}</ul><ul class="ws-matching-right">${mix(list, place.id).map((word) => `<li><span class="ws-word-card" data-variant="outline" lang="ru">${esc(word)} ${speaker(word, lang)}</span></li>`).join("")}</ul></div>`,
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
    const names = all.map((word) => find(word)[lang]).join(", ")
    const speakers = all.map((word, i) => {
      const { x, y } = at(i)
      return `<span class="ws-board-speakers" style="left:${x / 4}%;top:${((y + tall) / total) * 100}%;height:${((height - tall) / total) * 100}%">${speaker(word, lang)}${meaningSpeaker(find(word)[lang], lang, word)}</span>`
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
    const how = say(`Find every ${letter} and mark it with a cross. There are ${count}.`, `Finde jedes ${letter} und kreuze es an. Es sind ${count}.`)
    return section("ws-picture-search", "", how, `<div class="ws-picture-search-body"><figure class="ws-picture ws-hunt" data-tolerance="6"><svg viewBox="0 0 400 ${height}" role="img" aria-label="${letter}">${text.join("")}</svg>${placed.filter(({ right }) => right).map(({ x, y }) => mark(x, y, height)).join("")}</figure></div>`, lang, place)
  }

/** Words to sort into columns, in any order within a column. The first word is solved as an example. */
export const sort =
  (columns: [Side, string[]][], { how = say("Sort the words into the table.", "Sortiere die Wörter in die Tabelle.") }: { how?: Text } = {}): Task =>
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
      `<ul class="ws-word-bank" lang="ru">${chip(example, lang, 'data-state="used"')}${items.map((word) => chip(word, lang)).join("")}</ul><table class="ws-category-table-table"><colgroup>${columns.map((_, i) => `<col data-tone="${i + 1}">`).join("")}</colgroup><thead><tr>${columns.map(([name]) => `<th scope="col">${side(name, lang)}</th>`).join("")}</tr></thead><tbody>${Array.from({ length: rows }, (_, i) => `<tr>${columns.map(([, list]) => `<td>${cell(list, list[i])}</td>`).join("")}</tr>`).join("")}</tbody></table>`,
      lang,
      place,
    )
  }
/** A table of forms with gaps. The first cell of a row is its name. */
export const paradigm =
  (head: Side[], rows: string[][], { how = say("Complete the table.", "Ergänze die Tabelle."), extra }: Options = {}): Task =>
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
/** Pairs of forms: `стол – {столы}`. */
export const forms =
  (rows: string[], { how = say("Write the matching form.", "Schreib die passende Form."), extra, columns = 2, exact }: Options & { columns?: number; exact?: boolean } = {}): Task =>
  (lang, place) =>
    section("ws-word-forms", `data-variant="pairs" data-columns="${columns}"`, how, bank(rows, lang, extra) + `<ul class="ws-word-forms-items">${rows.map((row) => `<li>${line(row, lang, { size: "sm", exact })}</li>`).join("")}</ul>`, lang, place)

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

/** Names keep their capital when they do not start the sentence. */
const names = /^(?:Анн|Иван|Саш|Маш|Максим|Том|Ольг|Ол[яеию]|Лен[аыеу]|Дим[аыеу]|Москв|Росси|Германи|Берлин|Австри|Швейцари|Париж|Рим|Казан|Сибир)/
/** Mixed words to put into a sentence. `в_Москве` stays together, `;` separates another right order. */
export const build =
  (rows: string[], how = say("Put the words in the right order.", "Bring die Wörter in die richtige Reihenfolge.")): Task =>
  (lang, place) => {
    const items = rows.map((row) => {
      const [orders, en, de] = row.split("|")
      const [main, ...others] = orders.split(";")
      const sentence = main.replaceAll("_", " ")
      const meaning = en === undefined ? find(sentence) : ({ en, de } as Text)
      const tiles = main.replace(/[.!?]+$/, "").split(" ").map((tile, i) => {
        const text = tile.replaceAll("_", " ")
        return i || names.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1)
      })
      const right = [sentence, ...others.map((text) => text.replaceAll("_", " "))]
      const accepted = right.flatMap((text) => [text, text.replace(/[.!?]+$/, "")]).flatMap((text) => [text, text.replaceAll("ё", "е")])
      return `<li>${gloss(meaning[lang], lang, sentence, true)}<ul class="ws-tiles" lang="ru">${mix(tiles, sentence).map((tile) => chip(tile, lang)).join("")}</ul><div class="ws-write-lines" lang="ru"><span data-solution="${esc(sentence)}" data-accept="${esc([...new Set(accepted)].filter((text) => text !== sentence).join("|"))}"></span></div></li>`
    })
    return section("ws-sentence-build", "", how, `<ol class="ws-sentence-build-items">${items.join("")}</ol>`, lang, place)
  }

/** Statements that are right or wrong. A Russian one can stand beside a picture: `кот: Это кот.` */
export const truth =
  (rows: [string | Text, boolean][], how = say("True or false?", "Richtig oder falsch?")): Task =>
  (lang, place) => {
    const [yes, no] = lang === "de" ? ["richtig", "falsch"] : ["true", "false"]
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
  (rows: Question[], how = say("Which answer is right?", "Welche Antwort ist richtig?"), variant: "row" | "stacked" | "columns" = "row"): Task =>
  (lang, place) => {
    const items = rows.map(([question, ...options], i) => {
      const heard = typeof question === "object" && "heard" in question
      const asked = heard ? speaker(question.heard, lang, true) : side(question as Side, lang)
      const choice = (option: Side) => {
        const right = typeof option === "string" ? option.startsWith("+") : "en" in option && option.en.startsWith("+")
        const plain = !right ? option : typeof option === "string" ? option.slice(1) : say((option as Text).en.slice(1), (option as Text).de.replace(/^\+/, ""))
        return `<label class="ws-choice" ${right ? "data-correct" : ""}><input type="radio" name="${place.id}-${i}"> ${side(plain, lang)}</label>`
      }
      return `<li><p class="ws-choice-list-question">${asked}</p><fieldset class="ws-choice-list-options" aria-label="${i + 1}">${options.map(choice).join("")}</fieldset></li>`
    })
    const aloud = rows.some(([question]) => typeof question === "object" && "heard" in question)
    const paper = aloud ? `<p class="ws-paper">${lang === "de" ? "Auf Papier: Lass dir die Wörter aus den Lösungen vorlesen." : "On paper: have someone read the words from the solutions to you."}</p>` : ""
    return section("ws-choice-list", `data-variant="${variant}"`, how, paper + `<ol class="ws-choice-list-items">${items.join("")}</ol>`, lang, place)
  }

/** Short texts, each with a letter, and statements to match with them. */
export const read =
  (texts: { kind: "card" | "chat" | "mail" | "news" | "forum" | "notice"; title?: string; text: string }[], statements: [Text, string][] = [], how = say("Read the texts. Which text fits?", "Lies die Texte. Welcher Text passt?")): Task =>
  (lang, place) => {
    const cards = texts.map(({ kind, title, text }, i) => {
      const spoken = text.replaceAll("\n", " ")
      return `<article class="ws-text-card" data-variant="${kind}">${texts.length > 1 ? `<span class="ws-text-card-label">${"ABCDEF"[i]}</span>` : ""}<div class="ws-text-card-body" lang="ru">${title ? `<h3>${esc(title)} ${speaker(title, lang)}</h3>` : ""}<p>${text.split("\n").map(esc).join("<br>")} ${speaker(spoken, lang, true)}</p></div></article>`
    })
    const rows = statements.map(([statement, key]) => `<li><span>${native(statement, lang)}</span><span class="ws-answer-box" data-key="${key}"></span></li>`)
    return section("ws-reading", texts.length > 1 ? 'data-variant="columns"' : "", how, `<div class="ws-reading-texts">${cards.join("")}</div>${rows.length ? `<ol class="ws-reading-statements">${rows.join("")}</ol>` : ""}`, lang, place)
  }

/** Free writing with a suggestion in the solutions. Nothing is checked. */
export const write =
  ({ how, situation, points = [], help = [], lines = 4, model }: { how: Text; situation?: string; points?: Text[]; help?: (string | Text)[]; lines?: number; model: string }): Task =>
  (lang, place) => {
    const title = lang === "de" ? "So kannst du schreiben" : "You can write"
    return section(
      "ws-writing",
      situation ? 'data-variant="message"' : "",
      how,
      (situation ? `<p class="ws-writing-situation" lang="ru">${esc(situation)} ${speaker(situation, lang)}</p>` : "") +
        (points.length ? `<ul class="ws-writing-points">${points.map((point) => `<li>${native(point, lang)}</li>`).join("")}</ul>` : "") +
        (help.length ? `<div class="ws-phrases" data-variant="card"><p class="ws-phrases-title">${title}</p><ul lang="ru">${help.map((text) => `<li>${side(text, lang)}</li>`).join("")}</ul></div>` : "") +
        `<div class="ws-write-lines" lang="ru">${"<span></span>".repeat(lines)}</div><div class="ws-model-answer"><p class="ws-model-answer-title">${lang === "de" ? "Lösungsvorschlag" : "Suggested answer"}</p><p lang="ru">${esc(model)} ${speaker(model, lang)}</p></div>`,
      lang,
      place,
    )
  }
/** Words to read and draw. Nothing is checked. */
export const draw =
  (list: string[], how = say("Read the word and draw it.", "Lies das Wort und male es.")): Task =>
  (lang, place) =>
    section("ws-draw-grid", 'data-columns="3" data-size="sm"', how, `<ul class="ws-draw-grid-cells">${list.map((word) => `<li><p class="ws-draw-grid-prompt">${ru(word)} ${speaker(word, lang)}</p></li>`).join("")}</ul>`, lang, place)

/** What the learner can do now, judged with faces. */
export const check =
  (statements: Text[]): Task =>
  (lang, place) => {
    const [good, ok, bad] = lang === "de" ? ["gut", "es geht", "noch nicht"] : ["well", "so-so", "not yet"]
    const face = (i: number, label: string, look: string) =>
      `<label><input type="radio" name="${place.id}-${i}" aria-label="${label}"><span class="ws-face" data-face="${look}"></span></label>`
    return section(
      "ws-self-check",
      "",
      say("Now I can …", "Jetzt kann ich …"),
      `<ul class="ws-self-check-items">${statements.map((text, i) => `<li><span>${native(text, lang)}</span><fieldset class="ws-face-scale" aria-label="${esc(text[lang])}">${face(i, good, "good")}${face(i, ok, "ok")}${face(i, bad, "bad")}</fieldset></li>`).join("")}</ul>`,
      lang,
      place,
    )
  }

/** The corner of a table whose first column names the rows. */
export const nothing = say("", "")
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
              const { text: example, meaning } = parts(row)
              return `<li><b lang="ru">${esc(example)}</b> ${speaker(example, lang, false, meaning?.[lang])}${meaning ? `<span class="ws-grammar-gloss">${esc(meaning[lang])} ${meaningSpeaker(meaning[lang], lang, example)}</span>` : ""}</li>`
            })
            .join("")}</ul>`
        : ""
    }</div></section>`
  return Object.assign(draw, { quiet: true })
}
