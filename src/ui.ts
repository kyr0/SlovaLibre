import { course, courses, explaining } from "./courses/chosen"
import { language, lessonTitle, meaning, t, topicTitle, type Key } from "./i18n"
import { languages, natives, type Language } from "./languages"
import { stored } from "./stored"
import { storedPlayed, storedScores } from "./progress"
import { alphabet, basicsScore, tableWord, wordStep } from "./alphabet-view"
import { bookButton, exercises, sheetScore } from "./exercises-view"
import { readResults } from "./exercises/results"
import { tests, type OpenTest } from "./tests-view"
import { reached, readTests } from "./tests/results"
import { letters } from "./learning/alphabet"
import { cheerCard } from "./cheer-view"
import { glow, goal, rolling } from "./goal"
import { localDay, tallyOf } from "./learning/challenge"
import { levels, readLevel, type Level } from "./learning/level"
import type { Example } from "./learning/rules"
import type { SheetId } from "./learning/sheets"
import { extraBytes } from "./local/bergamot"
import { inList, packs, speechPacks, type Status } from "./local/packs"
import { chatModels, type ChatModel } from "./local/lfm"
import { wordMeanings } from "./local/translate"
import { annotate } from "./learning/notes"
import { quickReply, saying } from "./learning/followup"
import type { Quick } from "./learning/quick"
import type { Praise } from "./learning/praise"
import { done, nextLine, rehearsal } from "./learning/rehearsal"
import type { Turn } from "./local/tutor"
import { loudest, readVolume } from "./voice/loudness"
import { Dialogue, readTeacher, teachers, version, type Teacher } from "./learning/dialogue"
import { dictionaryReady, loadDictionary } from "./learning/dictionary"
import type { Role } from "./learning/scene"
import { genderOf, personalize, readerOf, roleName, type Gender } from "./learning/gender"
import { licenses, sources } from "./licenses"
import { alternatives, exercise, initialMode, maxTries, modes, rotation, type Mode } from "./learning/practice"
import { df$ } from "defuss-query"
import { draw, patch, place } from "./draw"
import {
  ALargeSmall,
  Baby,
  CircleAlert,
  Clock,
  Hash,
  RussianRuble,
  Euro,
  DollarSign,
  Trophy,
  NotebookPen,
  GraduationCap,
  Printer,
  BookOpen,
  MessagesSquare,
  Layers,
  ListChecks,
  Settings2,
  Globe,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Mic,
  PenLine,
  MicOff,
  Bookmark,
  BookmarkCheck,
  AudioLines,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
  Send,
  Shuffle,
  RotateCcw,
  Check,
  Square,
  X,
  ArrowRight,
  Headphones,
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Download,
  Mars,
  Venus,
  Languages,
  Trash2,
  LoaderCircle,
  Upload,
} from "lucide"
import {
  cardLevel,
  lessons,
  lessonsAt,
  levelOf,
  topics,
  topicOf,
  cardOf,
  cardsFor,
  exampleFor,
  firstWords,
  sentenceOf,
  withGap,
  picture,
  spokenWords,
  phrases,
  words,
  matchesCard,
  matchingLessons,
  type Phrase,
} from "./learning/content"
import { target } from "./learning/token"
import { isKnown, review, type Rating, type Review } from "./learning/schedule"
import { Playback } from "./voice/playback"
import { detectorOptions, pauses } from "./voice/mic-gate"
import { clock, seconds, waveform } from "./voice/note"
const { language: taught } = course
/** A round face that speaks: Lucide has none with an open mouth and sound. */
const TalkingFace = [
  ["circle", { cx: 10, cy: 12, r: 8 }],
  ["path", { d: "M6.5 13.5h7a3.5 3.5 0 0 1-7 0Z" }],
  ["path", { d: "M7.3 9.3v.01M12.7 9.3v.01" }],
  ["path", { d: "M20.5 8.5a6.5 6.5 0 0 1 0 7" }],
] as const
const icons = {
  TalkingFace,
  GraduationCap,
  ALargeSmall,
  Baby,
  CircleAlert,
  Clock,
  Hash,
  RussianRuble,
  Euro,
  DollarSign,
  Trophy,
  NotebookPen,
  Printer,
  BookOpen,
  MessagesSquare,
  Layers,
  ListChecks,
  Settings2,
  Globe,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Mic,
  PenLine,
  MicOff,
  Bookmark,
  BookmarkCheck,
  AudioLines,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
  Send,
  Shuffle,
  RotateCcw,
  Check,
  Square,
  X,
  ArrowRight,
  Headphones,
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Download,
  Mars,
  Venus,
  Languages,
  Trash2,
  LoaderCircle,
  Upload,
}
export type Icon = keyof typeof icons
export const icon = (name: Icon) =>
  `<svg key="icon-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="20" height="20" data-icon="${name}">${icons[
    name
  ]
    .map(
      ([tag, props]) =>
        `<${tag} ${Object.entries(props)
          .map(([k, v]) => `${k}="${v}"`)
          .join(" ")}></${tag}>`,
    )
    .join("")}</svg>`
/**
 * VERIFIED: Templates are plain strings. Every text from the learner, a model or storage needs this before it goes in.
 * Card ids and texts of the app itself go in as they are.
 */
export const esc = (v: string) =>
  v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;")
export const btn = (a: string, html: string, variant = "ghost", attrs = "") =>
  `<button type="button" key="action-${a}" class="btn" data-action="${a}" data-variant="${variant}" ${attrs}>${html}</button>`
export const ib = (a: string, i: Icon, label: string, attrs = "", variant = "ghost") =>
  btn(a, icon(i), variant, `data-size="icon" aria-label="${label}" title="${label}" ${attrs}`)
/** The blocks on the cover show the first letters of the alphabet. */
const latin = /^a/i.test(letters[0].letter)
const scene = (i = s.lesson) => `scenes/${lessons[i].id}.svg`
const ahead = new Map<string, HTMLImageElement>()
/** Fetch the pictures that one tap would show next, so that they do not appear after their text. */
function lookAhead(sources: string[]) {
  for (const src of sources) {
    if (ahead.has(src)) continue
    const image = new Image()
    image.src = src
    ahead.set(src, image)
  }
}
const badge = (label: string) => `<span class="badge" data-variant="secondary">${label}</span>`
const trigger = (id: string) => `aria-controls="${id}" aria-haspopup="dialog"`
const two = (n: number) => String(n).padStart(2, "0")
const set = (target: string, html: string) => draw(document.querySelector(target)!, html)
export const player = new Playback()
player.volume = readVolume(localStorage.getItem("volna:volume"))
export type Page = "alphabet" | "lessons" | "chat" | "vocab" | "exercises" | "tests"
export const pages: Page[] = ["alphabet", "lessons", "chat", "vocab", "exercises", "tests"]
/** The text fields that the keyboard on the screen writes into. */
export const messageFields = "#lesson-text, #message, #abc-text"
const startLevel = readLevel(localStorage.getItem(stored("volna:level")))
/** Where a level goes on: with the given dialogue if it belongs to the level, otherwise with the first one that is not done. */
export function resume(level: Level, id: string | null, played: ReadonlySet<string>) {
  const list = lessonsAt(level)
  return lessons.indexOf(list.find((l) => l.id === id) ?? list.find((l) => !played.has(l.id)) ?? list[0])
}
const selected = resume(startLevel, localStorage.getItem(stored("lesson")), storedPlayed())
const storedGender = localStorage.getItem("volna:gender")
export const s = {
  /** The learner's own gender in dialogues. Unset until chosen: the lesson's original role applies. */
  gender: (storedGender === "f" || storedGender === "m" ? storedGender : undefined) as Gender | undefined,
  /** The learner's own name, if they entered one. It stays in this browser. */
  name: localStorage.getItem("volna:name") ?? "",
  /** The level of the whole app: dialogues, vocabulary, exercises and chat. */
  level: startLevel,
  page: "alphabet" as Page,
  /** The language that the app explains in. */
  get lang() {
    return language()
  },
  /** What is marked in the window with the languages, until the learner applies it. */
  pair: { learning: course.language, native: language() },
  lesson: selected,
  dialogue: new Dialogue(lessons[selected]),
  teacher: readTeacher(localStorage.getItem(stored("teacher"))),
  /** Object URLs of the still portraits, once unpacked. */
  portraits: {} as Partial<Record<Teacher, string>>,
  /** Show the word itself next to the prompt while the learner answers. */
  showText: localStorage.getItem("choiceHint") !== "hide",
  line: 0,
  translations: localStorage.getItem("translations") !== "false",
  speechStatus: "",
  autoSpeak: localStorage.getItem("volna:autoSpeak") !== "no",
  /** Send a spoken message as soon as its text is there. */
  autoSend: localStorage.getItem("volna:autoSend") === "yes",
  silence: pauses.find((n) => String(n) === localStorage.getItem("silenceFrames")) ?? detectorOptions.debounceOff,
  reviews: new Map<string, Review>(),
  current: undefined as Phrase | undefined,
  scope: "",
  cardQuery: "",
  mode: initialMode(localStorage.getItem("practiceMode")),
  cursor: Math.max(0, Number.parseInt(localStorage.getItem("mixedCursor") ?? "0", 10) || 0) % rotation.length,
  checked: undefined as boolean | undefined,
  answer: "",
  skipped: false,
  /** Wrong answers for this card so far. */
  wrong: [] as string[],
  attempt: 0,
  /** Praise for the last right answer. */
  praise: undefined as Praise | undefined,
  floatingKeys: localStorage.getItem("volna:russianKeys") !== "no",
  wordsOnly: localStorage.getItem("wordsOnly") === "yes",
  checking: false,
  revealed: false,
  grading: false,
  all: false,
  playing: false,
  paused: false,
  busy: false,
  expanded: false,
  /** The volume slider is open. */
  volumeOpen: false,
  /** The microphone is switched on, for every view. */
  mic: false,
  /** What it does in this view. Empty where nothing listens. */
  live: "",
  /** The microphone is on, but this view cannot listen yet. */
  starting: false,
  heard: "",
  recording: false,
  messages: [] as Turn[],
  model: "idle" as "idle" | "loading" | "ready",
  modelCached: false,
  modelError: "",
  packs: {} as Record<string, Status>,
  /** Chat models stored in this browser. */
  llms: [] as ChatModel[],
  packLoading: undefined as { id: string; fraction: number } | undefined,
  packError: false,
  chatDeck: [] as Phrase[],
  previousForms: new Set<string>(),
  scenario: undefined as (typeof lessons)[number] | undefined,
  take: false,
  /** Speech or a tapped suggestion filled the message field, and the learner has not touched the text yet. */
  dictated: false,
  /** The next message is translated and not sent. This is what the message field held before. */
  quick: undefined as { text: string; dictated: boolean; recording?: Int16Array[] } | undefined,
  quicks: { chat: [] as Quick[], lessons: [] as Quick[] },
  /** The quick translation that the avatar shows and reads, until the conversation goes on. */
  noted: undefined as Quick | undefined,
  /** The teacher says the next line. What the learner could answer appears afterwards. */
  replying: false,
  /** The sent reply whose recording plays. */
  replaying: undefined as number | undefined,
  tab: "letters" as "letters" | "rules" | SheetId,
  /** Row of the alphabet table that the avatar shows. */
  letter: 0,
  /** The word that each letter shows, 0 to 2. */
  picks: letters.map(() => 0),
  /** The current row of the numbers, times and prices. */
  rows: { numbers: 0, clock: 0, prices: 0 } as Record<SheetId, number>,
  scores: storedScores(),
  /** Dialogues that the learner has played through. */
  played: storedPlayed(),
  /** Words that were just said right. `serial` restarts the animation. */
  hit: undefined as { words: Phrase[]; counted: number; serial: number; praise: Praise } | undefined,
  /** Last example that was played from the special rules. */
  example: undefined as Example | undefined,
  exampleLang: course.language,
  /** The open worksheet. Empty in the overview. */
  sheet: "",
  /** The part of the worksheets that the overview shows. */
  part: localStorage.getItem(stored("volna:exercises-part")) ?? "",
  results: readResults(),
  /** The best result of each level test. */
  tests: readTests(),
  test: undefined as OpenTest | undefined,
  /** What a speaker button of a worksheet or test read last. The avatar hides it if it is the answer. */
  said: undefined as (Phrase & { secret: boolean }) | undefined,
}
/** The icon of a button that shows the state of the microphone, as in a video call. */
const micIcon = () => (s.starting ? "LoaderCircle" : s.mic ? "Mic" : "MicOff")
const micLabel = (start: string) =>
  s.starting ? t("Starting mic…") : s.mic ? t("Turn microphone off") : start
