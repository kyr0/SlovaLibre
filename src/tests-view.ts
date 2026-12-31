import { cheerCard } from "./cheer-view"
import { words, type Native, type Phrase } from "./learning/content"
import { localDay } from "./learning/challenge"
import { picture } from "./learning/content"
import { asked, questionsOf, type Option, type Question } from "./tests/questions"
import { addTests, areas, evaluate, isPassed, keepRun, levelIds, needed, nextLevel, reached, readRun, type Area, type LevelId, type Result, type Run } from "./tests/results"
import { btn, esc, icon, s, t, typingField, voiceControls, type Icon, type View } from "./ui"

/** An open test. With a result it is over. */
export type OpenTest = {
  run: Run
  questions: Question[]
  result?: Result
  /** Tiles that the learner tapped, in this order. */
  picked: number[]
  /** What the recognizer understood last. */
  heard: string
  /** What the learner answered when a passed test asked whether the app should go up to its level. */
  level?: "raised" | "kept"
}

const about = (level: LevelId): [name: string, skill: string] =>
  ({
    A0: [t("Alphabet", "Alphabet"), t("You can read and write letters and simple words.", "Du kannst Buchstaben und einfache Wörter lesen und schreiben.")],
    A1: [t("First sentences", "Erste Sätze"), t("You can introduce yourself, order food and ask for the way.", "Du kannst dich vorstellen, etwas bestellen und nach dem Weg fragen.")],
    A2: [t("Everyday life", "Alltag"), t("You can talk about plans, past events and daily life.", "Du kannst von Plänen, Erlebnissen und deinem Alltag erzählen.")],
    B1: [t("On your own", "Selbstständig"), t("You can give reasons and follow most conversations.", "Du kannst deine Meinung begründen und den meisten Gesprächen folgen.")],
    B2: [t("At ease", "Sicher"), t("You can understand demanding texts and discuss them.", "Du kannst anspruchsvolle Texte verstehen und darüber diskutieren.")],
  })[level] as [string, string]
const areaNames = (): Record<Area, string> => ({ words: t("Vocabulary", "Vokabeln"), dialogue: t("Dialogue", "Dialog"), exercise: t("Exercises", "Übungen") })

const at = () => s.test?.run.answers.length ?? 0
const question = () => (s.test && !s.test.result ? asked(s.test.questions, s.test.run, at()) : undefined)

/** Start a test with new questions, or go on with the one that was left. */
export function openTest(level?: LevelId) {
  const stored = level ? undefined : readRun()
  const run = stored ?? { level: level ?? "A0", seed: Math.floor(Math.random() * 2 ** 32), answers: [], written: [] }
  const questions = questionsOf(run.level, run.seed)
  // The app has other questions since then.
  if (run.answers.length >= questions.length) run.answers = []
  keepRun(run)
  s.test = { run, questions, picked: [], heard: "" }
}
export function leaveTest() {
  s.test = undefined
}
export const isTesting = () => !!question()
/** The microphone listens only for a question that wants an answer aloud. */
export const wantsSpeech = () => question()?.input === "speak"
/** Whether a spoken text answers the question. A recognizer reads an unclear recording twice. */
export const spokenRight = (text: string) => !!question()?.accepts(text, true)
export function understood(text: string) {
  if (s.test && text) s.test.heard = text
}
export function writeInstead() {
  s.test?.run.written.push(at())
}
export function tapTile(index: number) {
  const { picked } = s.test!
  if (picked.includes(index)) picked.splice(picked.indexOf(index), 1)
  else picked.push(index)
}
/** What the teacher reads when a question appears. */
export function opening(): (Phrase & { secret: boolean }) | undefined {
  const { audio, hidden } = question() ?? {}
  return audio ? { id: "test", ru: audio, en: "", de: "", mood: "neutral", secret: !!hidden } : undefined
}
/** The answer in the form. Empty if there is none yet. */
export function currentAnswer(form: HTMLFormElement) {
  const now = question()
  if (!now || !s.test) return ""
  if (now.input === "speak") return s.test.heard
  if (now.input === "order") return s.test.picked.length === now.tiles!.length ? s.test.picked.map((tile) => now.tiles![tile]).join(" ") : ""
  return String(new FormData(form).get("answer") ?? "").trim()
}
/** Keep an answer and go on. The last one ends the test. */
export function answerQuestion(answer: string) {
  const { test } = s
  if (!test || test.result) return
  test.run.answers.push(answer)
  test.picked = []
  test.heard = ""
  if (at() < test.questions.length) return keepRun(test.run)
  const result = (test.result = evaluate(test.questions, test.run))
  s.tests = addTests({ [test.run.level]: { right: result.right, total: result.total, day: localDay() } })
  keepRun()
}
/** The picture that celebrates a passed test. */
export const winner = () => words.find(({ ru }) => ru === "отлично")!

