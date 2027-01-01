import { course } from "./courses/chosen"
import { t, told } from "./i18n"
import type { Language } from "./languages"
import { cheerCard } from "./cheer-view"
import { words, type Phrase } from "./learning/content"
import { localDay } from "./learning/challenge"
import { picture } from "./learning/content"
import { asked, questionsOf, type Option, type Question } from "./tests/questions"
import { addTests, areas, evaluate, isPassed, keepRun, levelIds, needed, nextLevel, reached, readRun, type Area, type LevelId, type Result, type Run } from "./tests/results"
import { btn, esc, icon, s, typingField, voiceControls, type Icon, type View } from "./ui"

const { language: taught } = course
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
    A0: [t("Alphabet"), t("You can read and write letters and simple words.")],
    A1: [t("First sentences"), t("You can introduce yourself, order food and ask for the way.")],
    A2: [t("Everyday life"), t("You can talk about plans, past events and daily life.")],
    B1: [t("On your own"), t("You can give reasons and follow most conversations.")],
    B2: [t("At ease"), t("You can understand demanding texts and discuss them.")],
  })[level] as [string, string]
const areaNames = (): Record<Area, string> => ({ words: t("Vocabulary"), dialogue: t("Dialogue"), exercise: t("Exercises") })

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
  return audio ? { id: "test", text: audio, own: "", mood: "neutral", secret: !!hidden } : undefined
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
export const winner = () => words.find(({ text }) => text === course.winner)!

/** The avatar shows a text of the course. A translation shows nothing there. */
const speaker = (text: string, lang: Language, hidden = false) =>
  btn("test-say", icon("Volume2"), "ghost", `data-size="icon" data-say="${esc(text)}" data-lang="${lang}" ${hidden ? 'data-secret="true"' : ""} aria-label="${lang === taught ? t("Read aloud") : t("Read translation aloud")}${hidden ? "" : ": " + esc(text)}"`)
const label = (option: Option | string) => (typeof option === "string" ? option : "text" in option ? option.text : told(option.say))
const langOf = (option: Option | string): Language => (typeof option === "string" || "text" in option ? taught : s.lang)

function stimulus({ image, audio, hidden, text, marked, base, meaning, ask, mute, id }: Question) {
  const html = esc(text ?? "").replaceAll("___", '<span class="test-gap" role="img" aria-label="…"></span>')
  const shown = marked && marked !== text ? html.replace(new RegExp(`(?<!\\p{L})${marked}(?!\\p{L})`, "iu"), "<mark>$&</mark>") : html
  // A voice cannot read a gap.
  const reads = !!text && !mute && !text.includes("___")
  const line = text ? `<p class="test-text" lang="${taught}" data-long="${text.length > 90}" data-letter="${text.length === 1}"><span>${shown}${base ? ` <small>(${esc(base)})</small>` : ""}</span>${reads ? speaker(text, taught) : ""}</p>` : ""
  // In a conversation the teacher speaks first, and then the learner answers with this.
  const replies = !!audio && !hidden
  const native = meaning ? `<p class="test-meaning" lang="${s.lang}"><span>${replies ? `<small>${t("What you want to say:")}</small> ` : ""}${esc(told(meaning.say))}</span>${speaker(told(meaning.say), s.lang)}</p>` : ""
  const drawing = image ? `<img class="test-picture" src="${image}" alt="" key="${esc(id)}">` : ""
  const listen = audio && hidden ? `<div class="test-listen">${speaker(audio, taught, true)}<span>${t("Listen again")}</span></div>` : ""
  return `${drawing || listen ? `<div class="test-cue">${drawing}${listen}</div>` : ""}
    ${replies ? line + native : native + line}
    ${ask ? `<p class="test-ask"><span>${esc(told(ask.say))}</span>${speaker(told(ask.say), s.lang)}</p>` : ""}`
}
function controls({ input, options, places, tiles, how, mute }: Question) {
  if (input === "choice")
    return `<div class="test-choices">${places!
      .map((place) => {
        const option = options![place]
        return `<div class="test-choice"><label><input type="radio" name="answer" value="${place}" required><span lang="${langOf(option)}">${esc(label(option))}</span></label>${mute && langOf(option) === taught ? "" : speaker(label(option), langOf(option))}</div>`
      })
      .join("")}</div>`
  if (input === "type") return typingField(told(how.say))
  if (input === "order") {
    const { picked } = s.test!
    const tile = (i: number, placed: boolean) => btn("test-tile-" + i, esc(tiles![i]), placed ? "secondary" : "outline", `key="${placed ? "placed" : "tile"}-${i}" ${!placed && picked.includes(i) ? "disabled" : ""}`)
    return `<div class="test-line" lang="${taught}" aria-label="${t("Your answer")}">${picked.map((i) => tile(i, true)).join("")}</div><div class="test-tiles" lang="${taught}">${tiles!.map((_, i) => tile(i, false)).join("")}</div>`
  }
  return `<div id="spoken">${voiceControls()}</div>${btn("test-write", icon("PenLine") + t("Write instead"), "ghost")}`
}
function questionPage(now: Question): View {
  const { run, questions, picked, heard } = s.test!
  const ready = now.input === "speak" ? !!heard : now.input === "order" ? picked.length === now.tiles!.length : true
  const last = at() === questions.length - 1
  return {
    head: `<div class="card-header abc-head test-head">${btn("test-list", icon("ArrowLeft") + `<span>${t("All tests")}</span>`, "ghost")}<strong>${run.level} · ${areaNames()[now.area]}</strong><span class="test-count">${at() + 1} / ${questions.length}</span></div>`,
    body: `<form id="test-form" key="${run.seed}-${at()}-${now.input}" data-input="${now.input}">
      <progress class="progress" max="${questions.length}" value="${at()}" data-size="xs" aria-label="${t("Answered questions")}"></progress>
      <div class="test-question"><h2>${esc(told(now.how.say))}</h2>${stimulus(now)}${controls(now)}</div>
      <div class="card-footer test-actions">
        ${btn("test-skip", t("I don’t know"), "outline")}
        <button type="submit" class="btn" ${ready ? "" : "disabled"}>${last ? t("Finish") : t("Next")}${icon("ArrowRight")}</button>
      </div>
    </form>`,
  }
}