const voiceChatLabel = () => micLabel(t("Start voice chat"))
/** Beside the text fields and in the header. All of them switch the same microphone. */
export const micButton = (start: string, attrs = "", variant: "secondary" | "ghost" = "secondary") =>
  ib("mic", micIcon(), micLabel(start) + " (M)", `aria-pressed="${s.mic}" aria-keyshortcuts="m" ${attrs}`, s.mic ? "default" : variant)
const meter = () =>
  s.live ? `<progress class="progress" id="level" max="1" value="0" aria-label="${t("Microphone")}"></progress>` : ""
/** A running sentence blocks the rest. On a card a tap counts more than what the microphone hears. */
export const engaged = () => (s.page !== "vocab" && s.recording) || s.checking
/** Spoken messages go by themselves. The enlarged portrait covers the message field, so there they always do. The setting stays. */
export const sendsSpeech = () => s.autoSend || (s.expanded && (s.page === "lessons" || s.page === "chat"))
/** The teacher must not answer for the learner. In chat the learner can interrupt, unless messages send themselves. */
export const teacherSpeaks = () => (s.page !== "chat" || sendsSpeech()) && (s.playing || s.busy) && !s.paused
/** The name of a teacher as the learner writes it. */
/** In the writing of their own language, whatever language the page has: reading the names belongs to learning it. */
const tutorName = (teacher: Teacher) => teachers[teacher].name
const speaking = () => t("{name} is speaking…", { name: tutorName(s.teacher) })
/** Tells the learner in the empty message field when to speak. */
function placeholder(idle: string) {
  if (s.quick) idle = t("What do you want to say?")
  if (!s.live) return idle
  if (s.starting) return esc(s.live)
  return teacherSpeaks()
    ? speaking()
    : t("Speak. Your sentence appears here…")
}
/** From the first spoken sound until the text is final. */
/** Covers the page while the finished recording becomes text. Nothing else can be pressed then, and the learner sees that the app is at work. */
export function veil() {
  const cover = document.getElementById("veil")!
  if (cover.hasAttribute("data-on") === s.checking) return
  if (s.checking) set("#veil", `<div>${interpreting()}</div>${btn("give-up", icon("X") + t("Cancel"), "outline")}`)
  cover.toggleAttribute("data-on", s.checking)
}
const interpreting = () =>
  `<span class="interpreting"><span class="interpreting-bars" aria-hidden="true">${"<i></i>".repeat(5)}</span>${t("Interpreting your words…")}</span>`
/** The message field. The animation stands in it while it is empty, and below it otherwise: the learner may read a suggestion from it. */
const draftField = (input: string) =>
  `<div class="draft">${input}<div class="draft-status" role="status">${engaged() && !messageText() ? interpreting() : ""}</div></div>`
export const welcome = saying("welcome")
export const lesson = () => lessons[s.lesson]
/** The learner's gender in the chat: the saved choice, else the role in the scene, else a man. */
export const learnerGender = (): Gender => s.gender ?? (s.scenario ? genderOf(s.scenario.speakers[1]) : "m")
/** The voice and the picture of the learner. */
export const learnerVoice = (): Teacher => learnerGender()
const learnerName = () => esc(s.name) || t("You")
const learnerRole = (role: Role) => t(roleName(role, s.gender ?? genderOf(role)))
/** Recast the open dialogue for this teacher and learner. Progress and earlier replies stay. */
export function recast(source = lesson()) {
  const next = personalize(source, s.teacher, s.gender)
  if (s.dialogue.lesson.id === source.id) s.dialogue.lesson = next
  else s.dialogue = new Dialogue(next)
  if (s.scenario) s.scenario = personalize(rehearsal(lessons.find((l) => l.id === s.scenario!.id)!), s.teacher, s.gender)
}
recast()
export const current = () => version(s.dialogue.lesson.lines[s.line], s.teacher)
/** The cards of the chosen collection. A topic shows only those of the level, `kept` also the easier ones that the learner has begun. */
const all = (kept = false) => {
  if (s.scope === "chat") return s.chatDeck
  const cards = cardsFor(s.scope, lesson(), s.reviews, s.wordsOnly)
  if (s.scope === "lesson" || s.scope === "a0") return cards
  return cards.filter((p) => {
    const level = cardLevel(p)!
    return level === s.level || (kept && level < s.level && s.reviews.has(p.id))
  })
}
/** Cards to learn. What the learner knows from easier levels comes back too, or it would be forgotten. */
export const due = () =>
  all(true)
    .filter((p) => (s.reviews.get(p.id)?.due ?? 0) <= Date.now())
    .sort((a, b) => (s.reviews.get(a.id)?.due ?? Infinity) - (s.reviews.get(b.id)?.due ?? Infinity))
/** The cards of the open list. */
const listed = () => all().filter((p) => matchesCard(p, s.cardQuery))
/** The card before or after the current one, without wrapping around: in review order, or in the list, where next starts at the top. */
export function neighbor(step: -1 | 1) {
  const list = s.all ? listed() : due()
  const index = list.findIndex((p) => p.id === s.current?.id)
  if (index < 0) return s.all && step > 0 ? list[0] : undefined
  return list[index + step]
}
let hide: ReturnType<typeof setTimeout>
/** A tip is a small blue hint in the upper right corner. Other messages appear at the bottom. */
export function notify(message: string, kind: "message" | "tip" = "message") {
  const notice = df$<HTMLElement>("#notice")
  notice.attr("data-kind", kind)
  notice.text(message).prop("hidden", false)
  clearTimeout(hide)
  hide = setTimeout(() => notice.prop("hidden", true), 5400)
}
export function nav() {
  document.documentElement.lang = s.lang
  const entries: [Page, Icon, string][] = [
    ["alphabet", "Baby", t("Basics")],
    ["vocab", "Layers", t("Vocabulary")],
    ["exercises", "NotebookPen", t("Exercises")],
    ["lessons", "TalkingFace", t("Dialogues")],
    ["chat", "MessagesSquare", t("Chat")],
    ["tests", "GraduationCap", t("Tests")],
  ]
  set(
    "#top",
    `<div id="brand"><picture><source media="(min-width: 821px) and (max-width: 1040px)" srcset="logo.svg#bird"><img src="logo.svg" alt="SlovaLibre"></picture></div>
  <nav class="flex items-center gap-1" aria-label="${t("Main menu")}">${entries.map(([key, i, title]) => btn(key, icon(i) + title, s.page === key ? "secondary" : "ghost", s.page === key ? 'aria-current="page"' : "")).join("")}</nav>
  <div id="tools" class="flex items-center gap-2">${micButton(t("Turn microphone on"), "", "ghost")}${btn("language", icon("Globe") + `${taught} / ${s.lang}`.toUpperCase() + icon("ChevronDown"), "ghost", trigger("language") + ` aria-label="${t("Languages")} · ${languages[taught].name} / ${languages[s.lang].name}"`)}<span></span>${ib("settings", "Settings2", t("Settings"), trigger("settings"))}</div>`,
  )
  heading()
}
/** Another level or table has another goal, so the number must not run from one to the other. */
const goalKey = () => [s.page, ...(s.page === "alphabet" ? [s.tab] : s.page === "lessons" || s.page === "vocab" ? [s.level] : [])].join("-")
/** The score in the page header: how many of all words or dialogues the learner has got right. */
const highscore = (points: number, max: number, label = t("Words you got right")) => {
  const key = goalKey()
  const number = goal(key, points, !!s.hit, (value) => value.toLocaleString(s.lang))
  return `<div class="highscore" role="img" data-goal="${key}" ${glow()} title="${label}" aria-label="${label}: ${points} / ${max}">${icon("Trophy")}<strong>${number}</strong> / ${max.toLocaleString(s.lang)}</div>`
}
/** One choice for the whole app, offered wherever it changes what the view shows. */
const levelPicker = () =>
  `<label for="app-level">${t("Level")}</label><select id="app-level" class="select" aria-label="${t("Level")}" title="${t("For dialogues, vocabulary, exercises and chat")}">${Object.keys(levels).map((level) => `<option key="${level}" ${s.level === level ? "selected" : ""}>${level}</option>`).join("")}</select>`