/** `ru` is what the avatar may show. A translation shows nothing there. */
const speaker = (text: string, lang: Native | "ru", hidden = false) =>
  btn("test-say", icon("Volume2"), "ghost", `data-size="icon" data-say="${esc(text)}" data-lang="${lang}" ${hidden ? 'data-secret="true"' : ""} aria-label="${lang === "ru" ? t("Read aloud", "Vorlesen") : t("Read translation aloud", "Übersetzung vorlesen")}${hidden ? "" : ": " + esc(text)}"`)
const label = (option: Option | string) => (typeof option === "string" ? option : "ru" in option ? option.ru : option[s.lang])
const langOf = (option: Option | string): Native | "ru" => (typeof option === "string" || "ru" in option ? "ru" : s.lang)

function stimulus({ image, audio, hidden, ru, marked, base, meaning, ask, mute, id }: Question) {
  const text = esc(ru ?? "").replaceAll("___", '<span class="test-gap" role="img" aria-label="…"></span>')
  const shown = marked && marked !== ru ? text.replace(new RegExp(`(?<![а-яё])${marked}(?![а-яё])`, "i"), "<mark>$&</mark>") : text
  // A voice cannot read a gap.
  const reads = !!ru && !mute && !ru.includes("___")
  const russian = ru ? `<p class="test-russian" lang="ru" data-long="${ru.length > 90}" data-letter="${ru.length === 1}"><span>${shown}${base ? ` <small>(${esc(base)})</small>` : ""}</span>${reads ? speaker(ru, "ru") : ""}</p>` : ""
  // In a conversation the teacher speaks first, and then the learner answers with this.
  const replies = !!audio && !hidden
  const native = meaning ? `<p class="test-meaning" lang="${s.lang}"><span>${replies ? `<small>${t("What you want to say:", "Das möchtest du sagen:")}</small> ` : ""}${esc(meaning[s.lang])}</span>${speaker(meaning[s.lang], s.lang)}</p>` : ""
  const drawing = image ? `<img class="test-picture" src="${image}" alt="" key="${esc(id)}">` : ""
  const listen = audio && hidden ? `<div class="test-listen">${speaker(audio, "ru", true)}<span>${t("Listen again", "Noch einmal hören")}</span></div>` : ""
  return `${drawing || listen ? `<div class="test-cue">${drawing}${listen}</div>` : ""}
    ${replies ? russian + native : native + russian}
    ${ask ? `<p class="test-ask"><span>${esc(ask[s.lang])}</span>${speaker(ask[s.lang], s.lang)}</p>` : ""}`
}
function controls({ input, options, places, tiles, how, mute }: Question) {
  if (input === "choice")
    return `<div class="test-choices">${places!
      .map((place) => {
        const option = options![place]
        return `<div class="test-choice"><label><input type="radio" name="answer" value="${place}" required><span lang="${langOf(option)}">${esc(label(option))}</span></label>${mute && langOf(option) === "ru" ? "" : speaker(label(option), langOf(option))}</div>`
      })
      .join("")}</div>`
  if (input === "type") return typingField(how[s.lang])
  if (input === "order") {
    const { picked } = s.test!
    const tile = (i: number, placed: boolean) => btn("test-tile-" + i, esc(tiles![i]), placed ? "secondary" : "outline", `key="${placed ? "placed" : "tile"}-${i}" ${!placed && picked.includes(i) ? "disabled" : ""}`)
    return `<div class="test-line" lang="ru" aria-label="${t("Your answer", "Deine Antwort")}">${picked.map((i) => tile(i, true)).join("")}</div><div class="test-tiles" lang="ru">${tiles!.map((_, i) => tile(i, false)).join("")}</div>`
  }
  return `<div id="spoken">${voiceControls()}</div>${btn("test-write", icon("PenLine") + t("Write instead", "Lieber schreiben"), "ghost")}`
}
function questionPage(now: Question): View {
  const { run, questions, picked, heard } = s.test!
  const ready = now.input === "speak" ? !!heard : now.input === "order" ? picked.length === now.tiles!.length : true
  const last = at() === questions.length - 1
  return {
    head: `<div class="card-header abc-head test-head">${btn("test-list", icon("ArrowLeft") + `<span>${t("All tests", "Alle Tests")}</span>`, "ghost")}<strong>${run.level} · ${areaNames()[now.area]}</strong><span class="test-count">${at() + 1} / ${questions.length}</span></div>`,
    body: `<form id="test-form" key="${run.seed}-${at()}-${now.input}" data-input="${now.input}">
      <progress class="progress" max="${questions.length}" value="${at()}" data-size="xs" aria-label="${t("Answered questions", "Beantwortete Fragen")}"></progress>
      <div class="test-question"><h2>${esc(now.how[s.lang])}</h2>${stimulus(now)}${controls(now)}</div>
      <div class="card-footer test-actions">
        ${btn("test-skip", t("I don’t know", "Weiß ich nicht"), "outline")}
        <button type="submit" class="btn" ${ready ? "" : "disabled"}>${last ? t("Finish", "Fertig") : t("Next", "Weiter")}${icon("ArrowRight")}</button>
      </div>
    </form>`,
  }
}

