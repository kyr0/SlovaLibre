import { cheerCard } from "./cheer-view"
import { letters, letterWords, type Word } from "./learning/alphabet"
import { goal, localDay, perDay, scoreOf, summary } from "./learning/challenge"
import { picture } from "./learning/content"
import { rules, type Example } from "./learning/rules"
import { sheets, type Sheet, type SheetWord } from "./learning/sheets"
import type { Native } from "./learning/scene"
import { btn, esc, floatingKeys, ib, icon, keyMode, micButton, s, t, withButton, type Icon } from "./ui"

const letterWord = (index = s.letter) => letters[index].words[s.picks[index]]
/** The open table of numbers, times or prices, if it is not the one with the letters. */
export const openSheet = () => sheets.find((sheet) => sheet.id === s.tab)
const tableWords = (): Word[] => openSheet()?.words ?? letterWords
/** The current word of the open table. */
export function tableWord(): Word {
  const sheet = openSheet()
  return sheet ? sheet.words[s.rows[sheet.id]] : letterWord()
}
/** For the page header: words of the open table that were right at least once, all of them, the repetitions of today and what the challenge still needs. */
export function basicsScore() {
  const words = tableWords()
  const { started, days, today, since, perDay, steady } = summary(s.scores, words.map((w) => w.ru), localDay())
  const [en, de] = [days === 1 ? "day" : "days", days === 1 ? "Tag" : "Tage"]
  const left = !days
    ? t("challenge complete", "Challenge komplett")
    : steady
      ? t(`about ${days} more ${en}`, `noch etwa ${days} ${de}`)
      : t(`at least ${days} more ${en}`, `noch mindestens ${days} ${de}`)
  // The date is a local day. Noon keeps it from slipping to the day before.
  const start = since && new Date(since + "T12:00").toLocaleDateString(s.lang, { day: "numeric", month: "long", year: "numeric" })
  const about = start
    ? t(`Started on ${start}. You manage about ${perDay} repetitions a day.`, `Angefangen am ${start}. Du schaffst etwa ${perDay} Wiederholungen am Tag.`)
    : t("Every word needs 21 repetitions, three a day.", "Jedes Wort braucht 21 Wiederholungen, drei am Tag.")
  return { started, total: words.length, about, standing: [t(`${today} done today`, `heute ${today} geschafft`), left] }
}
/** The word before or after the current one, through the whole table. */
export const wordStep = (step: -1 | 1) => tableWords()[tableWords().indexOf(tableWord()) + step] as Word | undefined

/** A word with its accent. The letter to learn is marked. */
export function accented(stressed: string, letter = "") {
  return Array.from(stressed.matchAll(/(.)(\u0301?)/gsu), ([, char, accent]) => {
    const sign = accent ? `<span class="stress">${esc(char)}</span>` : esc(char)
    return char.toLowerCase() === letter.toLowerCase() ? `<mark>${sign}</mark>` : sign
  }).join("")
}