/** The dialogue before or after the open one in its level, as a place in the list of all dialogues. */
export function neighborLesson(step: -1 | 1) {
  const list = lessonsAt(s.level)
  const next = list[list.indexOf(lesson()) + step]
  return next && lessons.indexOf(next)
}
export function heading() {
  let eyebrow = t("SPEAKING PRACTICE"),
    title = t("Chat"),
    note = t("Learn to speak and write freely. The AI runs locally in your browser."),
    controls = ""
  if (s.page === "chat") {
    eyebrow = t("LOCAL AI CHAT")
    controls = pictureRow() + levelPicker()
  }
  if (s.page === "alphabet") {
    eyebrow = t("FIRST STEPS · A0")
    title = t("Basics")
    note = t("Read letters, numbers and the time, understand prices")
    const { started, total, standing, about } = basicsScore()
    controls = `<small id="challenge" title="${about}">${standing.map((part) => `<span>${part}</span>`).join("")}</small>` + highscore(started, total)
  } else if (s.page === "exercises") {
    eyebrow = t("WORKSHEETS")
    title = t("Exercises")
    note = t("Solve them here or print the workbook")
    const score = sheetScore()
    controls = (score ? highscore(score.done, score.total, t("Worksheets you completed")) : "") + bookButton()
  } else if (s.page === "tests") {
    eyebrow = t("LEVEL TESTS")
    title = t("Tests")
    note = t("Find out where you stand")
    const level = reached(s.tests)
    const label = t("Your level")
    controls = level ? `<div class="highscore" role="img" ${glow()} title="${label}" aria-label="${label}: ${level}">${icon("Trophy")}<strong>${level}</strong></div>` : ""
  } else if (s.page === "lessons") {
    const list = lessonsAt(s.level)
    eyebrow =
      t("DIALOGUE ") +
      two(list.indexOf(lesson()) + 1) +
      ` <span>/ ${two(list.length)} · ${topicTitle(topicOf(lesson()))}</span>`
    // Speaking a title would end a recording.
    const wait = engaged() ? "disabled" : ""
    title =
      `<span style="--chars:${lessonTitle(lesson()).length}">${lessonTitle(lesson())}</span>` +
      ib("title-native", "Volume2", t("Read the title aloud"), wait)
    note =
      `<span style="--chars:${lesson().title.length}">${esc(lesson().title)}</span>` +
      ib("title-text", "Volume2", t("Read the title aloud {in}"), wait)
    const played = list.filter(({ id }) => s.played.has(id)).length
    controls =
      pictureRow() +
      levelPicker() +
      highscore(played, list.length, t("Dialogues you completed")) +
      btn("choose", icon("LayoutGrid") + t("All dialogues"), "outline", trigger("choose")) +
      ib(
        "prevLesson",
        "ChevronLeft",
        t("Previous dialogue"),
        neighborLesson(-1) === undefined ? "disabled" : "",
        "outline",
      ) +
      ib(
        "nextLesson",
        "ChevronRight",
        t("Next dialogue"),
        neighborLesson(1) === undefined ? "disabled" : "",
        "outline",
      )
  } else if (s.page === "vocab") {
    const blocked = engaged() || s.grading
    const cards = words.filter((card) => cardLevel(card) === s.level)
    eyebrow = t("IMPORTANT WORDS FROM A0 TO B2")
    title = t("Vocabulary")
    note = s.all
      ? t("Browse and search all cards")
      : t("Learn new words with spaced repetition")
    controls =
      levelPicker() +
      highscore(cards.filter((card) => isKnown(s.reviews.get(card.id))).length, cards.length) +
      btn(
        "browse",
        icon(s.all ? "ArrowLeft" : "Layers") + (s.all ? t("Review") : t("All cards")),
        "outline",
      ) +
      ib("prev", "ChevronLeft", t("Previous card"), blocked || !neighbor(-1) ? "disabled" : "", "outline") +
      ib("next", "ChevronRight", t("Next card"), blocked || !neighbor(1) ? "disabled" : "", "outline")
  }
  set(
    "#heading",
    `<div id="heading-title">${s.page === "lessons" ? btn("scene", `<img src="${scene()}" decoding="sync" alt="" key="scene-${lesson().id}">`, "ghost", trigger("scene") + ` aria-label="${t("View scene")}"`) : `<span key="view-${s.page}"><img src="scenes/view-${s.page === "alphabet" && latin ? "alphabet-latin" : s.page}.svg" decoding="sync" alt=""></span>`}<div><div class="overline">${eyebrow}</div><h1>${title}</h1><small id="heading-note" ${s.page === "lessons" ? `lang="${taught}"` : ""}>${note}</small></div></div><div class="flex gap-2 items-center">${controls}</div>`,
  )
}
/** The phrase that the avatar shows and reads. Chat has its own. */
export function shown() {
  if (s.noted) return s.noted
  if (s.page === "lessons") return current()
  if (s.page === "vocab") return s.current
  if (s.page === "alphabet") return s.tab === "rules" ? s.example : tableWord()
  if (s.page === "exercises" || s.page === "tests") return s.said?.secret ? undefined : s.said
}
/** Pictures found for a text, or undefined while the search runs. */
const found = new Map<string, Phrase[] | undefined>()
let pictures: Phrase[] = []
/** What was said in the dialogue or chat so far, the latest first. */
function* spokenTexts() {
  if (s.noted) yield s.noted.text
  if (s.page === "lessons") for (let line = s.line; line >= 0; line--) yield version(s.dialogue.lesson.lines[line], s.teacher).text
  if (s.page !== "chat") return
  for (const { user, reply, complete } of s.messages.toReversed()) {
    // Half a word at the end of a growing reply could be another word.
    if (complete) yield reply
    yield user
  }
  if (!s.messages.length) yield welcome.text
}
/** The words with a picture in the latest text that has any. The one before stays until the search has an answer. */
function latestPictures() {
  for (const text of spokenTexts()) {
    if (!found.has(text)) {
      found.set(text, undefined)
      void import("./learning/pictured")
        .then(({ picturesFor }) => picturesFor(text))
        .then(
          (cards) => {
            found.set(text, cards)
            stage()
          },
          () => found.delete(text),
        )
    }
    const cards = found.get(text)
    if (!cards) return pictures
    if (cards.length) return (pictures = cards)
  }
  return (pictures = [])
}
const wordPictures = () =>
  latestPictures()
    .map((card) => `<img key="shown-${card.id}" src="${picture(card).slice(1)}" alt="${esc(`${card.text}: ${meaning(card)}`)}" title="${esc(`${card.text} · ${meaning(card)}`)}">`)
    .join("")
/** Stands in the page header beside the level, and on a narrow screen at the top of the conversation. The styles show one of them. */
const pictureRow = () => `<div class="word-pictures" key="word-pictures">${wordPictures()}</div>`
/** The speaker button and, above it, a slider from silent to 150 percent. */
function volumeControl() {
  const percent = Math.round(player.volume * 100)
  const label = t("Volume")
  const button = ib(
    "volume",
    player.muted ? "VolumeX" : percent < 50 ? "Volume1" : "Volume2",
    `${label} · ${percent} %`,
    `aria-expanded="${s.volumeOpen}" aria-controls="volume-panel"`,
  )
  const top = loudest * 100
  const slider = s.volumeOpen
    ? `<div id="volume-panel"><output for="volume" data-loud="${percent > 100}">${percent} %</output><input id="volume" type="range" min="0" max="${top}" step="5" value="${percent}" aria-label="${label}" aria-orientation="vertical" aria-valuetext="${percent} %" data-loud="${percent > 100}" style="--fill:${(percent / top) * 100}%"></div>`
    : ""
  return `<div id="volume-control">${button}${slider}</div>`
}
export function stage() {
  veil()
  const name = tutorName(s.teacher)
  const place = document.getElementById("stage")!
  place.setAttribute("aria-label", name + t(", teacher"))
  place.style.backgroundImage = `url("backdrops/${teachers[s.teacher].id}.webp")`
  const tutor = (key: Teacher) =>
    btn("teacher-" + teachers[key].id, icon(key === "f" ? "Venus" : "Mars") + `<span lang="${taught}">${tutorName(key)}</span>`, "ghost", `role="tab" aria-selected="${s.teacher === key}"`)
  const pick = `<div id="teacher" class="tabs" role="tablist" aria-label="${t("Teacher")}">${tutor("f")}${tutor("m")}</div>`
  set(
    "#stageTop",
    `${pick}${ib("expand", s.expanded ? "Minimize2" : "Maximize2", s.expanded ? t("Minimize") : t("Expand"))}`,
  )
  // The enlarged portrait covers the conversation, so it shows the pictures itself.
  set("#pictures", s.expanded ? wordPictures() : "")
  for (const row of document.querySelectorAll(".word-pictures")) draw(row, wordPictures())
  const p = shown()
  const isLesson = s.page === "lessons",
    isAlphabet = s.page === "alphabet",
    isSheet = s.page === "exercises" || s.page === "tests",
    isChat = s.page === "chat"
  const hide = recallHidden() && p
  const text = hide
    ? meaning(hide)
    : (p?.text ?? (isChat ? s.messages.at(-1)?.reply || (!s.messages.length ? welcome.text : "") : ""))
  const reference = hide && s.showText
  const sub = reference
    ? hide.text
    : p
      ? isAlphabet || isSheet || (translating() && (!!s.noted || isLesson || s.revealed))
        ? meaning(p)
        : ""
      : isChat && !s.messages.length && s.translations
        ? meaning(welcome)
        : ""
  // Chat shows its last message, unless something was translated since.
  const inTalk = isChat && !s.noted
  const gloss = inTalk ? s.messages.at(-1) : undefined
  const subtitle = gloss ? s.translations && gloss.translations?.[s.lang] : sub
  const readMeaning = inTalk ? (gloss ? "listen-gloss-" + (s.messages.length - 1) : "listen-hello") : reference ? "hear-reference" : "translate"
  const setup = isChat && s.model !== "ready"
  const blocked = engaged() || s.grading
  const prev = ib(
    "prev",
    "SkipBack",
    isLesson
      ? t("Previous line")
      : isAlphabet
        ? t("Previous word")
        : t("Previous card"),
    isAlphabet
      ? wordStep(-1)
        ? ""
        : "disabled"
      : blocked || (isLesson ? s.line === 0 : !neighbor(-1))
        ? "disabled"
        : "",
  )
  const next = ib(
    "next",
    "SkipForward",
    isLesson
      ? t("Next line")
      : isAlphabet
        ? t("Next word")
        : t("Next card"),
    isAlphabet
      ? wordStep(1)
        ? ""
        : "disabled"
      : blocked || (isLesson ? s.line >= s.dialogue.lastVisible : !neighbor(1))
        ? "disabled"
        : "",
  )
  const play = ib(
    "play",
    s.playing && !s.paused ? "Pause" : "Play",
    s.playing && !s.paused ? t("Pause") : t("Play"),
    (isLesson || s.page === "vocab") && engaged() ? "disabled" : "",
  )
  const mic = btn(
    "mic",
    icon(s.starting ? "LoaderCircle" : "Mic") + voiceChatLabel(),
    s.mic ? "secondary" : "default",
    `aria-pressed="${s.mic}" aria-keyshortcuts="m"`,
  )
  const speed = btn("speed", player.rate + "×", "ghost", `aria-label="${t("Playback speed")} · ${player.rate}×"`)
  const volume = volumeControl()
  // Every view has this button right behind the large text.
  const reads = !inTalk ? "hear" : s.messages.length ? "listen-reply-" + (s.messages.length - 1) : "listen-welcome"
  const wait = isChat ? s.recording || (s.messages.length ? s.busy : s.playing) : !isAlphabet && blocked
  const hear = text ? ib(reads, "Volume2", t("Read aloud"), wait ? "disabled" : "") : ""
  set(
    "#overlay",
    `<div id="speech-status" role="status">${esc(s.speechStatus)}</div><div id="subtitles"><div lang="${hide ? s.lang : taught}" id="line-text">${esc(text)}${hear}</div>${subtitle ? btn(readMeaning, `<span lang="${reference ? taught : s.lang}">${esc(subtitle)}</span>` + icon("Volume2"), "ghost", isChat && (s.recording || s.busy) ? "disabled" : "") : ""}</div>
 ${isLesson ? `<div id="track"><progress class="progress" max="${lesson().lines.length}" value="${s.line + 1}" data-size="xs" aria-label="${t("Line")}"></progress><span>${s.line + 1} / ${lesson().lines.length}</span></div>` : ""}
 <div id="transport" class="flex items-center justify-between">${speed}<div class="flex items-center gap-3">${isLesson ? prev + play + next : isChat ? (setup ? badge("LFM2.5 · 350M") : mic + (!s.recording && (s.busy || s.playing) ? ib("stop", "Square", t("Stop reply")) : "")) : p ? ((isAlphabet ? s.tab === "rules" : isSheet || s.all) ? play : prev + play + next) : ""}</div>${volume}</div>`,
  )
  // The score changes with every answer. Which card comes before and after depends on the one that the stage shows.
  if (s.page === "vocab" || s.page === "alphabet") heading()
  if (s.page === "vocab") markCard()
}
/** Topics with a dialogue of the level. */
const topicsAt = (level: Level) => topics.filter(({ scenes }) => scenes.some((l) => levelOf(l) === level))
/** Whether the vocabulary can still show the chosen collection after a change of the level. */
export const hasScope = (level: Level) => ["", "lesson", "chat", ...(level === "A1" ? ["a0"] : []), ...topicsAt(level).map(({ id }) => id)].includes(s.scope)
function options(includeLesson = false) {
  const collections = includeLesson
    ? (s.level === "A1" ? `<option value="a0">${t("Basic words · A0")}</option>` : "") +
      (s.chatDeck.length ? `<option value="chat">${t("This chat")}</option>` : "") +
      `<option value="lesson">${t("Current dialogue")} · ${lessonTitle(lesson())}</option>`
    : ""
  return `<option value="">${t("All topics")}</option>${collections}${topicsAt(s.level).map((topic) => `<option value="${topic.id}">${topicTitle(topic)}</option>`).join("")}`
}
const search = (id: string, label: string, query = "") =>
  `<input class="input" type="search" id="${id}" aria-label="${label}" placeholder="${label}" value="${esc(query)}" autocomplete="off">`