function mistake(index: number) {
  const { questions, run } = s.test!
  const now = asked(questions, run, index)
  const answer = run.answers[index]
  const given = !answer ? t("no answer") : now.input === "choice" ? label(now.options![Number(answer)]) : answer
  // Under a sentence with a gap stands the word, under a text the question.
  const task = (now.ask && told(now.ask.say)) ?? now.text ?? now.audio
  const meaning = now.meaning && told(now.meaning.say)
  const right = label(now.solution)
  return `<li><small>${index + 1} · ${esc(told(now.how.say))}</small>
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
  if (choice === "raised") return `<section class="test-level" role="status">${icon("CheckCircle2")}<p>${t("The app is now set to level {level}.", { level })}</p></section>`
  if (choice || !passed || level === "A0" || level <= s.level) return ""
  return `<section class="test-level" aria-label="${t("Level of the app")}">
    <p><strong>${t("Set the whole app to level {level}?", { level })}</strong> ${t("Then you get dialogues, vocabulary, exercises and chat for {level}. You can change it back at any time.", { level })}</p>
    <div>${btn("test-level-yes", t("Yes, set to {level}", { level }), "default")}${btn("test-level-no", t("No, stay at {level}", { level: s.level }), "outline")}</div>
  </section>`
}
function resultPage(result: Result): View {
  const { level } = s.test!.run
  const passed = isPassed(result)
  const next = levelIds[levelIds.indexOf(level) + 1]
  const goal = needed(result.total)
  const weakest = areas.toSorted((a, b) => result.areas[a].right / result.areas[a].total - result.areas[b].right / result.areas[b].total)[0]
  const viewNames = { vocab: t("Vocabulary"), lessons: t("Dialogues"), exercises: t("Exercises"), alphabet: t("Basics") }
  const practice: Record<Area, [keyof typeof viewNames, Icon]> = { words: level === "A0" ? ["alphabet", "Baby"] : ["vocab", "Layers"], dialogue: ["lessons", "TalkingFace"], exercise: ["exercises", "NotebookPen"] }
  const [view, sign] = practice[weakest]
  const text = passed
    ? level === "A0"
      ? t("You can read and write Russian letters.")
      : t("You have reached level {level}.", { level })
    : t("You need {goal} right answers for {level}. Your weakest part was “{area}”.", { goal, level, area: areaNames()[weakest] })
  return {
    head: `<div class="card-header abc-head test-head">${btn("test-list", icon("ArrowLeft") + `<span>${t("All tests")}</span>`, "ghost")}<strong>${t("Result")} · ${level}</strong><span class="test-count"></span></div>`,
    body: `<div id="test-result">
      <section class="test-verdict" data-passed="${passed}"><b class="test-badge">${level}</b><div><h2>${passed ? t("Passed!") : t("Not passed yet")}</h2><p>${text}</p></div><strong class="test-points">${result.right} / ${result.total}</strong></section>
      ${levelQuestion(level, passed)}
      <section class="test-areas">${areas.map((area) => bar(area, result.areas[area])).join("")}</section>
      <div class="test-next">${passed && next ? btn("test-start-" + next, t("Go on with {next}", { next }) + icon("ArrowRight"), "default") : ""}${passed ? "" : btn(view, icon(sign) + t("Practice: {viewName}", { viewName: viewNames[view] }), "default")}${btn("test-start-" + level, icon("RotateCcw") + t("New questions"), "outline")}</div>
      ${result.wrong.length ? `<h3>${t("Take another look")}</h3><ol class="test-mistakes">${result.wrong.map(mistake).join("")}</ol>` : ""}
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
        ? t("Reached with {level}", { level })
        : ""
    const action =
      open?.level === id
        ? btn("test-resume", t("Continue#test"), "default")
        : btn("test-start-" + id, best ? t("Again#test") : t("Start"), state === "next" && !open ? "default" : "outline", `aria-label="${t("Start test")} ${id}"`)
    return `<li class="test-step" data-state="${state}" key="${id}"><b class="test-badge">${passed || included ? icon("Check") : ""}${id}</b><div><strong>${name}</strong><p>${skill}</p>${score ? `<small>${score}</small>` : ""}</div>${action}</li>`
  }
  const [, skill] = level ? about(level) : ["", t("Start with A0 and take one test after another until you no longer pass. If you already speak some Russian, start with A1 or a higher level.")]
  return {
    head: `<div class="card-header abc-head test-head"><strong>${level ? t("Your level: {level}", { level }) : t("Which level are you?")}</strong></div>`,
    body: `<div id="tests"><p class="test-intro">${skill}</p><ol>${levelIds.map(step).join("")}</ol></div>`,
  }
}
export function tests(): View {
  const now = question()
  if (now) return questionPage(now)
  return s.test?.result ? resultPage(s.test.result) : overview()
}