function mistake(index: number) {
  const { questions, run } = s.test!
  const now = asked(questions, run, index)
  const answer = run.answers[index]
  const given = !answer ? t("no answer", "keine Antwort") : now.input === "choice" ? label(now.options![Number(answer)]) : answer
  // Under a sentence with a gap stands the word, under a text the question.
  const task = now.ask?.[s.lang] ?? now.ru ?? now.audio
  const meaning = now.meaning?.[s.lang]
  const right = label(now.solution)
  return `<li><small>${index + 1} · ${esc(now.how[s.lang])}</small>
    ${task && task !== right ? `<p>${esc(task)}${now.base ? ` (${esc(now.base)})` : ""}</p>` : ""}${meaning ? `<p class="test-note">${esc(meaning)}</p>` : ""}
    <p class="test-given">${icon("X")}<span>${esc(given)}</span></p>
    <p class="test-right">${icon("Check")}<strong lang="${langOf(now.solution)}">${esc(right)}</strong>${speaker(right, langOf(now.solution))}</p></li>`
}
function bar(area: Area, { right, total }: { right: number; total: number }) {
  return `<div class="test-area"><span>${areaNames()[area]}</span><progress class="progress" max="${total}" value="${right}" aria-label="${areaNames()[area]}"></progress><b>${right} / ${total}</b></div>`
}
/** A passed level above that of the app: ask whether the app should follow. */
function levelQuestion(level: LevelId, passed: boolean) {
  const choice = s.test!.level
  if (choice === "raised") return `<section class="test-level" role="status">${icon("CheckCircle2")}<p>${t(`The app is now set to level ${level}.`, `Die App steht jetzt auf Niveau ${level}.`)}</p></section>`
  if (choice || !passed || level === "A0" || level <= s.level) return ""
  return `<section class="test-level" aria-label="${t("Level of the app", "Niveau der App")}">
    <p><strong>${t(`Set the whole app to level ${level}?`, `Soll die ganze App auf Niveau ${level} umgestellt werden?`)}</strong> ${t(`Then you get dialogues, vocabulary, exercises and chat for ${level}. You can change it back at any time.`, `Dann bekommst du Dialoge, Vokabeln, Übungen und Chat für ${level}. Zurückstellen kannst du jederzeit.`)}</p>
    <div>${btn("test-level-yes", t(`Yes, set to ${level}`, `Ja, auf ${level} umstellen`), "default")}${btn("test-level-no", t(`No, stay at ${s.level}`, `Nein, bei ${s.level} bleiben`), "outline")}</div>
  </section>`
}
function resultPage(result: Result): View {
  const { level } = s.test!.run
  const passed = isPassed(result)
  const next = levelIds[levelIds.indexOf(level) + 1]
  const goal = needed(result.total)
  const weakest = areas.toSorted((a, b) => result.areas[a].right / result.areas[a].total - result.areas[b].right / result.areas[b].total)[0]
  const practice: Record<Area, [string, Icon]> = { words: level === "A0" ? ["alphabet", "Baby"] : ["vocab", "Layers"], dialogue: ["lessons", "TalkingFace"], exercise: ["exercises", "NotebookPen"] }
  const [view, sign] = practice[weakest]
  const viewName = { vocab: t("Vocabulary", "Vokabeln"), lessons: t("Dialogues", "Dialoge"), exercises: t("Exercises", "Übungen"), alphabet: t("Basics", "Grundkurs") }[view]
  const text = passed
    ? level === "A0"
      ? t("You can read and write Russian letters.", "Du kannst russische Buchstaben lesen und schreiben.")
      : t(`You have reached level ${level}.`, `Du hast das Niveau ${level} erreicht.`)
    : t(`You need ${goal} right answers for ${level}. Your weakest part was “${areaNames()[weakest]}”.`, `Für ${level} brauchst du ${goal} richtige Antworten. Am schwersten fiel dir der Teil „${areaNames()[weakest]}“.`)
  return {
    head: `<div class="card-header abc-head test-head">${btn("test-list", icon("ArrowLeft") + `<span>${t("All tests", "Alle Tests")}</span>`, "ghost")}<strong>${t("Result", "Ergebnis")} · ${level}</strong><span class="test-count"></span></div>`,
    body: `<div id="test-result">
      <section class="test-verdict" data-passed="${passed}"><b class="test-badge">${level}</b><div><h2>${passed ? t("Passed!", "Geschafft!") : t("Not passed yet", "Noch nicht geschafft")}</h2><p>${text}</p></div><strong class="test-points">${result.right} / ${result.total}</strong></section>
      ${levelQuestion(level, passed)}
      <section class="test-areas">${areas.map((area) => bar(area, result.areas[area])).join("")}</section>
      <div class="test-next">${passed && next ? btn("test-start-" + next, t(`Go on with ${next}`, `Weiter mit ${next}`) + icon("ArrowRight"), "default") : ""}${passed ? "" : btn(view, icon(sign) + t(`Practice: ${viewName}`, `Üben: ${viewName}`), "default")}${btn("test-start-" + level, icon("RotateCcw") + t("New questions", "Neue Fragen"), "outline")}</div>
      ${result.wrong.length ? `<h3>${t("Take another look", "Schau dir das noch einmal an")}</h3><ol class="test-mistakes">${result.wrong.map(mistake).join("")}</ol>` : ""}
    </div><div id="test-cheer">${cheer(result)}</div>`,
  }
}
function cheer(result: Result) {
  if (!s.hit) return ""
  const { serial, praise } = s.hit
  return cheerCard({ serial, image: picture(winner()).slice(1), praise, won: true, note: `<b>${s.test!.run.level}</b> · ${result.right} / ${result.total}` })
}