const noHits = () =>
  `<p role="status">${t("No matches. Try a different word or topic.")}</p>`
function lessonOptions() {
  return `<select id="topic" class="select" aria-label="${t("Dialogue topic")}">${options()}</select>
 ${search("lesson-search", t("Search for a word or a title"))}
 <div id="choices">${lessonsAt(s.level)
   .map((l, at) => [l, lessons.indexOf(l), at] as const)
   .map(([l, i, at]) =>
     btn(
       "choose-" + i,
       `<img class="scene-thumb" src="scenes/${l.id}.svg" loading="lazy" decoding="async" alt=""><span class="index">${two(at + 1)}</span><span class="choice-text">${lessonTitle(l)}<small lang="${taught}">${l.title}</small></span>` +
         (i === s.lesson ? icon("Check") : ""),
       i === s.lesson ? "secondary" : "ghost",
       "data-dialog-close",
     ),
   )
   .join("")}
 <div id="no-lessons" hidden>${noHits()}</div></div>`
}
export function filterLessons() {
  const matches = new Set(
    matchingLessons(
      df$<HTMLSelectElement>("#topic")[0].value,
      df$<HTMLInputElement>("#lesson-search")[0].value,
    ),
  )
  let hits = 0
  document.querySelectorAll<HTMLButtonElement>("#choices button").forEach((el) => {
    const hit = matches.has(Number(el.dataset.action!.slice(7)))
    el.hidden = !hit
    hits += Number(hit)
  })
  df$("#no-lessons").prop("hidden", hits !== 0)
  document.getElementById("choices")!.scrollTop = 0
}
const settingsTabs = ["preferences", "models", "licenses"] as const
export type SettingsTab = (typeof settingsTabs)[number]
let openTab: SettingsTab = "preferences"
export function settingsTab(tab: SettingsTab) {
  openTab = tab
  for (const name of settingsTabs) {
    document.getElementById("settings-" + name)!.hidden = name !== tab
    document.getElementById("settings-tab-" + name)!.setAttribute("aria-selected", String(name === tab))
  }
}
export function dialog(id: string) {
  const el = document.getElementById(id) as HTMLDialogElement & { api: { setState(s: string): void } }
  if (id === "choose") {
    df$("#topic").prop("value", "")
    df$("#lesson-search").prop("value", "")
    filterLessons()
  }
  if (id === "settings") settingsTab("preferences")
  el.api.setState("open")
  if (id === "choose")
    document.querySelector(`[data-action="choose-${s.lesson}"]`)?.scrollIntoView({ block: "nearest" })
}
export function previewChat(forms: string[]) {
  set("#collect .dialog-body", wordList(forms.map((form) => cardRow(cardOf(form)!)), "collect-now", t("Practice")))
  dialog("collect")
}
const megabytes = (bytes: number) => Math.max(1, Math.round(bytes / 1e6)) + "\u00a0MB"
const missingPacks = () => speechPacks.filter((p) => s.packs[p.id] && !s.packs[p.id].ready)
const packSize = () => megabytes(missingPacks().reduce((sum, p) => sum + s.packs[p.id].missing, 0))
/** What the models take up in this browser. */
const storedSize = () =>
  Object.values(s.packs).reduce((sum, p) => sum + p.bytes - p.missing, 0) + s.llms.reduce((sum, m) => sum + m.bytes, 0)
function packList() {
  const purpose = {
    VAD: t("Detects when you speak"),
    ASR: t("Understands your voice"),
    TTS: t("Reads aloud"),
    MT: t("Translates in the chat"),
  }
  const names = { ru: t("Russian"), en: t("English"), de: t("German") }
  const loading = s.packLoading
  const stored = (id: string, name: string) =>
    `<span class="pack-ready">${icon("CheckCircle2")}${t("Ready")}${ib("unpack-" + id, "Trash2", t("Remove") + " " + name.trim(), loading ? "disabled" : "")}</span>`
  const row = (id: string, name: string, facts: string[], state: string, ready: boolean, extra = "") =>
    `<li data-pack="${id}" data-ready="${ready}"><div><strong>${name}</strong><small>${facts.filter(Boolean).join(" · ")}</small></div>${state}${extra}</li>`
  const inChat = btn("chat", icon("MessagesSquare") + t("Load in chat"), "outline", 'data-size="sm" data-dialog-close')
  const rows = packs.filter((p) => inList(p, s.packs[p.id])).map((p) => {
    const status = s.packs[p.id]
    const active = loading?.id === p.id
    const percent = Math.round((loading?.fraction ?? 0) * 100)
    const spoken = p.languages.map((l) => names[l]).join(", ")
    const label = `${p.kind} ${p.name} ${spoken}`
    // Voices share some files, so a part of the model can be there already.
    const rest = status && status.missing < status.bytes ? " · " + megabytes(status.missing) : ""
    const state = active
      ? `<span role="status">${percent}%</span>`
      : status?.ready
        ? stored(p.id, label)
        : p.kind === "MT"
          ? inChat
          : status
            ? btn("pack-" + p.id, icon("Download") + t("Download") + rest, "outline", `data-size="sm" aria-label="${t("Download")} ${label}" ${loading ? "disabled" : ""}`)
            : badge(t("Unavailable"))
    return row(
      p.id,
      `${p.kind} · ${p.name}`,
      [spoken, purpose[p.kind], status ? megabytes(status.bytes) : ""],
      state,
      !!status?.ready,
      active ? `<progress class="progress" max="1" value="${loading.fraction}" aria-label="${p.kind} ${p.name}"></progress>` : "",
    )
  })
  for (const model of chatModels) {
    const { id, name, bytes } = model
    const current = model === chatModels[0]
    const ready = s.llms.includes(model)
    // An earlier model appears only while it takes up space.
    if (!ready && !current) continue
    const use = current ? t("Answers in chat") : t("No longer used")
    rows.push(row(id, "LLM · " + name, [use, megabytes(bytes)], ready ? stored(id, "LLM " + name) : inChat, ready))
  }
  const action = loading
    ? btn("cancel-packs", t("Cancel"), "outline")
    : missingPacks().length
      ? btn("download-packs", icon("Download") + t("Download all") + " · " + packSize(), "default")
      : ""
  return `<p>${t("Dialogues, vocabulary and voice chat run on this device with these models. They load from Hugging Face by themselves, once each, and stay in this browser.")}</p>
  <ul>${rows.join("")}</ul>
  ${s.packError ? `<p role="alert">${t("Download failed. Check your connection and storage, then try again.")}</p>` : ""}
  ${storedSize() ? `<p id="pack-total">${t("Stored in this browser")}: <strong>${megabytes(storedSize())}</strong></p>` : ""}
  ${action}${!loading && (s.llms.length || packs.some((p) => s.packs[p.id]?.ready)) ? btn("clear-packs", t("Remove all downloads"), "ghost") : ""}`
}
export function refreshPacks() {
  if (document.getElementById("pack-list")) set("#pack-list", packList())
}
function licenseList() {
  const link = (url: string, text: string) => `<a href="${url}" target="_blank" rel="noreferrer">${text}</a>`
  const groups = licenses.map(({ title, entries }) => {
    const rows = entries.map(
      ({ name, use, license, source, text }) => {
        return `<li><div><strong>${link(source, esc(name))}</strong><small>${esc(t(use))}</small></div><span>${text ? link(text, license) : license}</span></li>`
      },
    )
    return `<h3>${t(title)}</h3><ul>${rows.join("")}</ul>`
  })
  const code = sources.map(([name, file]) => file.startsWith("https:") ? link(file, name) : `<a href="${file}" download>${name}</a>`).join(" · ")
  const own = t("SlovaLibre is free software under the")
  return `<p>${own} ${link("LICENSE.txt", "GNU General Public License 3.0")}.</p>${groups.join("")}<p>${t("Source code")}: ${code}</p>`
}
export function dialogs() {
  const modal = (id: string, title: string, html: string) =>
    `<dialog class="dialog" id="${id}" role="dialog" aria-modal="true" aria-labelledby="${id}-title"><div class="dialog-content"><div class="dialog-header flex items-center justify-between"><h2 class="dialog-title" id="${id}-title">${title}</h2>${ib("close", "X", t("Close"), "data-dialog-close")}</div><div class="dialog-body">${html}</div></div></dialog>`
  /** In the language that the learner has just chosen, because they may not read the one before. */
  const languageChoice = () => {
    const { learning, native } = s.pair
    const say = (key: Key) => t(key, undefined, native)
    const group = (name: string, title: string, list: Language[], now: Language) =>
      `<h3 id="${name}-title">${title}</h3><div class="languages" role="group" aria-labelledby="${name}-title">${list
        .map((lang) => btn(`${name}-${lang}`, `<span aria-hidden="true">${languages[lang].flag}</span> ${languages[lang].name}${lang === now ? icon("Check") : ""}`, lang === now ? "secondary" : "ghost", `lang="${lang}" aria-pressed="${lang === now}"`))
        .join("")}</div>`
    return `${group("learn", say("Learning language"), Object.keys(courses) as Language[], learning)}
      ${group("explain", say("Translation language"), natives.filter(explaining), native)}
      ${learning === taught ? "" : `<p>${say("For a new learning language the page loads again. Your progress in each language stays.")}</p>`}
      ${btn("languages-apply", say("Apply"), "default", "data-dialog-close")}`
  }
  const names = { preferences: t("Preferences"), models: t("AI models"), licenses: t("Licenses") }
  const tabs = settingsTabs
    .map((id) => btn("settings-" + id, names[id], "ghost", `id="settings-tab-${id}" role="tab" aria-controls="settings-${id}" aria-selected="${id === openTab}"`))
    .join("")
  const tabPanel = (id: SettingsTab, html: string) =>
    `<section id="settings-${id}" role="tabpanel" aria-labelledby="settings-tab-${id}" ${id === openTab ? "" : "hidden"}>${html}</section>`
  const preferences = `<h3>${t("About you")}</h3>
 <label class="label" for="learner-name">${t("Your name")}</label>
 <input id="learner-name" class="input" type="text" maxlength="24" autocomplete="off" placeholder="${t("You")}" value="${esc(s.name)}">
 <label class="label" for="learner-gender">${t("You are")}</label>
 <select id="learner-gender" class="select">${s.gender ? "" : `<option key="unset" value="" selected disabled>${t("Please choose")}</option>`}<option key="f" value="f" ${s.gender === "f" ? "selected" : ""}>${t("a woman")}</option><option key="m" value="m" ${s.gender === "m" ? "selected" : ""}>${t("a man")}</option></select>
 <p>${t("This sets your picture, your voice, the word forms and your roles in the dialogues. Your name and your choice stay in this browser.")}</p>
 <h3>${t("Speaking and typing")}</h3>
 <label class="label"><input class="switch" type="checkbox" id="auto-speak" ${s.autoSpeak ? "checked" : ""}>${t("Read chat replies automatically")}</label>
 <label class="label"><input class="switch" type="checkbox" id="keys-switch" ${s.floatingKeys ? "checked" : ""}>${t("Show the on-screen keyboard while typing")}</label>
 <label class="label" for="silence">${t("Pause that ends a sentence")}</label>
 <select id="silence" class="select">${pauses.map((n, i) => `<option value="${n}" ${s.silence === n ? "selected" : ""}>${[t("Fast"), t("Balanced"), t("Extra time")][i]} · ${((n * 32) / 1000).toLocaleString(s.lang, { style: "unit", unit: "second", unitDisplay: "short", maximumFractionDigits: 1 })}</option>`).join("")}</select>
 <label class="label"><input class="switch" type="checkbox" id="auto-send" ${s.autoSend ? "checked" : ""}>${t("Send spoken messages automatically")}</label>
 <p>${t("In chat and dialogues. If this is off, your words wait in the text field until you press Enter.")}</p>
 <h3>${t("Progress")}</h3>
 <p>${t("Your progress is stored in this browser only. Save it to a file to keep a copy or to load it in another browser.")}</p>
 <div class="flex flex-wrap gap-2">${btn("progress-save", icon("Download") + t("Save to a file"), "outline")}${btn("progress-load", icon("Upload") + t("Load from a file"), "outline")}</div>
 <input type="file" id="progress-file" accept=".json,application/json" aria-label="${t("Load from a file")}" hidden>`
  const settings = `<div class="tabs" role="tablist" aria-label="${t("Settings")}">${tabs}</div>
  ${tabPanel("preferences", preferences)}
  ${tabPanel("models", `<div id="pack-list">${packList()}</div>`)}
  ${tabPanel("licenses", licenseList())}`
  // An open window stays open, because its component notes that on the element.
  patch(
    document.getElementById("dialogs")!,
    modal("collect", t("Words from this chat"), "") +
      modal(
        "scene",
        lessonTitle(lesson()),
        `<img src="${scene()}" alt=""><h3 lang="${taught}">${lesson().title}</h3>${btn("study-words", icon("Layers") + t("{count} {count:word|words}", { count: spokenWords(lesson()).length }), "default", "data-dialog-close")}`,
      ) +
      modal(
        "words",
        t("Words in this dialogue"),
        wordList(spokenWords(lesson()).map((p) => cardRow(p)), "study-words", t("Practice")),
      ) +
      modal("choose", t("All dialogues"), lessonOptions()) +
      modal(
        "language",
        t("Languages", undefined, s.pair.native),
        languageChoice(),
      ) +
      modal("settings", t("Settings"), settings),
  )
}
const bars = (levels: number[]) =>
  levels.map((level, i) => `<i style="--level:${level};--i:${i}"></i>`).join("")