function points(word: Word) {
  const { total, today } = scoreOf(s.scores, word.ru, localDay())
  const done = total >= goal
  const label =
    t(`${total} of ${goal} repetitions, ${today} of ${perDay} today`, `${total} von ${goal} Wiederholungen, heute ${today} von ${perDay}`)
  return `<div class="abc-points" role="img" aria-label="${label}" title="${label}" data-done="${done}">
    <span class="abc-ring" style="--part:${total / goal}">${done ? icon("Check") : total}</span>
    <span class="abc-today">${Array.from({ length: perDay }, (_, i) => `<i data-on="${i < today}"></i>`).join("")}</span>
  </div>`
}
function row(index: number) {
  const entry = letters[index]
  const word = letterWord(index)
  const speaking = s.playing && !s.hit && s.letter === index
  const hit = s.hit?.words.includes(word) ? `data-hit="${s.hit.serial % 2}"` : ""
  const small = entry.letter.toLowerCase()
  const listen = t("Read aloud", "Vorlesen") + ": " + word.ru
  return `<tr key="abc-${index}" id="abc-row-${index}" data-current="${s.letter === index}" ${hit}>
    <th scope="row"><span class="abc-letter" lang="ru">${entry.letter}<span>${small}</span></span><small>${esc(entry[s.lang])}</small></th>
    <td class="abc-word"><div><img key="${word.id}" src="${picture(word).slice(1)}" alt="" loading="lazy" decoding="async" width="84" height="56"><span class="abc-text"><strong lang="ru">${accented(word.stressed, entry.letter)}</strong><small>${esc(word[s.lang])}</small></span></div></td>
    <td class="abc-listen">${ib("abc-say-" + index, speaking ? "AudioLines" : "Volume2", esc(listen), "", "secondary")}</td>
    <td class="abc-cycle"><div>${ib("abc-prev-" + index, "ChevronLeft", t("Previous word", "Voriges Wort"))}<span>${s.picks[index] + 1}/3</span>${ib("abc-next-" + index, "ChevronRight", t("Next word", "Nächstes Wort"))}</div></td>
    <td>${points(word)}</td>
  </tr>`
}
function cheer() {
  if (!s.hit) return ""
  const { words, counted, serial, praise } = s.hit
  const word = words.at(-1)!
  const { total } = scoreOf(s.scores, word.ru, localDay())
  const all = summary(s.scores, tableWords().map((w) => w.ru), localDay())
  const won =
    counted > 0 && total >= goal
      ? all.mastered === tableWords().length
        ? t("Challenge complete!", "Challenge geschafft!")
        : t("Word mastered!", "Wort gemeistert!")
      : undefined
  const note = counted
    ? `<b>+${counted}</b> ${total} / ${goal}`
    : total >= goal
      ? t("Already mastered", "Schon gemeistert")
      : t("Right! This one is done for today", "Richtig! Für heute ist das geschafft")
  return cheerCard({ serial, image: picture(word).slice(1), praise, won, note })
}
function hint() {
  if (s.starting) return s.live
  if (s.checking) return t("Checking…", "Prüfe…")
  if (s.heard) return s.heard
  if (s.recording) return t("Listening…", "Ich höre zu…")
  if (s.live) return t("Speak now: any word from the table.", "Jetzt sprechen: ein Wort aus der Tabelle.")
  if (openSheet())
    return t(
      `Say or type a row in Russian. ${perDay} repetitions count per day, the goal is ${goal}.`,
      `Sag oder schreib eine Zeile auf Russisch. ${perDay} Wiederholungen zählen pro Tag, Ziel sind ${goal}.`,
    )
  return t(
    `Say or type a word from the table. ${perDay} repetitions count per day, the goal is ${goal}.`,
    `Sag oder schreib ein Wort aus der Tabelle. ${perDay} Wiederholungen zählen pro Tag, Ziel sind ${goal}.`,
  )
}
function table() {
  const head = [
    t("Letter", "Buchstabe"),
    t("Word", "Wort"),
    t("Listen", "Hören"),
    t("Examples", "Beispiele"),
    t("Points", "Punkte"),
  ]
  return practiceTable(head, letters.map((_, i) => row(i)).join(""))
}
/** A number, time or price: its sign, the picture, and a speaker behind the Russian text and behind its translation. */
function sheetRow(word: SheetWord, index: number) {
  const current = tableWord() === word
  const hit = s.hit?.words.includes(word) ? `data-hit="${s.hit.serial % 2}"` : ""
  const speaker = (lang: Native | "ru", label: string) =>
    ib(
      `abc-say-${index}${lang === "ru" ? "" : "-native"}`,
      s.playing && !s.hit && current && s.exampleLang === lang ? "AudioLines" : "Volume2",
      esc(`${label}: ${word[lang]}`),
      lang === "ru" ? "data-wide" : "",
    )
  const [, before, last] = /^(.*\s)?(\S+)$/s.exec(word.stressed)!
  return `<tr key="abc-${index}" id="abc-row-${index}" data-current="${current}" ${hit}>
    <th scope="row"><span class="abc-sign">${word.sign}</span></th>
    <td class="abc-word"><div class="word-row"><img key="${word.id}" src="${picture(word).slice(1)}" alt="" loading="lazy" decoding="async" width="84" height="56"><span class="abc-text"><strong lang="ru">${accented(before ?? "")}<span class="keep">${accented(last)}${speaker("ru", t("Read aloud", "Vorlesen"))}</span></strong><small lang="${s.lang}">${withButton(word[s.lang], speaker(s.lang, t("Read translation aloud", "Übersetzung vorlesen")))}</small></span></div></td>
    <td>${points(word)}</td>
  </tr>`
}
function sheetTable({ id, groups, words }: Sheet) {
  const sign = { numbers: t("Number", "Zahl"), clock: t("Time", "Uhrzeit"), prices: t("Price", "Preis") }[id]
  const rows = groups
    .map((group, i) => `<tr key="note-${i}" class="abc-note"><td colspan="3">${esc(group[s.lang])}</td></tr>` + group.words.map((word) => sheetRow(word, words.indexOf(word))).join(""))
    .join("")
  return practiceTable([sign, t("In Russian", "Auf Russisch"), t("Points", "Punkte")], rows)
}
/** A table of words to repeat, with the microphone and the text field below it. */
function practiceTable(head: string[], rows: string) {
  return `<div id="abc" ${openSheet() ? 'class="abc-sheet"' : ""} role="tabpanel" aria-labelledby="tab-${s.tab}" tabindex="0">
    <table><thead><tr>${head.map((label) => `<th scope="col">${label}</th>`).join("")}</tr></thead>
    <tbody>${rows}</tbody></table>
  </div>${cheer()}
  <div class="abc-footer">
    <p id="abc-status" role="status" data-hit="${!!s.hit}">${esc(hint())}</p>
    ${s.live && !s.starting ? `<progress class="progress" id="level" max="1" value="0" aria-label="${t("Microphone", "Mikrofon")}"></progress>` : ""}
    <form id="abc-composer" aria-label="${t("Practice a word", "Ein Wort üben")}">
      ${micButton(t("Speak words", "Wörter sprechen"))}
      <input id="abc-text" type="text" class="input" lang="ru" autocomplete="off" maxlength="80" aria-label="${t("A Russian word", "Ein russisches Wort")}" aria-describedby="abc-status" placeholder="${openSheet() ? t("Type it in Russian…", "Auf Russisch schreiben…") : t("Type a word…", "Wort schreiben…")}" ${keyMode()}>
      ${floatingKeys()}
      <button class="btn" type="submit" data-size="icon" aria-label="${t("Check", "Prüfen")}">${icon("Send")}</button>
    </form>
  </div>`
}
/** An example with a speaker behind the word and one behind its translation. A tap anywhere else reads the word. */
function exampleRow(example: Example, action: string) {
  const speaker = (lang: Native | "ru", label: string) => {
    const speaking = s.playing && s.example === example && s.exampleLang === lang
    return ib(
      action + (lang === "ru" ? "" : "-native"),
      speaking ? "AudioLines" : "Volume2",
      esc(`${label} · ${example[lang]}`),
      lang === "ru" ? "data-wide" : "",
    )
  }
  return `<li class="word-row"><div class="phrasing">
    <strong lang="ru"><span class="keep">${accented(example.stressed)}${speaker("ru", t("Read aloud", "Vorlesen"))}</span></strong>
    ${example.sound ? `<span class="abc-sound" lang="ru">[${esc(example.sound)}]</span>` : ""}
    <small lang="${s.lang}">${withButton(example[s.lang], speaker(s.lang, t("Read translation aloud", "Übersetzung vorlesen")))}</small>
  </div></li>`
}
function guide() {
  return `<div id="abc" class="abc-rules" role="tabpanel" aria-labelledby="tab-rules" tabindex="0">${rules
    .map(
      (rule, i) => `<article key="rule-${i}"><h3><span>${i + 1}</span>${esc(rule.title[s.lang])}</h3><p>${esc(rule.text[s.lang])}</p>
      <ul>${rule.examples.map((example, j) => exampleRow(example, `rule-${i}-${j}`)).join("")}</ul></article>`,
    )
    .join("")}</div>`
}
export function alphabet() {
  const tab = (id: typeof s.tab, sign: Icon, label: string) =>
    btn("tab-" + id, icon(sign) + label, "ghost", `id="tab-${id}" role="tab" aria-selected="${s.tab === id}" aria-controls="abc"`)
  const head = `<div class="card-header abc-head">
    <div class="tabs" role="tablist" aria-label="${t("Basics", "Grundkurs")}">${tab("letters", "ALargeSmall", t("Alphabet", "Alphabet"))}${tab("rules", "CircleAlert", t("Special rules", "Sonderregeln"))}${tab("numbers", "Hash", t("Numbers", "Zahlen"))}${tab("clock", "Clock", t("Time", "Uhrzeit"))}${tab("prices", "RussianRuble", t("Prices", "Preise"))}</div>
  </div>`
  const sheet = openSheet()
  return { head, body: sheet ? sheetTable(sheet) : s.tab === "letters" ? table() : guide() }
}