function overview(): View {
  const open = readRun()
  const level = reached(s.tests)
  const next = nextLevel(s.tests)
  const step = (id: LevelId) => {
    const [name, skill] = about(id)
    const best = s.tests[id]
    const passed = isPassed(best)
    const included = !passed && !!level && levelIds.indexOf(id) < levelIds.indexOf(level)
    const state = passed ? "passed" : included ? "included" : id === next ? "next" : "open"
    const score = best
      ? `${best.right} / ${best.total} · ${new Date(best.day + "T12:00").toLocaleDateString(s.lang)}`
      : included
        ? t(`Reached with ${level}`, `Mit ${level} schon erreicht`)
        : ""
    const action =
      open?.level === id
        ? btn("test-resume", t("Continue", "Fortsetzen"), "default")
        : btn("test-start-" + id, best ? t("Again", "Noch einmal") : t("Start", "Starten"), state === "next" && !open ? "default" : "outline", `aria-label="${t("Start test", "Test starten")} ${id}"`)
    return `<li class="test-step" data-state="${state}" key="${id}"><b class="test-badge">${passed || included ? icon("Check") : ""}${id}</b><div><strong>${name}</strong><p>${skill}</p>${score ? `<small>${score}</small>` : ""}</div>${action}</li>`
  }
  const [, skill] = level ? about(level) : ["", t("Start with A0 and take one test after another until you no longer pass. If you already speak some Russian, start with A1 or a higher level.", "Fang mit A0 an und mach einen Test nach dem anderen, bis du einen nicht mehr schaffst. Wenn du schon etwas Russisch kannst, fang gleich mit A1 oder einem höheren Niveau an.")]
  return {
    head: `<div class="card-header abc-head test-head"><strong>${level ? t(`Your level: ${level}`, `Dein Niveau: ${level}`) : t("Which level are you?", "Welches Niveau hast du?")}</strong></div>`,
    body: `<div id="tests"><p class="test-intro">${skill}</p><ol>${levelIds.map(step).join("")}</ol></div>`,
  }
}
export function tests(): View {
  const now = question()
  if (now) return questionPage(now)
  return s.test?.result ? resultPage(s.test.result) : overview()
}