/** Playback button, waveform and length of a recording. The bars fill while it plays. */
function recordingPlayer(audio: Int16Array[], which: number, action: string, attrs = "") {
  const active = s.replaying === which && s.playing
  const levels = waveform(audio)
  const state = active ? `data-playing="${s.paused ? "paused" : "running"}"` : ""
  return `${ib(action, active && !s.paused ? "Pause" : "Play", active && !s.paused ? t("Pause") : t("Listen to my recording"), attrs)}
    <span class="note-wave" aria-hidden="true" ${state} style="--step:${(seconds(audio) / levels.length).toFixed(3)}s">${bars(levels)}</span><time>${clock(seconds(audio))}</time>`
}
/** A round portrait beside a message. */
function face(who: Teacher) {
  const portrait = s.portraits[who]
  return `<div class="message-avatar"><span class="avatar" data-face="${teachers[who].id}">${portrait ? `<img class="avatar-image" src="${portrait}" alt="">` : ""}</span></div>`
}
/**
 * A sentence to tap, with a meaning under each word and its translation.
 * A button cannot contain another one, so the button of the sentence covers the bubble and the speakers lie on top.
 * `sign` shows what a tap does. Where a tap only reads the sentence aloud, it takes the place of the speaker.
 */
function sentenceBubble(p: Phrase, action: string, sign: Icon, title: string, { look = "", attrs = "", hear = "", native = "" }) {
  // A line of a dialogue has people who say it. What its words mean is written down.
  const words = s.translations ? glossed(p.text, { ...(p.cast ? { line: p.id } : {}), sentence: meaning(p) }) : esc(p.text)
  const off = attrs.includes("disabled") ? "disabled" : ""
  const speaker = (reads: string, label: string) => ib(reads, "Volume2", label, off)
  return `<div class="bubble offer" ${look}><div class="bubble-content">${hear ? icon(sign) : ""}<div class="phrasing">
      <div class="offer-line"><button type="button" class="offer-take" data-action="${action}" title="${title}" ${attrs}><strong lang="${taught}">${words}</strong></button>${hear ? speaker(hear, t("Read aloud")) : icon(sign)}</div>
      ${s.translations ? `<div class="offer-line"><span lang="${s.lang}">${esc(meaning(p))}</span>${speaker(native, t("Read translation aloud"))}</div>` : ""}
    </div></div></div>`
}
/** What the learner says next. A dialogue wants exactly this sentence, a chat only suggests one. */
function suggestion(role: Role | undefined, bubbles: string, { before = "", after = "" } = {}) {
  const name = esc(s.name)
  const label =
    s.page === "lessons"
      ? t("Repeat exactly")
      : name
        ? t("{name} could say", { name })
        : t("You could say")
  return `<div class="message suggestion" data-align="end" data-size="sm">${before}<div class="message-content">
    <div class="message-header"><span class="message-name">${label}</span>${role ? `<span class="speaker">${learnerRole(role)}</span>` : ""}</div>
    ${bubbles}
   </div>${after}</div>`
}
const takeLabel = () => t("Write into the message field")
const mineBubble = 'data-align="end" data-variant="tinted"'
/** Tapping a suggestion in chat writes it into the message field. The speakers beside it read it aloud. */
function chatSuggestion(items: [Phrase, string][]) {
  const attrs = s.busy || engaged() ? "disabled" : ""
  const bubbles = items.map(([p, action]) =>
    sentenceBubble(p, action, "PenLine", takeLabel(), {
      look: mineBubble,
      attrs,
      hear: "hear-" + action,
      native: "listen-" + action,
    }),
  )
  return suggestion(s.scenario?.speakers[1], bubbles.join(""), { before: face(learnerVoice()) })
}
/** Vocabulary remembers its own choice, because there the translation can be the answer. */
const translating = () => (s.page === "vocab" ? s.showText : s.translations)
const translationSwitch = () =>
  `<div class="switch-item flex items-center gap-2"><label for="translation">${t("Translation")}</label><input id="translation" type="checkbox" class="switch" role="switch" ${translating() ? "checked" : ""}></div>`
/** Beside the switch: the next message is translated instead of sent. */
const quickButton = (off = false) => {
  const label = t("Translate")
  return btn("quick", icon("Languages") + `<span>${label}</span>`, "outline", `aria-pressed="${!!s.quick}" aria-label="${label}" title="${t("Say it in your language and see it {in}")}" ${off || engaged() ? "disabled" : ""}`)
}
/** What the conversation ends with now. */
export const here = () => (s.page === "chat" ? s.messages.at(-1) : s.dialogue.turn + "/" + s.dialogue.replies.length)
/** The quick translations that were made at this point of the conversation. */
const quicksAfter = (point: unknown) =>
  s.quicks[s.page as "chat" | "lessons"].filter((q) => q.after === point).map((q) => {
    const off = s.busy || engaged() ? "disabled" : ""
    const own = meaning(q)
    const read = q.text ? ib("read-" + q.id, "Volume2", t("Read aloud"), off) : ""
    const words = q.text && s.translations ? glossed(q.text, q.lang === s.lang ? { sentence: own } : {}, "", read) : withButton(q.text || "…", read)
    return `<div class="session-item quick" data-message-id="${q.id}" key="${q.id}"><div class="message">${face(s.teacher)}<div class="message-content">
    <div class="message-header"><span class="message-name" lang="${taught}">${tutorName(s.teacher)}</span><small>${icon("Languages")}${t("Quick translation")}</small></div>
    <div class="bubble"><div class="bubble-content"><p lang="${taught}">${words}</p><p lang="${q.lang}">${withButton(own, ib("own-" + q.id, "Volume2", t("Read your text aloud"), off))}</p></div></div>
    </div></div></div>`
  })
const session = () => document.getElementById("lesson-session")
/** A dialogue that opens is there at once. Messages that join it later slide in. */
function slideLater() {
  const opened = session()!
  delete opened.dataset.animate
  // After the next picture on the screen, not before it.
  requestAnimationFrame(() => setTimeout(() => (opened.dataset.animate = "slide")))
}
function lines() {
  const d = s.dialogue,
    name = tutorName(s.teacher),
    busy = engaged()
  const people = d.lesson.speakers
  const learner = face(readerOf(d.lesson, d.lesson.lines[1].id, s.teacher, s.gender))
  const teacherRole = t(roleName(people[0], s.teacher))
  function reference(i: number) {
    const p = version(d.lesson.lines[i], s.teacher),
      own = i % 2 === 1,
      saved = s.reviews.has(p.id)
    const attrs = `${s.line === i ? 'aria-current="true"' : ""} ${busy ? "disabled" : ""}`
    // A tap on the learner's line writes it into the message field, as in chat. Its speaker reads it.
    const bubble = own
      ? sentenceBubble(p, "line", "PenLine", takeLabel(), {
          look: mineBubble,
          attrs,
          hear: "line-" + i,
          native: "meaning-" + i,
        })
      : sentenceBubble(p, "line-" + i, s.line === i && s.playing ? "AudioLines" : "Volume2", t("Listen {in}"), {
          look: 'data-variant="outline"',
          attrs,
          native: "meaning-" + i,
        })
    const save = ib(
      "save-" + i,
      saved ? "BookmarkCheck" : "Bookmark",
      saved ? t("Saved to vocabulary") : t("Save to vocabulary"),
      `aria-pressed="${saved}"`,
    )
    const message = own
      ? suggestion(people[1], bubble, { before: learner, after: save })
      : `<div class="message" data-size="sm">
   ${face(s.teacher)}
   <div class="message-content">
    <div class="message-header"><span class="message-name" lang="${taught}">${name}</span><span class="speaker">${teacherRole}</span></div>
    ${bubble}
   </div>${save}</div>`
    return `<div class="session-item line" data-message-id="${p.id}" key="${p.id}">${message}</div>`
  }
  const rows: string[] = []
  let replies = 0
  for (let i = 0; i < lesson().lines.length && i <= d.turn; i += 2) {
    rows.push(reference(i), ...quicksAfter(i + "/" + replies))
    d.replies.forEach((reply, idx) => {
      if (reply.line !== i + 1) return
      const label = learnerName() + (reply.audio ? t(" · spoken") : "")
      const replay = reply.audio
        ? `<div class="note-sent">${recordingPlayer(reply.audio, idx, "take-" + idx, busy ? "disabled" : "")}</div>`
        : ""
      rows.push(`<div class="session-item reply" data-message-id="reply-${idx}" key="reply-${idx}" data-match="${reply.matched}"><div class="message" data-align="end">${learner}
    <div class="message-content">
      <div class="message-header"><span class="message-name">${label}</span>${reply.matched ? icon("CheckCircle2") : ""}</div>
      <div class="bubble" data-align="end"><div class="bubble-content">${replay}<span lang="${taught}">${s.translations ? glossed(reply.text, { line: d.lesson.lines[reply.line].id, sentence: meaning(d.lesson.lines[reply.line]) }) : esc(reply.text)}</span></div></div>
    </div>
    ${reply.accepted ? ib("line-" + reply.line, "Volume2", t("Hear the suggested reply"), busy ? "disabled" : "") : ""}
   </div></div>`)
      replies = idx + 1
      rows.push(...quicksAfter(i + "/" + replies))
    })
  }
  if (!d.finished) {
    if (d.retry)
      rows.push(
        `<div class="session-item retry" key="retry-${d.turn}">${t("Try again or continue")} ${btn("accept-reply", t("Continue") + icon("ArrowRight"), "outline", busy ? "disabled" : "")}</div>`,
      )
    if (!s.replying) rows.push(reference(d.turn + 1))
  }
  const progress = `<span class="badge" data-variant="secondary">${Math.min(d.turn / 2 + 1, lesson().lines.length / 2)} / ${lesson().lines.length / 2}</span>`
  const restart = ib("restart-lesson", "RotateCcw", t("Restart dialogue"))
  const learn = btn("lesson-words", icon("Layers") + `<span>${t("Words")}</span>`, "outline", `aria-label="${t("Words")}" title="${t("Words")}" ${trigger("words")}`)
  const composer = `${meter()}<form id="lesson-composer" ${s.quick ? "data-quick" : ""} aria-label="${t("Your reply")}">
    ${micButton(t("Speak your reply"))}
    ${draftField(`<input id="lesson-text" type="text" name="answer" class="input" lang="${s.quick ? s.lang : taught}" aria-label="${s.quick ? t("Text to translate") : t("Your answer {in}")}" placeholder="${placeholder(t("Type {in}…"))}" aria-describedby="draft-hint" value="${esc(d.draft)}" autocomplete="off" maxlength="320" ${keyMode()}>`)}
    ${s.dictated ? "" : floatingKeys()}
    <button class="btn" type="submit" data-size="icon" aria-label="${t("Send")}">${icon("Send")}</button>
    </form><small id="draft-hint" role="status">${hintText()}</small>`
  const done = `<div class="lesson-done" role="status">${icon("CheckCircle2")}${t("Dialogue complete")}
    ${neighborLesson(1) !== undefined ? btn("nextLesson", t("Next dialogue") + icon("ArrowRight"), "default") : btn("choose", t("All dialogues"), "default")}</div>`
  const head = `<div class="card-header"><div class="lesson-label"><h2 class="card-title">${t("Dialogue")}</h2>${progress}${restart}</div>${pictureRow()}<div class="chat-tools">${quickButton(d.finished)}${translationSwitch()}${learn}</div></div>`
  const frame = (content = "") =>
    `<section class="session" id="lesson-session" key="session-${lesson().id}" data-lesson="${lesson().id}" aria-label="${name}" data-default-position="end">${content}</section>`
  const viewport = (content = "") =>
    `<div class="session-viewport" id="rows" role="region" tabindex="0" aria-label="${t("Messages")}">${content}</div>`
  const messages = `<div class="session-content" id="messages" role="log" aria-relevant="additions">${rows.join("")}</div>
    <button type="button" class="session-scroll-button" id="latest" data-to="end" aria-label="${t("Latest message")}"></button>`
  const footer = `<div class="session-footer" id="lesson-footer">${d.finished ? done : composer}</div><div id="lesson-cheer"></div>`
  const open = session()
  if (open?.dataset.lesson !== lesson().id) return { head, body: frame(viewport(messages) + footer) }
  // The session component owns an open dialogue: its frame, where it scrolls and the button at its end.
  const body = () => {
    patch(open.parentElement!, frame())
    patch(open, viewport() + footer)
    patch(document.getElementById("rows")!, messages)
    set("#lesson-cheer", lessonCheer())
  }
  return { head, body }
}
const duration = (ms: number) =>
  ms < 86400000
    ? Math.max(1, Math.round(ms / 60000)) + t(" min")
    : Number((ms / 86400000).toFixed(1)) + t(" d")
export const exerciseNow = () => exercise(s.mode, s.cursor)
export const recallHidden = () => s.page === "vocab" && !s.all && !s.revealed && exerciseNow() !== "read"

function practiceTabs() {
  const labels: Record<Mode, [Icon, string]> = {
    mixed: ["Shuffle", t("Mixed")],
    choice: ["ListChecks", t("Choice")],
    type: ["PenLine", t("Write")],
    speak: ["Mic", t("Speak")],
    read: ["BookOpen", t("Read")],
  }
  const tab = (m: Mode) => btn("mode-" + m, icon(labels[m][0]) + `<span>${labels[m][1]}</span>`, "ghost", `role="tab" aria-selected="${s.mode === m}"`)
  return `<div id="practice-mode" class="tabs" role="tablist" aria-label="${t("Practice mode")}">${modes.map(tab).join("")}</div>`
}
function deckHeader() {
  const filter = `<select id="card-kind" class="select" aria-label="${t("Card type")}"><option value="all">${t("All cards")}</option><option value="words">${t("Words only")}</option></select>`
  return `<div class="card-header">${s.all ? `<h2 class="card-title">${t("All cards")}</h2>${badge(String(listed().length))}` : practiceTabs()}</div>
 <div id="deck-tools"><div class="scope-row"><select class="select" aria-label="${t("Vocabulary topic")}" id="scope">${options(true)}</select>${filter}${s.all ? "" : translationSwitch()}</div>${s.all ? search("word-search", t("Search cards"), s.cardQuery) : ""}</div>`
}
const pic = (p: Phrase, large = false) =>
  `<img key="picture-${p.id}" class="${large ? "flash-art" : "card-thumb"}" src="${picture(p).slice(1)}" alt="" ${large ? 'decoding="sync"' : 'loading="lazy" decoding="async"'}>`
/**
 * A card in a list. A tap on the row or the first speaker reads the word aloud, the second speaker the translation.
 * The list of all cards also shows the sentence of a word of level A0.
 */
function cardRow(p: Phrase, marked = false, example?: Phrase) {
  const sense = meaning(p)
  const speaker = (action: string, label: string) =>
    ib(action + p.id, "Volume2", esc(`${label} · ${action === "listen-" ? p.text : sense}`), action === "listen-" ? "data-wide" : "")
  return `<div class="word-row" key="row-${p.id}" ${marked ? 'aria-current="true"' : ""}>${pic(p)}<div class="phrasing">
    <strong lang="${taught}">${withButton(p.text, speaker("listen-", t("Read aloud")))}</strong>
    <span lang="${s.lang}">${withButton(sense, speaker("native-", t("Read translation aloud")))}</span>
    ${example ? `<small><span lang="${taught}">${withButton(example.text, ib("listen-" + example.id, "Volume2", esc(`${t("Listen to the whole sentence")} · ${example.text}`)))}</span> <span lang="${s.lang}">${esc(meaning(example))}</span></small>` : ""}
  </div></div>`
}
/** The words of a lesson or chat, with a button to practice them. */
const wordList = (rows: string[], action: string, label: string) =>
  `<div class="word-list">${rows.join("")}</div>${btn(action, icon("Layers") + label, "default", "data-dialog-close")}`
/** Mark the chosen card in the list and bring it into view. Only the list scrolls, so the buttons stay where they are. */
function markCard() {
  const list = document.getElementById("list")
  const row = s.current && list?.querySelector(`[data-action="listen-${CSS.escape(s.current.id)}"]`)?.closest(".word-row")
  const marked = list?.querySelector("[aria-current]")
  if (!list || row === marked) return
  marked?.removeAttribute("aria-current")
  if (!row) return
  row.setAttribute("aria-current", "true")
  const [box, at] = [list.getBoundingClientRect(), row.getBoundingClientRect()]
  if (at.top < box.top || at.bottom > box.bottom) list.scrollTop += at.top - box.top - (box.height - at.height) / 2
}
const cardList = () =>
  listed()
    .map((p) => cardRow(p, p.id === s.current?.id, sentenceOf(p)))
    .join("") || noHits()
export function filterCards() {
  set("#list", cardList())
  df$("#panel .card-header .badge").text(String(listed().length))
  document.getElementById("list")!.scrollTop = 0
  markCard()
}

/** The sentences of level A0 are short, so their translation tells which meaning fits. In a dialogue it is written down. */
const inExample = (line: Phrase) => ({ line: line.id, sentence: meaning(line) })
function cue(p: Phrase) {
  const hide = recallHidden()
  const hint = exampleFor(p, s.scope, lesson())
  const busy = engaged() || s.grading ? "disabled" : ""
  const audio = (native: boolean) =>
    ib(
      native ? "translate" : "listen-" + p.id,
      "Volume2",
      native
        ? t("Listen to translation")
        : t("Listen {in}"),
      busy,
      "secondary",
    )
  const context =
    hint && s.revealed
      ? `<div class="examples">${btn("context", icon("Volume2") + `<span>${s.showText ? glossed(hint.line.text, inExample(hint.line)) : esc(hint.line.text)}</span>`, "ghost", `lang="${taught}" ` + busy)}${btn("context-native", icon("Volume2") + esc(meaning(hint.line)), "ghost", `lang="${s.lang}" ` + busy)}</div>`
      : hide && hint
        ? `<div class="answer-row"><p class="cloze" lang="${taught}">${s.showText ? glossed(hint.line.text, inExample(hint.line), p.text) : esc(hint.blank)}</p>${ib("context", "Volume2", t("Listen to the whole sentence"), busy, "secondary")}</div>`
        : ""
  // Listening stays possible while the spelling is hidden. Among the choices it is there anyway.
  const hintRow = hide && exerciseNow() !== "choice"
    ? `<div class="answer-row text-hint">
    ${s.showText ? `<h3 lang="${taught}">${esc(p.text)}</h3>` : '<span aria-hidden="true">•••</span>'}${audio(false)}
    </div>`
    : ""
  return `<div class="answer-row"><h2 lang="${hide ? s.lang : taught}">${esc(hide ? meaning(p) : p.text)}</h2>${audio(hide)}</div>${hintRow}
  ${s.revealed ? `<div class="answer-row"><h3>${esc(meaning(p))}</h3>${audio(true)}</div>` : ""}${context}`
}

/** The microphone of a card or test question, with what it understood. */
export function voiceControls() {
  const busy = s.checking || s.grading ? "disabled" : ""
  const status = s.live && !s.starting && teacherSpeaks() ? speaking() : s.live
  const mic = s.revealed
    ? btn("speak-again", icon("Mic") + t("Try again"), "outline", busy)
    : btn("mic", icon(s.starting ? "LoaderCircle" : "Mic") + (status || t("Speak")), s.mic ? "secondary" : "default", `aria-pressed="${s.mic}" aria-keyshortcuts="m" ${busy}`)
  const replay = s.take
    ? btn("take", icon("Headphones") + t("My recording"), "outline", s.checking ? "disabled" : "")
    : ""
  return `<div class="speak-actions">${mic}${replay}</div>
  ${s.revealed ? "" : meter()}
  ${s.heard ? `<p id="heard" role="status">${esc(s.heard)}</p>` : ""}`
}

/** The standard layout of the language. The keys show capital letters, as on a real keyboard, and write small ones. */
function keyboard() {
  const key = (sign: string) =>
    sign === "⌫"
      ? btn("key-erase", sign, "outline", `aria-label="${t("Backspace")}"`)
      : btn("key-" + sign, sign === "ß" ? sign : sign.toUpperCase(), "outline")
  const rows = course.keyboard.map((row) => Array.from(row, key).join(""))
  return [...rows, key(",") + btn("key-space", t("Space"), "outline") + key("?")].map((row) => `<div class="key-row">${row}</div>`).join("")
}
/** Keyboard that sticks to a message field. CSS shows it only while the field or a key has the focus. */
export const floatingKeys = () =>
  s.floatingKeys && !s.quick
    ? `<div class="keys keys-float" id="floating-keys" role="group" aria-label="${t("On-screen keyboard")}">${keyboard()}</div>`
    : ""
/** The on-screen keys replace a phone's own keyboard. */
export const keyMode = () => `inputmode="${s.floatingKeys && !s.quick ? "none" : "text"}"`

/** `word` is the card to write, whose article may belong to the answer. */
export function typingField(prompt: string, word = "") {
  return `<div class="questionnaire-field">
 <label class="sr-only" for="typed-answer">${prompt}</label>
 <div class="type-row">
 <input id="typed-answer" type="text" name="answer" class="input" placeholder="${(target.headword(word) === word ? undefined : course.withArticle) ?? course.placeholder}" lang="${taught}" required pattern=".*\\S.*" maxlength="160" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${keyMode()}>
 </div>
 <div id="typed-keys" class="keys" role="group" aria-label="${t("On-screen keyboard")}" ${s.floatingKeys ? "" : "hidden"}>
  ${keyboard()}
 </div></div>`
}

function question(p: Phrase, list: Phrase[]) {
  const method = exerciseNow()
  const prompt = {
    choice: t("Choose the translation"),
    type: t("Type your answer {in}"),
    speak: exampleFor(p, s.scope, lesson())
      ? t("Say the word or the whole sentence")
      : t("Say it {in}"),
    read: t("What does this mean?"),
  }[method]
  let controls = ""
  if (method === "choice") {
    // A beginner compares the word with other first words.
    const answers = alternatives(p, !s.scope && sentenceOf(p) ? firstWords : list, phrases)
    controls = `<div class="questionnaire-choices" data-columns="2" lang="${taught}">${answers.map((a) => `<div class="choice-audio"><label class="questionnaire-choice"><input type="radio" name="answer" value="${esc(a.text)}" required ${s.wrong.includes(a.text) ? "disabled" : ""}><span class="questionnaire-choice-label">${esc(a.text)}</span></label>${ib("option-" + a.id, "Volume2", esc(t("Listen to ") + a.text))}</div>`).join("")}</div>`
  } else if (method === "type") {
    controls = typingField(prompt, p.text)
  } else if (method === "speak") {
    controls = '<input type="hidden" name="answer" data-answer>'
  }
  return `<legend class="questionnaire-title">${prompt}</legend>${controls}`
}

function feedback() {
  if (!s.revealed) return ""
  if (s.checked === undefined)
    return s.skipped ? `<span>${t("Answer revealed")}</span>` : ""
  const name = esc(s.name)
  const label = s.checked
    ? t("Correct")
    : name
      ? t("Answer from {name}", { name })
      : t("Your answer")
  const praise = s.praise ? ` · <bdi lang="${taught}">${s.praise.text}</bdi> <small>${esc(meaning(s.praise))}</small>` : ""
  return `<p class="result" data-correct="${s.checked}">${s.checked ? icon("CheckCircle2") : icon("X")}${label}${s.checked ? praise : ` · <bdi lang="${taught}">${esc(s.answer)}</bdi>`}</p>`
}

/** After a wrong answer: how many tries are left. */
function triesLeft() {
  if (s.revealed || !s.wrong.length) return ""
  const left = maxTries - s.wrong.length
  return `<p class="result">${icon("X")}${t("Not right yet")} · ${left === 1 ? t("1 try left") : t("{left} tries left", { left })}</p>`
}

function grades(p: Phrase) {
  const ratings: Rating[] = ["again", "hard", "good", "easy"]
  const labels = [t("Again"), t("Hard"), t("Good"), t("Easy")]
  const failed = s.skipped || s.checked === false || (s.wrong.length > 0 && !s.checked)
  const suggested = failed ? "again" : s.wrong.length ? "hard" : "good"
  return ratings
    .map((r, i) => {
      const d = review(s.reviews.get(p.id), p.id, r, Date.now()).interval
      return `<button type="submit" class="btn" data-action="grade-${r}" data-rating="${r}" data-variant="${r === suggested ? "default" : "outline"}" ${s.grading || s.checking ? "disabled" : ""}><strong>${labels[i]}</strong><span>${duration(d)}</span></button>`
    })
    .join("")
}

type Trainer = HTMLFormElement & { api?: { setState(name: "review" | "default"): void } }
export const trainer = () => document.querySelector<Trainer>("#trainer")
/** Another question gets a new form with fresh fields. */
const formId = () =>
  JSON.stringify([s.current?.id, exerciseNow(), s.lang, s.scope, s.wordsOnly, s.lesson, s.attempt])
/** Every line of the dialogue was right. */
function lessonCheer() {
  if (!s.hit) return ""
  const { serial, praise } = s.hit
  const list = lessonsAt(s.level)
  const note = `${rolling(goalKey(), list.filter(({ id }) => s.played.has(id)).length, String)} / ${list.length} · ${t("Dialogue completed!")}`
  return cheerCard({ serial, image: scene(), praise, won: true, note })
}
/** A right answer is celebrated as in the alphabet. Cards come back by schedule, so this counts the day, not the word. */
function cheer() {
  if (!s.hit) return ""
  const { words, counted, serial, praise } = s.hit
  const today = tallyOf(localStorage.getItem(stored("volna:vocab-today")), localDay())
  const note = `<b>+${counted}</b> ${t("{today} right today", { today })}`
  return cheerCard({ serial, image: picture(words[0]).slice(1), praise, note })
}
function questionnaire(p: Phrase, list: Phrase[]) {
  const method = exerciseNow()
  const quiz = method === "choice" || method === "type"
  const reveal = t("Show answer")
  return `<form id="trainer" key="${esc(formId())}" class="questionnaire" aria-label="${t("Vocabulary review")}" data-persist="none" data-method="${method}" data-shortcuts="digits" data-identity="${esc(formId())}">
   <div id="flash" class="card-content" data-answered="${s.revealed}">
    ${pic(p, true)}
    <div id="cue">${cue(p)}</div>
    <div id="tries" role="status">${triesLeft()}</div>
    <fieldset class="questionnaire-step" data-step="recall" ${quiz ? "data-optional" : ""}>${question(p, list)}</fieldset>
    <fieldset class="questionnaire-step" data-step="rating" data-end hidden>
      <legend class="questionnaire-title sr-only">${t("Rate your recall")}</legend>
      <div id="feedback" role="status" tabindex="-1">${feedback()}</div>
    </fieldset>
    ${method === "speak" ? `<div id="spoken">${voiceControls()}</div>` : ""}
   </div>
   <div class="card-footer questionnaire-actions">
    <button class="btn" type="submit" data-questionnaire="next" data-action="${quiz ? "check" : "reveal"}" data-variant="${method === "speak" ? "outline" : "default"}">${quiz ? t("Check answer") : reveal}</button>
    ${quiz ? `<button class="btn" type="submit" data-questionnaire="skip" data-variant="outline" data-action="reveal">${reveal}</button>` : ""}
    <div id="ratings" data-questionnaire="submit" hidden>${grades(p)}</div>
   </div>
   <div class="questionnaire-complete" role="status">${t("Saving review…")}</div>
   <div id="card-cheer">${cheer()}</div>
  </form>`
}
function vocab() {
  const list = all()
  const head = deckHeader()
  if (s.all) return { head, body: `<div class="card-content" id="list">${cardList()}</div>` }
  const { current } = s
  if (current) {
    const form = trainer()
    // The controller of the questionnaire owns an open form.
    return { head, body: form?.dataset.identity === formId() ? () => refreshTrainer(form, current) : questionnaire(current, list) }
  }
  const next = Math.min(...list.map((p) => s.reviews.get(p.id)?.due ?? Infinity))
  const body = `<div id="flash" class="card-content">${icon("CheckCircle2")}<h2>${t("All caught up")}</h2>
  ${Number.isFinite(next) ? `<p>${t("Next review")} · ${new Date(next).toLocaleString(s.lang)}</p>` : ""}
  </div><div class="card-footer">${btn("browse", t("Browse cards"), "secondary")}</div>`
  return { head, body }
}

// The questionnaire owns the fieldsets, focus, validation and its answer store.
// Update only the sibling regions during speech, audio playback and feedback.
function refreshTrainer(form: Trainer, p: Phrase) {
  if (s.revealed && form.dataset.stateName !== "review" && !s.grading) form.api?.setState("review")
  const flash = form.querySelector<HTMLElement>("#flash")!
  flash.dataset.answered = String(s.revealed)
  if (s.hit) flash.dataset.hit = String(s.hit.serial % 2)
  else delete flash.dataset.hit
  set("#card-cheer", cheer())
  set("#cue", cue(p))
  set("#tries", triesLeft())
  for (const option of form.querySelectorAll<HTMLInputElement>("input[type=radio]")) {
    if (!s.wrong.includes(option.value)) continue
    option.checked = false
    option.disabled = true
  }
  if (exerciseNow() === "speak") set("#spoken", voiceControls())
  if (s.revealed) {
    set("#feedback", feedback())
    set("#ratings", grades(p))
  }
  const next = form.querySelector<HTMLButtonElement>('[data-questionnaire="next"]')!
  next.disabled = s.checking || s.grading
}
function modelSetup() {
  const title = t("Chat on this device")
  const loading = s.model === "loading"
  const label = s.modelError
    ? t("Try again#load")
    : s.modelCached
      ? t("Load cached model")
      : t("Load model · 219 MB").replace("219", String(Math.round((chatModels[0].bytes + extraBytes) / 1e6)))
  const titleText = loading ? t("Loading model…") : title
  return `<div id="intro" class="model-setup">
    ${icon("Cpu")}<h3>${titleText}</h3>
    <p>${t("LFM2.5-350M runs in your browser with WebGPU. The first download comes from Hugging Face. Your messages stay on this device.")}</p>
    ${
      loading
        ? `<div class="progress-field" role="status"><span id="load-status"></span><progress id="load-progress" class="progress" max="1" aria-labelledby="load-status"></progress></div>${btn("cancel-load", t("Cancel"), "outline")}`
        : (s.modelError ? `<p role="alert">${esc(s.modelError)}</p>` : "") +
          btn("load-model", icon("Download") + label, "default")
    }
    <small>${t("The model makes mistakes. The translations can be wrong too.")}</small>
    ${!loading && s.modelCached ? btn("clear-model", t("Remove download"), "ghost") : ""}
  </div>`
}

/** Text with a button behind it. The last word and the button never part at the end of a line. */
export function withButton(text: string, button: string) {
  const [, head, last] = /^(.*\s)?(.*)$/s.exec(text)!
  return `${esc(head ?? "")}<span class="keep">${esc(last)}${button}</span>`
}
/** A text with one meaning under each word. The word `gap` is left out, but its meaning stays. */
function glossed(text: string, hint: { line?: string; sentence?: string } = {}, gap = "", button = "") {
  const parts = annotate(text, s.lang, { ...hint, words: wordMeanings[s.lang] })
  if (!dictionaryReady() && parts.some((p) => p.missing)) void showMeanings()
  return parts
    .map(({ text, note }, i) => {
      const tail = i === parts.length - 1 ? button : ""
      if (tail && !note) return withButton(text, tail)
      const shown = esc(gap ? withGap(text, gap) : text)
      const word = note ? `<ruby>${shown}<rt lang="${s.lang}">${esc(note)}</rt></ruby>` : shown
      return tail ? `<span class="keep">${word}${tail}</span>` : word
    })
    .join("")
}
let awaiting = false
async function showMeanings() {
  if (awaiting) return
  awaiting = true
  try {
    await loadDictionary()
    if (s.page === "chat") transcript()
    else panel()
  } catch {
    // Words with a card keep their translation. The next message tries again.
  } finally {
    awaiting = false
  }
}

/** Suggested first sentences for the chat. */
export const openers = ["opener-day", "opener-travel"].map(saying)
function exchange(m: Turn, i: number) {
  const translated = s.translations && m.translations?.[s.lang]
  const words = m.complete && s.translations
  const sense = s.translations && m.said?.[s.lang]
  const listen = (part: string, label: string) =>
    ib("listen-" + part + "-" + i, "Volume2", label, s.recording || s.busy ? "disabled" : "")
  const read = m.reply && !m.failed ? listen("reply", t("Read reply aloud")) : ""
  const said = listen("said", t("Read your message aloud"))
  const name = tutorName(m.teacher)
  const note = m.practice ? `<small>${t("Practice phrase")}</small>` : ""
  return `<div class="exchange" key="turn-${i}">
    ${m.complete && !m.user ? "" : `<div class="message" data-align="end">${face(learnerVoice())}<div class="message-content"><div class="message-header"><span class="message-name">${learnerName()}</span></div><div class="bubble" data-align="end" data-variant="tinted"><div class="bubble-content"><p dir="auto" ${m.language ? `lang="${m.language}"` : ""}>${m.user ? (s.translations ? glossed(m.user, { sentence: m.said?.[s.lang] }, "", said) : withButton(m.user, said)) : "…"}</p>${sense ? `<p lang="${s.lang}">${withButton(sense, listen("mine", t("Read translation aloud")))}</p>` : ""}</div></div></div></div>`}
    <div class="message">${face(m.teacher)}<div class="message-content">
    <div class="message-header"><span class="message-name" lang="${taught}">${name}</span>${note}</div>
    <div class="bubble" data-variant="secondary"><div class="bubble-content">
    <p lang="${taught}">${m.reply ? (words ? glossed(m.reply, { sentence: m.translations?.[s.lang] }, "", read) : withButton(m.reply, read)) : m.failed ? t("Reply stopped") : "…"}</p>${translated ? `<p lang="${s.lang}">${withButton(translated, listen("gloss", t("Read translation aloud")))}</p>` : ""}
    </div></div></div></div>
  </div>`
}
/** The teacher did not understand. Then there is nothing to answer. */
const [notUnderstood] = saying(course.chat.again).text.split(",")
/** What the learner could say next in chat. It answers the tutor's last message, not the topic of the scene. */
export function followUps(): Phrase[] {
  const last = s.messages.at(-1)
  if (!last?.complete || last.reply === done.text || last.reply.startsWith(notUnderstood)) return []
  const scripted = s.scenario && nextLine(s.scenario, s.messages)
  if (scripted) return [scripted]
  const known = quickReply(last.reply)
  const lines = known ? [known] : (last.next ?? [])
  return learnerGender() === "f" ? lines.map((line) => ({ ...line, text: target.byWoman(line.text) })) : lines
}
/** The sentences that the chat suggests now. */
export const offers = () => (s.messages.length ? followUps() : openers)
function log() {
  if (s.model !== "ready") return modelSetup()
  // The teacher speaks first, as in a dialogue.
  const next = s.replying ? [] : followUps()
  const first = quicksAfter(undefined).join("")
  const html =
    first +
    s.messages.map((m, i) => exchange(m, i) + quicksAfter(m).join("")).join("") +
    (next.length
      ? `<div key="cue">${chatSuggestion(next.map((line, i) => [line, "cue-" + i]))}</div>`
      : "")
  if (s.messages.length) return html
  return `<div id="intro"><h3>${t("Talk to ") + tutorName(s.teacher)}</h3>
 <p>${t("Type in any language or speak {language}. I’ll reply in simple sentences.")}</p>
 ${btn("mic", icon(s.starting ? "LoaderCircle" : "Mic") + voiceChatLabel(), s.mic ? "secondary" : "default", `aria-pressed="${s.mic}"`) + btn("roleplay", icon("MessagesSquare") + t("Practice") + " · " + lessonTitle(lesson()), "secondary") + chatSuggestion(openers.map((x, i) => [x, "topic-" + i]))}</div>${first}`
}
/** Draw the conversation again. */
export function transcript() {
  if (document.getElementById("log")) following(() => set("#log", log()))
}
let shownTurns = 0
const turnsNow = () => s.messages.length + s.quicks.chat.length
/** The newest message stays in view while `run` draws the chat, unless the learner has scrolled up to read. */
function following(run: () => void) {
  const before = document.getElementById("log")
  const reading = !!before && before.scrollHeight - before.scrollTop - before.clientHeight > 80 && shownTurns === turnsNow()
  run()
  shownTurns = turnsNow()
  const after = document.getElementById("log")
  if (after && !reading && shownTurns) after.scrollTop = after.scrollHeight
}
/** Where speech is written: the message in chat or the reply in a lesson. */
export const messageField = () => document.querySelector<HTMLInputElement>("#message, #lesson-text")
const messageText = () => messageField()?.value.trim() ?? ""
/** Whether the cursor stands in the message field. */
export const inField = () => !!messageField() && document.activeElement === messageField()
/** Text that the learner typed or corrected. Speech must not overwrite it. */
export const ownDraft = () => !s.dictated && !!messageText()
/** Below the message field: what happens to its text next. */
function hintText() {
  const translates = s.quick && t("Enter translates it. Nothing is sent.")
  // An empty field says so itself.
  if (!messageText()) return translates ?? ""
  if (engaged()) return interpreting()
  if (translates) return translates
  const offered = s.page === "lessons" ? [s.dialogue.expected] : offers()
  if (s.dictated && offered.some((line) => line?.text === messageText()))
    return s.live
      ? t("Send it, or speak to replace it.")
      : t("Enter sends it.")
  if (s.dictated)
    return !s.live
      ? t("Is that right? Enter sends it.")
      : inField()
        ? t("Is that right? Enter sends it. Speak on to add words at the cursor.")
        : t("Is that right? Enter sends it. Speak again to replace it.")
  if (!s.live) return ""
  return inField()
    ? t("Enter sends it. Speak to add words at the cursor.")
    : t("Put the cursor into the field to add spoken words there.")
}
export function draftHint() {
  // Without a loaded model there is no message field.
  if (document.getElementById("draft-hint")) set("#draft-hint", hintText())
}
function chat() {
  const ready = s.model === "ready"
  const learn =
    s.messages.length && ready
      ? btn(
          "collect",
          icon("Layers") + `<span>${t("Words")}</span>`,
          "outline",
          `aria-label="${t("Words")}" title="${t("Words")}" ${trigger("collect")}`,
        )
      : ""
  const info = ready ? "" : badge("WebGPU")
  const restart = ib("restart-chat", "RotateCcw", t("Restart chat"), s.messages.length ? "" : "disabled")
  const head = `<div class="card-header chat-head"><div class="lesson-label"><h2 class="card-title">${t("Chat")}</h2>${ready ? restart : ""}</div>${pictureRow()}<div class="chat-tools">${ready ? quickButton() + translationSwitch() : ""}${learn}${info}</div></div>
  ${s.scenario ? `<div class="chat-role">${(esc(s.name) || t("Your role")) + " · " + learnerRole(s.scenario.speakers[1])}</div>` : ""}`
  const body = `<div class="card-content" id="log" role="log" aria-live="polite">${log()}</div>${
    !ready
      ? ""
      : `<div class="card-footer">
 ${meter()}
 <form class="flex gap-2 w-full" id="composer" ${s.quick ? "data-quick" : ""}>${micButton(t("Start voice chat"))}${draftField(`<input class="input" type="text" autocomplete="off" maxlength="2000" id="message" aria-label="${s.quick ? t("Text to translate") : t("Message")}" placeholder="${placeholder(t("Type a message…"))}" aria-describedby="draft-hint" ${keyMode()}>`)}${s.dictated ? "" : floatingKeys()}${s.busy ? ib("stop", "Square", t("Stop reply"), "", "default") : `<button class="btn" type="submit" data-size="icon" aria-label="${t("Send")}">${icon("Send")}</button>`}</form><small id="draft-hint" role="status">${hintText()}</small></div>`
  }`
  return { head, body }
}

/** The complete next state of a view. A UI component that already owns the body changes it in parts instead. */
export type View = { head: string; body: string | (() => void) }
let drawn = () => {}
/** `run` follows every change of the page, once the state is settled. */
export function afterChange(run: () => void) {
  drawn = run
}
export function panel() {
  queueMicrotask(drawn)
  veil()
  const views: Record<Page, () => View> = { alphabet, lessons: lines, chat, vocab, exercises, tests }
  // The tabs of the alphabet and the list of all cards have a body of their own below the same head.
  const part = s.page === "alphabet" ? s.tab : s.page === "exercises" ? (s.sheet ? "sheet" : s.part) : s.page === "tests" ? (s.test ? (s.test.result ? "result" : "test") : "") : s.page === "vocab" && s.all ? "list" : ""
  const top = place("panel-head", s.page).view
  const { view, opened } = place("panel-body", s.page + part)
  if (opened) shownTurns = -1
  const { head, body } = views[s.page]()
  draw(top, head)
  following(() => (typeof body === "string" ? draw(view, body) : body()))
  if (s.page === "lessons") {
    if (opened || typeof body === "string") slideLater()
    lookAhead(([-1, 1] as const).flatMap((step) => neighborLesson(step) ?? []).map(scene))
  }
  if (s.page === "vocab") {
    if (!s.all) lookAhead(due().slice(0, 3).map((p) => picture(p).slice(1)))
    df$("#scope").prop("value", s.scope)
    df$("#card-kind").prop("value", s.wordsOnly ? "words" : "all")
    const form = trainer()
    if (s.all) markCard()
    else if (form && typeof body === "string")
      // The controller starts first.
      queueMicrotask(() => {
        if (form.isConnected && s.current) refreshTrainer(form, s.current)
      })
  }
  df$("#translation").prop("checked", translating())
  if (s.page === "chat") draftHint()
  if (s.page === "lessons") {
    const input = document.querySelector<HTMLInputElement>("#lesson-text")
    if (input && input.value !== s.dialogue.draft) input.value = s.dialogue.draft
    draftHint()
  }
}
export function render() {
  document.body.dataset.page = s.page
  document.body.classList.toggle("expanded", s.expanded)
  nav()
  stage()
  panel()
}
