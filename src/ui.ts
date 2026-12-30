import { alphabet, letterWord, wordStep } from "./alphabet-view"
import { letters } from "./learning/alphabet"
import { cheerCard } from "./cheer-view"
import { localDay, readScores, tallyOf } from "./learning/challenge"
import type { Example } from "./learning/rules"
import { germanVoice } from "./local/kartoffel"
import { speechLibrary, voiceKey } from "./local/speech"
import { languages } from "./local/language"
import { packs } from "./local/packs"
import { chatModels, type ChatModel } from "./local/lfm"
import { wordMeanings } from "./local/translate"
import { annotate } from "./learning/glosses"
import { quickReply, undecided } from "./learning/followup"
import { praiseText, type Praise } from "./learning/praise"
import { done, nextLine, rehearsal } from "./learning/rehearsal"
import type { Turn } from "./local/tutor"
import { browser } from "./runtime"
import { loudest, readVolume } from "./voice/loudness"
import { Dialogue, teachers, version, type Teacher } from "./learning/dialogue"
import { dictionaryReady, loadDictionary } from "./learning/dictionary"
import type { Role } from "./learning/scene"
import { feminine1st, genderOf, personalize, readerOf, roleName, type Gender } from "./learning/gender"
import { licenses, sources } from "./licenses"
import { alternatives, exercise, initialMode, maxTries, modes, rotation, type Mode } from "./learning/practice"
import { df$ } from "defuss-query"
import { morph } from "defuss-morph"
import {
  ALargeSmall,
  Trophy,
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
  Sparkles,
} from "lucide"
import {
  lessons,
  topics,
  topicOf,
  cardsFor,
  exampleFor,
  withGap,
  picture,
  spokenWords,
  phrases,
  words,
  matchesCard,
  matchingLessons,
  type Native,
  type Phrase,
} from "./learning/content"
import { review, type Rating, type Review } from "../vendor/defuss-backplane/src/russian/schedule"
import type { Providers } from "../vendor/defuss-backplane/src/russian/providers"
import { Playback } from "./voice/playback"
import { detectorOptions, pauses } from "./voice/mic-gate"
import { clock, seconds, waveform } from "./voice/note"
const icons = {
  ALargeSmall,
  Trophy,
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
  Sparkles,
}
type Icon = keyof typeof icons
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
 * VERIFIED: Templates are plain strings. Every text from the learner, a model, a provider or storage needs this before it goes in.
 * Card ids and texts of the app itself go in as they are.
 */
export const esc = (v: string) =>
  v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;")
export const btn = (a: string, html: string, variant = "ghost", attrs = "") =>
  `<button type="button" key="action-${a}" class="btn" data-action="${a}" data-variant="${variant}" ${attrs}>${html}</button>`
export const ib = (a: string, i: Icon, label: string, attrs = "", variant = "ghost") =>
  btn(a, icon(i), variant, `data-size="icon" aria-label="${label}" title="${label}" ${attrs}`)
const badge = (label: string) => `<span class="badge" data-variant="secondary">${label}</span>`
const trigger = (id: string) => `aria-controls="${id}" aria-haspopup="dialog"`
const two = (n: number) => String(n).padStart(2, "0")
const set = (target: string, html: string) => {
  morph(df$<HTMLElement>(target)[0], html)
}
export const player = new Playback()
player.volume = readVolume(localStorage.getItem("volna:volume"))
export type Page = "alphabet" | "lessons" | "chat" | "vocab"
export const pages: Page[] = ["alphabet", "lessons", "chat", "vocab"]
/** The text fields that the Russian keyboard writes into. */
export const messageFields = "#lesson-text, #message, #abc-text"
const selected = Math.max(
  0,
  lessons.findIndex((l) => l.id === localStorage.getItem("lesson")),
)
const storedGender = localStorage.getItem("volna:gender")
export const s = {
  /** The learner's own gender in dialogues. Unset until chosen: the lesson's original role applies. */
  gender: (storedGender === "f" || storedGender === "m" ? storedGender : undefined) as Gender | undefined,
  /** The learner's own name, if they entered one. It stays in this browser. */
  name: localStorage.getItem("volna:name") ?? "",
  page: "lessons" as Page,
  lang: (localStorage.getItem("native") === "de" ? "de" : "en") as Native,
  lesson: selected,
  dialogue: new Dialogue(lessons[selected]),
  teacher: (localStorage.getItem("teacher") === "maxim" ? "maxim" : "anya") as Teacher,
  /** Object URLs of the still portraits, once unpacked. */
  portraits: {} as Partial<Record<Teacher, string>>,
  /** Show the Russian next to the prompt while the learner answers. */
  showRussian: localStorage.getItem("choiceHint") !== "hide",
  line: 0,
  translations: localStorage.getItem("translations") !== "false",
  audio: localStorage.getItem("volna:audio") === "auto" ? "auto" : "device",
  // "ru" was a separate choice before recognition became Russian only.
  input: (localStorage.getItem("volna:input") ?? "device").replace(/^ru$/, "device"),
  speechStatus: "",
  autoSpeak: localStorage.getItem("volna:autoSpeak") !== "no",
  /** Send a spoken message as soon as its text is there. */
  autoSend: localStorage.getItem("volna:autoSend") === "yes",
  silence: pauses.find((n) => String(n) === localStorage.getItem("silenceFrames")) ?? detectorOptions.debounceOff,
  providers: undefined as Providers["status"] | undefined,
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
  local: localStorage.getItem("volna:chat") !== "api",
  model: "idle" as "idle" | "loading" | "ready",
  modelCached: false,
  modelError: "",
  packs: {} as Record<string, { ready: boolean; bytes: number }>,
  /** Chat models stored in this browser. */
  llms: [] as ChatModel[],
  packLoading: undefined as { id: string; fraction: number } | undefined,
  packError: false,
  custom: [] as Phrase[],
  chatDeck: [] as Phrase[],
  /** Words of the chat without a card, for the list before they are saved. */
  newWords: [] as Phrase[],
  previousForms: new Set<string>(),
  collecting: false,
  scenario: undefined as (typeof lessons)[number] | undefined,
  take: false,
  /** Speech filled the message field, and the learner has not touched the text yet. */
  dictated: false,
  /** Words of a sentence that is still being spoken or recognized stand in the message field. */
  hearing: false,
  /** The teacher waits while a tapped reply is read aloud. */
  sending: false,
  /** The sent reply whose recording plays. */
  replaying: undefined as number | undefined,
  tab: "letters" as "letters" | "rules",
  /** Row of the alphabet table that the avatar shows. */
  letter: 0,
  /** The word that each letter shows, 0 to 2. */
  picks: letters.map(() => 0),
  scores: readScores(localStorage.getItem("volna:alphabet")),
  /** Words that were just said right. `serial` restarts the animation. */
  hit: undefined as { words: Phrase[]; counted: number; serial: number; praise: Praise } | undefined,
  /** Last example that was played from the special rules. */
  example: undefined as Example | undefined,
}
/** The icon of a button that shows the state of the microphone, as in a video call. */
const micIcon = () => (s.starting ? "LoaderCircle" : s.mic ? "Mic" : "MicOff")
const micLabel = (start: string) =>
  s.starting ? t("Starting mic…", "Mikro startet…") : s.mic ? t("Turn microphone off", "Mikrofon ausschalten") : start
const voiceChatLabel = () => micLabel(t("Start voice chat", "Sprachchat starten"))
/** Beside the text fields and in the header. All of them switch the same microphone. */
export const micButton = (start: string, attrs = "", variant: "secondary" | "ghost" = "secondary") =>
  ib("mic", micIcon(), micLabel(start) + " (M)", `aria-pressed="${s.mic}" aria-keyshortcuts="m" ${attrs}`, s.mic ? "default" : variant)
const meter = () =>
  s.live ? `<progress class="progress" id="level" max="1" value="0" aria-label="${t("Microphone", "Mikrofon")}"></progress>` : ""
/** A running sentence blocks the rest. On a card a tap counts more than what the microphone hears. */
export const engaged = () => (s.page !== "vocab" && s.recording) || s.checking
/** The teacher must not answer for the learner. In chat the learner can interrupt, unless messages send themselves. */
export const teacherSpeaks = () => (s.page !== "chat" || s.autoSend) && (s.playing || s.busy) && !s.paused
const speaking = () => t(`${teachers[s.teacher].en} is speaking…`, `${teachers[s.teacher].de} spricht…`)
/** Tells the learner in the empty message field when to speak. */
function placeholder(idle: string) {
  if (!s.live) return s.checking ? t("Transcribing…", "Transkription…") : idle
  if (s.starting) return esc(s.live)
  return teacherSpeaks()
    ? speaking()
    : t("Speak. Your words appear here…", "Sprich. Der Text erscheint hier…")
}
export const welcome = "Давай поговорим!"
export const welcomeMeaning = () => t("Let’s talk!", "Lass uns reden!")
export const t = (en: string, de: string) => (s.lang === "en" ? en : de)
export const lesson = () => lessons[s.lesson]
const teacherGender = (): Gender => (s.teacher === "anya" ? "f" : "m")
/** The learner's gender in the chat: the saved choice, else the role in the scene, else a man. */
export const learnerGender = (): Gender => s.gender ?? (s.scenario ? genderOf(s.scenario.speakers[1]) : "m")
/** The voice and the picture of the learner. */
export const learnerVoice = (): Teacher => (learnerGender() === "f" ? "anya" : "maxim")
const learnerName = () => esc(s.name) || t("You", "Du")
const learnerRole = (role: Role) => roleName(role, s.gender ?? genderOf(role))[s.lang === "en" ? 0 : 1]
/** Recast the open dialogue for this teacher and learner. Progress and earlier replies stay. */
export function recast(source = lesson()) {
  const next = personalize(source, teacherGender(), s.gender)
  if (s.dialogue.lesson.id === source.id) s.dialogue.lesson = next
  else s.dialogue = new Dialogue(next)
  if (s.scenario) s.scenario = personalize(rehearsal(lessons.find((l) => l.id === s.scenario!.id)!), teacherGender(), s.gender)
}
recast()
export const current = () => version(s.dialogue.lesson.lines[s.line], s.teacher)
const all = () => {
  if (s.scope === "chat") return s.chatDeck
  if (s.scope === "custom") return s.custom
  const list = cardsFor(s.scope, lesson(), s.reviews, s.wordsOnly)
  return s.scope ? list : [...list, ...s.custom]
}
export const due = () =>
  all()
    .filter((p) => (s.reviews.get(p.id)?.due ?? 0) <= Date.now())
    .sort((a, b) => (s.reviews.get(a.id)?.due ?? Infinity) - (s.reviews.get(b.id)?.due ?? Infinity))
/** The card before or after the current one in review order, without wrapping around. */
export function neighbor(step: -1 | 1) {
  const list = due()
  const index = list.findIndex((p) => p.id === s.current?.id)
  return index < 0 ? undefined : list[index + step]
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
    ["alphabet", "ALargeSmall", t("Alphabet", "Alphabet")],
    ["lessons", "BookOpen", t("Lessons", "Lektionen")],
    ["chat", "MessagesSquare", "Chat"],
    ["vocab", "Layers", t("Vocabulary", "Vokabeln")],
  ]
  set(
    "#top",
    `<div id="brand"><img src="logo.svg" alt="SlovaLibre"></div>
  <nav class="flex items-center gap-1" aria-label="${t("Main menu", "Hauptmenü")}">${entries.map(([key, i, title]) => btn(key, icon(i) + title, s.page === key ? "secondary" : "ghost", s.page === key ? 'aria-current="page"' : "")).join("")}</nav>
  <div id="tools" class="flex items-center gap-2">${micButton(t("Turn microphone on", "Mikrofon einschalten"), "", "ghost")}${btn("language", icon("Globe") + s.lang.toUpperCase() + icon("ChevronDown"), "ghost", trigger("language") + ` aria-label="${t("Translation language", "Übersetzungssprache")} · ${s.lang.toUpperCase()}"`)}<span></span>${ib("settings", "Settings2", t("Settings", "Einstellungen"), trigger("settings"))}</div>`,
  )
  let eyebrow = t("SPEAKING PRACTICE", "SPRECHTRAINING"),
    title = "Chat",
    note = t("Learn to speak and write freely", "Frei sprechen und schreiben lernen"),
    controls = ""
  if (s.page === "chat" && s.local) eyebrow = t("LOCAL CHAT · A1–A2", "LOKALER CHAT · A1–A2")
  if (s.page === "alphabet") {
    eyebrow = t("33 LETTERS · 99 WORDS", "33 BUCHSTABEN · 99 WÖRTER")
    title = t("Alphabet", "Alphabet")
    note = t("Practice pronunciation and spelling", "Aussprache und Schreibweise üben")
  } else if (s.page === "lessons") {
    eyebrow =
      t("LESSON ", "LEKTION ") +
      two(s.lesson + 1) +
      ` <span>/ ${two(lessons.length)} · ${topicOf(lesson())[s.lang]}</span>`
    // Speaking a title would end a recording.
    const wait = engaged() ? "disabled" : ""
    title =
      `<span style="--chars:${lesson()[s.lang].length}">${lesson()[s.lang]}</span>` +
      ib("title-native", "Volume2", t("Read the title aloud", "Titel vorlesen"), wait) +
      badge("A1")
    note =
      `<span style="--chars:${lesson().ru.length}">${esc(lesson().ru)}</span>` +
      ib("title-ru", "Volume2", t("Read the Russian title aloud", "Russischen Titel vorlesen"), wait)
    controls =
      btn("choose", icon("LayoutGrid") + t("All lessons", "Alle Lektionen"), "outline", trigger("choose")) +
      ib(
        "prevLesson",
        "ChevronLeft",
        t("Previous lesson", "Vorige Lektion"),
        s.lesson === 0 ? "disabled" : "",
        "outline",
      ) +
      ib(
        "nextLesson",
        "ChevronRight",
        t("Next lesson", "Nächste Lektion"),
        s.lesson === lessons.length - 1 ? "disabled" : "",
        "outline",
      )
  } else if (s.page === "vocab") {
    eyebrow = t("SPACED REPETITION", "VERTEILTES LERNEN")
    title = t("Vocabulary", "Vokabeln")
    note = s.all
      ? t("Look up every card", "Alle Karten nachschlagen")
      : t("Remember words for good", "Wörter dauerhaft merken")
    controls = btn(
      "browse",
      icon(s.all ? "ArrowLeft" : "Layers") + (s.all ? t("Review", "Lernen") : t("All cards", "Alle Karten")),
      "outline",
    )
  }
  set(
    "#heading",
    `<div id="heading-title">${s.page === "lessons" ? btn("scene", `<img src="scenes/${lesson().id}.svg" alt="" key="scene-${lesson().id}">`, "ghost", trigger("scene") + ` aria-label="${t("View scene", "Szene ansehen")}"`) : `<span key="view-${s.page}"><img src="scenes/view-${s.page}.svg" alt=""></span>`}<div><div class="overline">${eyebrow}</div><h1>${title}</h1><small id="heading-note" ${s.page === "lessons" ? 'lang="ru"' : ""}>${note}</small></div></div><div class="flex gap-2 items-center">${controls}</div>`,
  )
}
/** The phrase that the avatar shows and reads. Chat has its own. */
export function shown() {
  if (s.page === "lessons") return current()
  if (s.page === "vocab") return s.current
  if (s.page === "alphabet") return s.tab === "letters" ? letterWord() : s.example
}
/** The speaker button and, above it, a slider from silent to 150 percent. */
function volumeControl() {
  const percent = Math.round(player.volume * 100)
  const label = t("Volume", "Lautstärke")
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
  const name = teachers[s.teacher][s.lang]
  document
    .getElementById("stage")!
    .setAttribute("aria-label", name + t(", Russian teacher", ", Russischunterricht"))
  const tutor = (key: Teacher) =>
    btn("teacher-" + key, icon(key === "anya" ? "Venus" : "Mars") + `<span>${teachers[key][s.lang]}</span>`, "ghost", `role="tab" aria-selected="${s.teacher === key}"`)
  const pick = `<div id="teacher" class="tabs" role="tablist" aria-label="${t("Teacher", "Lehrkraft")}">${tutor("anya")}${tutor("maxim")}</div>`
  set(
    "#stageTop",
    `${pick}${ib("expand", s.expanded ? "Minimize2" : "Maximize2", s.expanded ? t("Minimize", "Verkleinern") : t("Expand", "Vergrößern"))}`,
  )
  const p = shown()
  const isLesson = s.page === "lessons",
    isAlphabet = s.page === "alphabet",
    isChat = s.page === "chat"
  const hide = recallHidden() && p
  const ru = hide
    ? hide[s.lang]
    : (p?.ru ?? (isChat ? s.messages.at(-1)?.reply || (!s.messages.length ? welcome : "") : ""))
  const reference = hide && s.showRussian
  const sub = reference
    ? hide.ru
    : p
      ? isAlphabet || (translating() && (isLesson || s.revealed))
        ? p[s.lang]
        : ""
      : isChat && !s.messages.length && s.translations
        ? welcomeMeaning()
        : ""
  const gloss = isChat ? s.messages.at(-1) : undefined
  const subtitle = gloss ? s.translations && gloss.translations?.[s.lang] : sub
  const readMeaning = isChat ? (gloss ? "listen-gloss-" + (s.messages.length - 1) : "listen-hello") : reference ? "hear-reference" : "translate"
  const setup = isChat && s.local && s.model !== "ready"
  const blocked = engaged() || s.grading
  const prev = ib(
    "prev",
    "SkipBack",
    isLesson
      ? t("Previous line", "Voriger Satz")
      : isAlphabet
        ? t("Previous word", "Voriges Wort")
        : t("Previous card", "Vorige Karte"),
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
      ? t("Next line", "Nächster Satz")
      : isAlphabet
        ? t("Next word", "Nächstes Wort")
        : t("Next card", "Nächste Karte"),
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
    s.playing && !s.paused ? t("Pause", "Pause") : t("Play", "Abspielen"),
    (isLesson || s.page === "vocab") && engaged() ? "disabled" : "",
  )
  const mic = btn(
    "mic",
    icon(s.starting ? "LoaderCircle" : "Mic") + voiceChatLabel(),
    s.mic ? "secondary" : "default",
    `aria-pressed="${s.mic}" aria-keyshortcuts="m"`,
  )
  const speed = btn("speed", player.rate + "×", "ghost", `aria-label="${t("Playback speed", "Tempo")} · ${player.rate}×"`)
  const volume = volumeControl()
  // Every view has this button right behind the large text.
  const target = !isChat ? "hear" : s.messages.length ? "listen-reply-" + (s.messages.length - 1) : "listen-welcome"
  const wait = isChat ? s.recording || (s.messages.length ? s.busy : s.playing) : !isAlphabet && blocked
  const hear = ru ? ib(target, "Volume2", t("Read aloud", "Vorlesen"), wait ? "disabled" : "") : ""
  set(
    "#overlay",
    `<div id="speech-status" role="status">${esc(s.speechStatus)}</div><div id="subtitles"><div lang="${hide ? s.lang : "ru"}" id="russian">${esc(ru)}${hear}</div>${subtitle ? btn(readMeaning, `<span lang="${reference ? "ru" : s.lang}">${esc(subtitle)}</span>` + icon("Volume2"), "ghost", isChat && (s.recording || s.busy) ? "disabled" : "") : ""}</div>
 ${isLesson ? `<div id="track"><progress class="progress" max="${lesson().lines.length}" value="${s.line + 1}" data-size="xs" aria-label="${t("Line", "Zeile")}"></progress><span>${s.line + 1} / ${lesson().lines.length}</span></div>` : ""}
 <div id="transport" class="flex items-center justify-between">${speed}<div class="flex items-center gap-3">${isLesson ? prev + play + next : isChat ? (setup ? badge("LFM2.5 · 350M") : mic + (!s.recording && (s.busy || s.playing) ? ib("stop", "Square", t("Stop reply", "Antwort stoppen")) : "")) : p ? ((isAlphabet ? s.tab === "rules" : s.all) ? play : prev + play + next) : ""}</div>${volume}</div>`,
  )
}
function options(includeLesson = false) {
  const collections = includeLesson
    ? (s.chatDeck.length ? `<option value="chat">${t("This chat", "Dieser Chat")}</option>` : "") +
      (s.custom.length ? `<option value="custom">${t("New chat words", "Neue Chatwörter")}</option>` : "")
    : ""
  return `<option value="">${t("All topics", "Alle Themen")}</option>${collections}${includeLesson ? `<option value="lesson">${t("Current lesson", "Aktuelle Lektion")} · ${lesson()[s.lang]}</option>` : ""}${topics.map((topic) => `<option value="${topic.id}">${topic[s.lang]}</option>`).join("")}`
}
const search = (id: string, label: string, query = "") =>
  `<input class="input" type="search" id="${id}" aria-label="${label}" placeholder="${label}" value="${esc(query)}" autocomplete="off">`
const noHits = () =>
  `<p role="status">${t("No matches. Try a different word or topic.", "Keine Treffer. Versuche ein anderes Wort oder Thema.")}</p>`
function lessonOptions() {
  return `<select id="topic" class="select" aria-label="${t("Lesson topic", "Thema der Lektion")}">${options()}</select>
 ${search("lesson-search", t("Search in Russian, English or German", "Auf Russisch, Englisch oder Deutsch suchen"))}
 <div id="choices">${lessons
   .map((l, i) =>
     btn(
       "choose-" + i,
       `<img class="scene-thumb" src="scenes/${l.id}.svg" loading="lazy" decoding="async" alt=""><span class="index">${two(i + 1)}</span><span class="choice-text">${l[s.lang]}<small lang="ru">${l.ru}</small></span>` +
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
  document.querySelectorAll<HTMLButtonElement>("#choices button").forEach((el, i) => {
    el.hidden = !matches.has(i)
  })
  df$("#no-lessons").prop("hidden", matches.size !== 0)
  document.getElementById("choices")!.scrollTop = 0
}
const settingsTabs = ["preferences", "models", "licenses"] as const
export type SettingsTab = (typeof settingsTabs)[number]
export function settingsTab(tab: SettingsTab) {
  for (const name of settingsTabs) {
    document.getElementById("settings-" + name)!.hidden = name !== tab
    document.getElementById("settings-tab-" + name)!.setAttribute("aria-selected", String(name === tab))
  }
}
export function dialog(id: string, tab: SettingsTab = "preferences") {
  const el = document.getElementById(id) as HTMLDialogElement & { api: { setState(s: string): void } }
  if (id === "choose") {
    df$("#topic").prop("value", "")
    df$("#lesson-search").prop("value", "")
    filterLessons()
  }
  if (id === "settings") settingsTab(tab)
  el.api.setState("open")
  if (id === "choose")
    document.querySelector(`[data-action="choose-${s.lesson}"]`)?.scrollIntoView({ block: "nearest" })
}
export function previewChat(forms: string[]) {
  const known = new Map([...words, ...s.custom].map((p) => [p.ru.toLowerCase(), p]))
  s.newWords = forms.filter((form) => !known.has(form)).map((ru) => ({ id: "form-" + ru, ru, en: "", de: "", mood: "neutral" }))
  const count = s.newWords.length
  // New words come last. They have no card yet, so nobody has checked a translation.
  const rows = [...forms.flatMap((form) => known.get(form) ?? []), ...s.newWords].map(cardRow)
  const info = count
    ? `<p>${t(
        `Only the ${count} new words without a translation go to your chat model. This can incur fees. Cards are saved locally.`,
        `Nur die ${count} neuen Wörter ohne Übersetzung gehen an dein Chatmodell. Dabei können Kosten entstehen. Die Karten werden lokal gespeichert.`,
      )}</p>`
    : ""
  set("#collect .dialog-body", wordList(rows, "collect-now", count ? t("Save and practice", "Speichern und üben") : t("Practice", "Üben"), info))
  dialog("collect")
}
const megabytes = (bytes: number) => Math.max(1, Math.round(bytes / 1e6)) + " MB"
const missingPacks = () => packs.filter((p) => s.packs[p.id] && !s.packs[p.id].ready)
const packSize = () => megabytes(missingPacks().reduce((sum, p) => sum + s.packs[p.id].bytes, 0))
/** Offered on the page until every speech model is stored in this browser. */
export const packButton = () =>
  btn(
    "models",
    icon("Download") + `<span>${t("Download speech models", "Sprachmodelle laden")}</span>`,
    "outline",
    trigger("settings") + (missingPacks().length ? "" : " hidden"),
  )
function packList() {
  const purpose = {
    VAD: t("Detects when you speak", "Erkennt, wann du sprichst"),
    ASR: t("Understands your voice", "Versteht deine Stimme"),
    TTS: t("Reads aloud", "Liest vor") + " · " + teachers[s.teacher][s.lang],
  }
  const names = { ru: t("Russian", "Russisch"), en: t("English", "Englisch"), de: t("German", "Deutsch") }
  const loading = s.packLoading
  const stored = (id: string, name: string) =>
    `<span class="pack-ready">${icon("CheckCircle2")}${t("Ready", "Bereit")}${ib("unpack-" + id, "Trash2", t("Remove", "Entfernen") + " " + name.trim(), loading ? "disabled" : "")}</span>`
  const rows = packs.map((p) => {
    const status = s.packs[p.id]
    const active = loading?.id === p.id
    const percent = Math.round((loading?.fraction ?? 0) * 100)
    const state = active
      ? `<span role="status">${percent}%</span>`
      : status?.ready
        ? stored(p.id, p.kind + " " + p.name + " " + p.languages.map((l) => names[l]).join(", "))
        : status
          ? btn("pack-" + p.id, icon("Download") + megabytes(status.bytes), "outline", `data-size="sm" aria-label="${t("Download", "Laden")} ${p.kind} ${p.name} ${p.languages.map((l) => names[l]).join(", ")}" ${loading ? "disabled" : ""}`)
          : badge(t("Unavailable", "Nicht verfügbar"))
    return `<li data-pack="${p.id}" data-ready="${!!status?.ready}"><div><strong>${p.kind} · ${p.name}</strong><small>${[p.languages.map((l) => names[l]).join(", "), purpose[p.kind]].filter(Boolean).join(" · ")}</small></div>${state}${active ? `<progress class="progress" max="1" value="${loading.fraction}" aria-label="${p.kind} ${p.name}"></progress>` : ""}</li>`
  })
  for (const { id, name, bytes } of s.llms)
    rows.push(
      `<li data-pack="${id}" data-ready="true"><div><strong>LLM · ${name}</strong><small>${id === chatModels[0].id ? t("Answers in chat", "Antwortet im Chat") : t("No longer used", "Nicht mehr genutzt")} · ${megabytes(bytes)}</small></div>${stored(id, "LLM " + name)}</li>`,
    )
  const action = loading
    ? btn("cancel-packs", t("Cancel", "Abbrechen"), "outline")
    : missingPacks().length
      ? btn("download-packs", icon("Download") + t("Download all", "Alle laden") + " · " + packSize(), "default")
      : ""
  return `<p>${t("Lessons, vocabulary and voice chat run on this device with these models. They come from Hugging Face once and stay in this browser.", "Lektionen, Vokabeln und Sprachchat laufen mit diesen Modellen auf deinem Gerät. Sie kommen einmalig von Hugging Face und bleiben in diesem Browser.")}</p>
  <ul>${rows.join("")}</ul>
  ${s.packError ? `<p role="alert">${t("Download failed. Check your connection and storage, then try again.", "Download fehlgeschlagen. Prüfe Verbindung und Speicher und versuche es erneut.")}</p>` : ""}
  ${action}${!loading && (s.llms.length || packs.some((p) => s.packs[p.id]?.ready)) ? btn("clear-packs", t("Remove all downloads", "Alle Downloads entfernen"), "ghost") : ""}`
}
export function refreshPacks() {
  if (document.getElementById("pack-list")) set("#pack-list", packList())
  const hidden = !missingPacks().length
  for (const el of document.querySelectorAll<HTMLElement>('[data-action="models"][aria-haspopup]')) el.hidden = hidden
}
function licenseList() {
  const link = (url: string, text: string) => `<a href="${url}" target="_blank" rel="noreferrer">${text}</a>`
  const groups = licenses.map(({ title, entries }) => {
    const rows = entries.map(
      ({ name, use, license, source, text }) => {
        const terms = typeof license === "string" ? license : license[s.lang]
        return `<li><div><strong>${link(source, esc(name))}</strong><small>${esc(use[s.lang])}</small></div><span>${text ? link(text, terms) : terms}</span></li>`
      },
    )
    return `<h3>${title[s.lang]}</h3><ul>${rows.join("")}</ul>`
  })
  const code = sources.map(([name, file]) => file.startsWith("https:") ? link(file, name) : `<a href="${file}" download>${name}</a>`).join(" · ")
  const own = t("SlovaLibre is free software under the", "SlovaLibre ist freie Software unter der")
  return `<p>${own} ${link("LICENSE.txt", "GNU General Public License 3.0")}.</p>${groups.join("")}<p>${t("Source code", "Quellcode")}: ${code}</p>`
}
export function dialogs() {
  df$("#dialogs").empty()
  const modal = (id: string, title: string, html: string) =>
    `<dialog class="dialog" id="${id}" role="dialog" aria-modal="true" aria-labelledby="${id}-title"><div class="dialog-content"><div class="dialog-header flex items-center justify-between"><h2 class="dialog-title" id="${id}-title">${title}</h2>${ib("close", "X", t("Close", "Schließen"), "data-dialog-close")}</div><div class="dialog-body">${html}</div></div></dialog>`
  const choice = (a: string, text: string, chosen: boolean) =>
    btn(a, text + (chosen ? icon("Check") : ""), chosen ? "secondary" : "ghost", "data-dialog-close")
  const providers = s.providers
  const lines = [
    [t("Speech recognition", "Spracherkennung"), providers?.asrReady, providers?.asr],
    ["Chat", providers?.chatReady, providers?.chat],
    [t("Speech", "Stimme"), providers?.ttsReady, providers?.tts],
  ]
  const names = { preferences: t("Preferences", "Allgemein"), models: t("AI models", "KI-Modelle"), licenses: t("Licenses", "Lizenzen") }
  const tabs = settingsTabs
    .map((id) => btn("settings-" + id, names[id], "ghost", `id="settings-tab-${id}" role="tab" aria-controls="settings-${id}" aria-selected="${id === "preferences"}"`))
    .join("")
  const tabPanel = (id: SettingsTab, html: string) =>
    `<section id="settings-${id}" role="tabpanel" aria-labelledby="settings-tab-${id}" ${id === "preferences" ? "" : "hidden"}>${html}</section>`
  const preferences = `<h3>${t("About you", "Über dich")}</h3>
 <label class="label" for="learner-name">${t("Your name", "Dein Name")}</label>
 <input id="learner-name" class="input" type="text" maxlength="24" autocomplete="off" placeholder="${t("You", "Du")}" value="${esc(s.name)}">
 <label class="label" for="learner-gender">${t("You are", "Du bist")}</label>
 <select id="learner-gender" class="select">${s.gender ? "" : `<option value="" selected disabled>${t("Please choose", "Bitte wählen")}</option>`}<option value="f" ${s.gender === "f" ? "selected" : ""}>${t("a woman", "eine Frau")}</option><option value="m" ${s.gender === "m" ? "selected" : ""}>${t("a man", "ein Mann")}</option></select>
 <p>${t("This sets your picture, your voice, the Russian word forms and your roles in the lessons. Both stay in this browser.", "Danach richten sich dein Bild, deine Stimme, die russischen Wortformen und deine Rollen in den Lektionen. Beides bleibt in diesem Browser.")}</p>
 <h3>${t("Voice", "Sprache")}</h3>
 <label class="label" for="speech-input">${t("Voice input", "Spracheingabe")}</label>
 <select id="speech-input" class="select"><option value="device" ${s.input === "device" ? "selected" : ""}>TinyASR · ${t("Russian", "Russisch")}</option><option value="api" ${s.input === "api" ? "selected" : ""}>ASR · API</option><option value="record" ${s.input === "record" ? "selected" : ""}>${t("Record only · practice", "Nur aufnehmen · Übungen")}</option></select>
 <label class="label" for="audio">${t("Read aloud", "Vorlesen")}</label>
 <select id="audio" class="select"><option value="device" ${s.audio === "device" ? "selected" : ""}>${t("Vanya / Kitten · On device", "Vanya / Kartoffel · Auf dem Gerät")}</option><option value="auto" ${s.audio === "auto" ? "selected" : ""}>TTS · API</option></select>
 <label class="label"><input class="switch" type="checkbox" id="auto-speak" ${s.autoSpeak ? "checked" : ""}>${t("Read chat replies automatically", "Chatantworten automatisch vorlesen")}</label>
 <label class="label"><input class="switch" type="checkbox" id="russian-keys" ${s.floatingKeys ? "checked" : ""}>${t("Show the Russian keyboard while typing", "Russische Tastatur beim Schreiben zeigen")}</label>
 <details id="voice-picker"><summary>${t("Local voices", "Lokale Stimmen")} · ${teachers[s.teacher][s.lang]}</summary><div id="voice-options"></div></details>
 <p>${t("On-device chat always uses local speech.", "Lokaler Chat nutzt immer lokale Sprache.")}</p>
 <label class="label" for="silence">${t("Pause to end a turn", "Pause bis zum Satzende")}</label>
 <select id="silence" class="select">${pauses.map((n, i) => `<option value="${n}" ${s.silence === n ? "selected" : ""}>${[t("Fast", "Kurz"), t("Balanced", "Mittel"), t("Extra time", "Lang")][i]} · ${((n * 32) / 1000).toLocaleString(s.lang, { maximumFractionDigits: 1 })} s</option>`).join("")}</select>
 <label class="label"><input class="switch" type="checkbox" id="auto-send" ${s.autoSend ? "checked" : ""}>${t("Send spoken messages automatically", "Gesprochene Nachrichten automatisch senden")}</label>
 <p>${t("In chat and lessons. When off, your words wait in the text field until you press Enter.", "In Chat und Lektionen. Ausgeschaltet wartet dein Text im Eingabefeld, bis du Enter drückst.")}</p>
 <h3>${t("Voice services", "Sprachdienste")}</h3>
 ${lines.map(([label, ready, name]) => `<p class="service"><strong>${label}</strong>${badge(ready ? esc(String(name)) : t("Not configured", "Nicht eingerichtet"))}</p>`).join("")}
 ${browser ? browser.providerFields(s.lang) : ` <p>${t("Set OPENAI_API_KEY in .env and restart Bun, or set your own ASR_URL, LLM_URL and TTS_URL. See PROVIDERS.md.", "OPENAI_API_KEY in .env setzen und Bun neu starten. Eigene Endpunkte über ASR_URL, LLM_URL und TTS_URL einrichten. Siehe PROVIDERS.md.")}</p>`}
 <p>${t("Silero detects speech on this device. API chat sends text to the configured model. API speech services receive audio or text when selected. Partial transcripts can trigger billable requests. All tutor voices are AI-generated.", "Silero erkennt Sprache lokal. Im API-Chat erhält das Modell Text. Ausgewählte API-Sprachdienste erhalten Audio oder Text. Zwischenergebnisse können Kosten auslösen. Alle Stimmen sind KI-generiert.")}</p>`
  const settings = `<div class="tabs" role="tablist" aria-label="${t("Settings", "Einstellungen")}">${tabs}</div>
  ${tabPanel("preferences", preferences)}
  ${tabPanel("models", `<div id="pack-list">${packList()}</div>`)}
  ${tabPanel("licenses", licenseList())}`
  set(
    "#dialogs",
    modal("collect", t("Words from this chat", "Wörter aus diesem Chat"), "") +
      modal(
        "scene",
        lesson()[s.lang],
        `<img src="scenes/${lesson().id}.svg" alt=""><h3 lang="ru">${lesson().ru}</h3>${btn("study-words", icon("Layers") + spokenWords(lesson()).length + t(" words", " Wörter"), "default", "data-dialog-close")}`,
      ) +
      modal(
        "words",
        t("Words in this lesson", "Wörter dieser Lektion"),
        wordList(spokenWords(lesson()).map(cardRow), "study-words", t("Practice", "Üben")),
      ) +
      modal("choose", t("All lessons", "Alle Lektionen"), lessonOptions()) +
      modal(
        "language",
        t("Translation language", "Übersetzungssprache"),
        choice("en", '<span><span aria-hidden="true">🇬🇧</span> English</span>', s.lang === "en") + choice("de", '<span><span aria-hidden="true">🇩🇪</span> Deutsch</span>', s.lang === "de"),
      ) +
      modal("settings", t("Settings", "Einstellungen"), settings),
  )
  const picker = document.querySelector<HTMLDetailsElement>("#voice-picker")!
  picker.ontoggle = async () => {
    if (!picker.open) return
    try {
      const { speakers } = await speechLibrary()
      if (!picker.isConnected) return
      const defaults = s.teacher === "anya" ? "F" : "M"
      set(
        "#voice-options",
        languages
          .map((lang) => {
            const key = voiceKey(s.teacher, lang)
            const current = localStorage.getItem(key)
            // German has one voice for each teacher.
            if (lang === "de")
              return `<label class="label" for="voice-de">DE</label><select class="select" id="voice-de" disabled><option>${germanVoice[s.teacher]}</option></select>`
            const names = speakers[lang][defaults]
              .map(
                (name) =>
                  `<option value="${esc(name)}" ${name === current ? "selected" : ""}>${esc(name)}</option>`,
              )
              .join("")
            return `<label class="label" for="voice-${lang}">${lang.toUpperCase()}</label><select class="select" id="voice-${lang}" data-voice="${key}"><option value="">Auto · ${speakers[lang][defaults][0]}</option>${names}</select>`
          })
          .join(""),
      )
    } catch {
      notify(t("Voice list unavailable.", "Stimmen nicht verfügbar."))
    }
  }
  browser?.bindProviders(() => location.reload())
}
const bars = (levels: number[]) =>
  levels.map((level, i) => `<i style="--level:${level};--i:${i}"></i>`).join("")
/** Playback button, waveform and length of a recording. The bars fill while it plays. */
function recordingPlayer(audio: Int16Array[], which: number, action: string, attrs = "") {
  const active = s.replaying === which && s.playing
  const levels = waveform(audio)
  const state = active ? `data-playing="${s.paused ? "paused" : "running"}"` : ""
  return `${ib(action, active && !s.paused ? "Pause" : "Play", active && !s.paused ? t("Pause", "Pause") : t("Listen to my recording", "Aufnahme anhören"), attrs)}
    <span class="note-wave" aria-hidden="true" ${state} style="--step:${(seconds(audio) / levels.length).toFixed(3)}s">${bars(levels)}</span><time>${clock(seconds(audio))}</time>`
}
/** A round portrait beside a message. */
function face(who: Teacher) {
  const portrait = s.portraits[who]
  return `<div class="message-avatar"><span class="avatar" data-face="${who}">${portrait ? `<img class="avatar-image" src="${portrait}" alt="">` : ""}</span></div>`
}
type Sentence = { id?: string; ru: string; en: string; de: string }
/**
 * A sentence to tap, with a meaning under each word and its translation.
 * A button cannot contain another one, so the button of the sentence covers the bubble and the speakers lie on top.
 */
function sentenceBubble(p: Sentence, action: string, sign: Icon, title: string, { look = "", attrs = "", hear = "", native = "" }) {
  const words = s.translations ? glossed(p.ru, p.id ? { line: p.id } : { sentence: p[s.lang] }) : esc(p.ru)
  const off = attrs.includes("disabled") ? "disabled" : ""
  const speaker = (target: string, label: string) => ib(target, "Volume2", label, off)
  return `<div class="bubble offer" ${look}><div class="bubble-content">${icon(sign)}<div class="phrasing">
      <div class="offer-line"><button type="button" class="offer-send" data-action="${action}" title="${title}" ${attrs}><strong lang="ru">${words}</strong></button>${hear ? speaker(hear, t("Read aloud", "Vorlesen")) : ""}</div>
      ${s.translations ? `<span lang="${s.lang}">${withButton(p[s.lang], speaker(native, t("Read translation aloud", "Übersetzung vorlesen")))}</span>` : ""}
    </div></div></div>`
}
/** What the learner could say next, the same in lessons and chat. */
function suggestion(role: Role | undefined, bubbles: string, { before = "", after = "" } = {}) {
  const name = esc(s.name)
  const label = name ? t(`${name} could say`, `${name} könnte sagen`) : t("You could say", "Du könntest sagen")
  return `<div class="message suggestion" data-align="end" data-size="sm">${before}<div class="message-content">
    <div class="message-header"><span class="message-name">${label}</span>${role ? `<span class="speaker">${learnerRole(role)}</span>` : ""}</div>
    ${bubbles}
   </div>${after}</div>`
}
const mineBubble = 'data-align="end" data-variant="tinted"'
/** Tapping a suggestion in chat reads it aloud and sends it. The speaker beside each language only reads that. */
function chatSuggestion(items: [Sentence, string][]) {
  const attrs = s.busy || engaged() ? "disabled" : ""
  const bubbles = items.map(([p, action]) =>
    sentenceBubble(p, action, "Send", t("Read aloud and send", "Vorlesen und senden"), {
      look: mineBubble,
      attrs,
      hear: "hear-" + action,
      native: "listen-" + action,
    }),
  )
  return suggestion(s.scenario?.speakers[1], bubbles.join(""), { before: face(learnerVoice()) })
}
/** Vocabulary remembers its own choice, because there the translation can be the answer. */
const translating = () => (s.page === "vocab" ? s.showRussian : s.translations)
const translationSwitch = () =>
  `<div class="switch-item flex items-center gap-2"><label for="translation">${t("Translation", "Übersetzung")}</label><input id="translation" type="checkbox" class="switch" role="switch" ${translating() ? "checked" : ""}></div>`
function lines() {
  const d = s.dialogue,
    name = teachers[s.teacher][s.lang],
    busy = engaged()
  const people = d.lesson.speakers
  const column = s.lang === "en" ? 0 : 1
  const learner = face(readerOf(d.lesson, d.lesson.lines[1].id, s.teacher, s.gender))
  const teacherRole =
    people[0] === "anya" ? t("Teacher", "Lehrkraft") : roleName(people[0], teacherGender())[column]
  function reference(i: number) {
    const p = version(d.lesson.lines[i], s.teacher),
      own = i % 2 === 1,
      saved = s.reviews.has(p.id)
    const attrs = `${s.line === i ? 'aria-current="true"' : ""} ${busy ? "disabled" : ""}`
    // A tap on the learner's line sends it, as in chat. Its speaker only reads it.
    const bubble = own
      ? sentenceBubble(p, "send-line", "Send", t("Read aloud and send", "Vorlesen und senden"), {
          look: mineBubble,
          attrs,
          hear: "line-" + i,
          native: "meaning-" + i,
        })
      : sentenceBubble(p, "line-" + i, s.line === i && s.playing ? "AudioLines" : "Volume2", t("Listen in Russian", "Auf Russisch anhören"), {
          look: 'data-variant="outline"',
          attrs,
          native: "meaning-" + i,
        })
    const save = ib(
      "save-" + i,
      saved ? "BookmarkCheck" : "Bookmark",
      saved ? t("Saved to vocabulary", "Gespeichert") : t("Save to vocabulary", "Als Vokabel speichern"),
      `aria-pressed="${saved}"`,
    )
    const message = own
      ? suggestion(people[1], bubble, { before: learner, after: save })
      : `<div class="message" data-size="sm">
   ${face(s.teacher)}
   <div class="message-content">
    <div class="message-header"><span class="message-name">${name}</span><span class="speaker">${teacherRole}</span></div>
    ${bubble}
   </div>${save}</div>`
    return `<div class="session-item line" data-current="${s.line === i}" data-message-id="${p.id}" key="${p.id}">${message}</div>`
  }
  const rows: string[] = []
  // The answer follows once the learner's line has been heard.
  const turn = d.turn - (s.sending ? 2 : 0)
  const finished = d.finished && !s.sending
  for (let i = 0; i < lesson().lines.length && i <= turn; i += 2) {
    rows.push(reference(i))
    d.replies.forEach((reply, idx) => {
      if (reply.line !== i + 1) return
      const label = learnerName() + (reply.audio ? t(" · Voice", " · Sprache") : "")
      const replay = reply.audio
        ? `<div class="note-sent">${recordingPlayer(reply.audio, idx, "take-" + idx, busy ? "disabled" : "")}</div>`
        : ""
      const recordedOnly = t("Recorded locally · ASR off", "Lokal aufgenommen · ASR aus")
      rows.push(`<div class="session-item reply" data-message-id="reply-${idx}" key="reply-${idx}" data-match="${reply.matched}"><div class="message" data-align="end">${learner}
    <div class="message-content">
      <div class="message-header"><span class="message-name">${label}</span>${reply.matched ? icon("CheckCircle2") : ""}</div>
      <div class="bubble" data-align="end"><div class="bubble-content">${replay}<span lang="${reply.text ? "ru" : s.lang}">${reply.text ? (s.translations ? glossed(reply.text, { line: d.lesson.lines[reply.line].id }) : esc(reply.text)) : recordedOnly}</span></div></div>
    </div>
    ${reply.accepted ? ib("line-" + reply.line, "Volume2", t("Hear the suggested reply", "Vorschlag anhören"), busy ? "disabled" : "") : ""}
   </div></div>`)
    })
  }
  if (!d.finished && !s.sending) {
    if (d.retry)
      rows.push(
        `<div class="session-item retry" key="retry-${d.turn}">${t("Try again or continue", "Nochmal versuchen oder weiter")} ${btn("accept-reply", t("Continue", "Weiter") + icon("ArrowRight"), "outline", busy ? "disabled" : "")}</div>`,
      )
    rows.push(reference(d.turn + 1))
  }
  const progress = `<span class="badge" data-variant="secondary">${Math.min(d.turn / 2 + 1, lesson().lines.length / 2)} / ${lesson().lines.length / 2}</span>`
  const restart = ib("restart-lesson", "RotateCcw", t("Restart lesson", "Lektion neu starten"))
  const learn = btn("lesson-words", icon("Layers") + `<span>${t("Words", "Wörter")}</span>`, "outline", `aria-label="${t("Words", "Wörter")}" title="${t("Words", "Wörter")}" ${trigger("words")}`)
  const composer = `${meter()}<form id="lesson-composer" aria-label="${t("Your reply", "Deine Antwort")}">
    ${micButton(t("Speak your reply", "Antwort sprechen"))}
    <input id="lesson-text" type="text" name="answer" class="input" lang="ru" aria-label="${t("Your answer in Russian", "Deine Antwort auf Russisch")}" placeholder="${placeholder(t("Type in Russian…", "Auf Russisch schreiben…"))}" aria-describedby="draft-hint" value="${esc(d.draft)}" autocomplete="off" maxlength="320" ${keyMode()}>
    ${s.dictated ? "" : floatingKeys()}
    <button class="btn" type="submit" data-size="icon" aria-label="${t("Send", "Senden")}" ${busy || s.hearing ? "disabled" : ""}>${icon("Send")}</button>
    </form><small id="draft-hint" role="status"></small>`
  const done = `<div class="lesson-done" role="status">${icon("CheckCircle2")}${t("Lesson complete", "Lektion abgeschlossen")}
    ${s.lesson < lessons.length - 1 ? btn("nextLesson", t("Next lesson", "Nächste Lektion") + icon("ArrowRight"), "default") : btn("choose", t("All lessons", "Alle Lektionen"), "default")}</div>`
  return `<div class="card-header"><div class="lesson-label"><h2 class="card-title">${t("Dialogue", "Dialog")}</h2>${progress}${restart}</div><div class="chat-tools">${translationSwitch()}${learn}</div>${packButton()}</div>
    <section class="session" id="lesson-session" key="session-${lesson().id}" aria-label="${name}" data-default-position="end" data-animate="slide">
      <div class="session-viewport" id="rows" aria-label="${t("Messages", "Nachrichten")}">
        <div class="session-content" role="log" aria-relevant="additions">${rows.join("")}</div>
        <button type="button" class="session-scroll-button" data-to="end" aria-label="${t("Latest message", "Letzte Nachricht")}"></button>
      </div>
      <div class="session-footer">
        ${finished ? done : composer}
      </div>
    </section>`
}
const duration = (ms: number) =>
  ms < 86400000
    ? Math.max(1, Math.round(ms / 60000)) + " min"
    : Number((ms / 86400000).toFixed(1)) + t(" d", " T.")
export const exerciseNow = () => exercise(s.mode, s.cursor)
export const recallHidden = () => s.page === "vocab" && !s.all && !s.revealed && exerciseNow() !== "read"

function practiceTabs() {
  const labels: Record<Mode, [Icon, string]> = {
    mixed: ["Shuffle", t("Mixed", "Gemischt")],
    choice: ["ListChecks", t("Choice", "Auswahl")],
    type: ["PenLine", t("Write", "Schreiben")],
    speak: ["Mic", t("Speak", "Sprechen")],
    read: ["BookOpen", t("Read", "Lesen")],
  }
  const tab = (m: Mode) => btn("mode-" + m, icon(labels[m][0]) + `<span>${labels[m][1]}</span>`, "ghost", `role="tab" aria-selected="${s.mode === m}"`)
  return `<div id="practice-mode" class="tabs" role="tablist" aria-label="${t("Practice mode", "Übungsmodus")}">${modes.map(tab).join("")}</div>`
}
function deckHeader() {
  const filter = `<select id="card-kind" class="select" aria-label="${t("Card type", "Kartentyp")}"><option value="all">${t("All cards", "Alle Karten")}</option><option value="words">${t("Words only", "Nur Wörter")}</option></select>`
  return `<div class="card-header">${s.all ? `<h2 class="card-title">${t("All cards", "Alle Karten")}</h2>${badge(String(all().length))}` : practiceTabs()}</div>
 <div id="deck-tools"><div class="scope-row"><select class="select" aria-label="${t("Vocabulary topic", "Thema der Vokabeln")}" id="scope">${options(true)}</select>${filter}${s.all ? "" : translationSwitch()}</div>${s.all ? search("word-search", t("Search cards", "Karten suchen"), s.cardQuery) : ""}${packButton()}</div>`
}
const pic = (p: Phrase, large = false) =>
  `<img key="picture-${p.id}" class="${large ? "flash-art" : "card-thumb"}" src="${picture(p).slice(1)}" alt="" ${large ? "" : 'loading="lazy" decoding="async"'}>`
/** A card in a list. A tap on the row or the first speaker reads the Russian aloud, the second speaker the translation. */
function cardRow(p: Phrase) {
  const meaning = p[s.lang]
  const speaker = (action: string, label: string) => ib(action + p.id, "Volume2", esc(`${label} · ${action === "listen-" ? p.ru : meaning}`))
  return `<div class="word-row" key="row-${esc(p.id)}">${meaning ? pic(p) : `<span class="card-thumb">${icon("Sparkles")}</span>`}<div class="phrasing">
    <strong lang="ru">${withButton(p.ru, speaker("listen-", t("Read aloud", "Vorlesen")))}</strong>
    ${meaning ? `<span lang="${s.lang}">${withButton(meaning, speaker("native-", t("Read translation aloud", "Übersetzung vorlesen")))}</span>` : `<span>${badge(t("new", "neu"))}</span>`}
  </div></div>`
}
/** The words of a lesson or chat, with a button to practice them. */
const wordList = (rows: string[], action: string, label: string, info = "") =>
  `<div class="word-list">${rows.join("")}</div>${info}${btn(action, icon("Layers") + label, "default", "data-dialog-close")}`
export function filterCards() {
  const filtered = all().filter((p) => matchesCard(p, s.cardQuery))
  set(
    "#list",
    filtered
      .map(cardRow)
      .join("") || noHits(),
  )
  df$("#panel .card-header .badge").text(String(filtered.length))
  document.getElementById("list")!.scrollTop = 0
}

function cue(p: Phrase) {
  const hide = recallHidden()
  const hint = exampleFor(p, s.scope, lesson())
  const busy = engaged() || s.grading ? "disabled" : ""
  const audio = (native: boolean) =>
    ib(
      native ? "translate" : "listen-" + p.id,
      "Volume2",
      native
        ? t("Listen to translation", "Übersetzung anhören")
        : t("Listen in Russian", "Auf Russisch anhören"),
      busy,
      "secondary",
    )
  const context =
    hint && s.revealed
      ? `<div class="examples">${btn("context", icon("Volume2") + `<span>${s.showRussian ? glossed(hint.line.ru, { line: hint.line.id }) : esc(hint.line.ru)}</span>`, "ghost", 'lang="ru" ' + busy)}${btn("context-native", icon("Volume2") + esc(hint.line[s.lang]), "ghost", `lang="${s.lang}" ` + busy)}</div>`
      : hide && hint
        ? `<div class="answer-row"><p class="cloze" lang="ru">${s.showRussian ? glossed(hint.line.ru, { line: hint.line.id }, p.ru) : esc(hint.blank)}</p>${ib("context", "Volume2", t("Listen to the whole sentence", "Ganzen Satz anhören"), busy, "secondary")}</div>`
        : ""
  // Listening stays possible while the spelling is hidden. Among the choices the Russian is there anyway.
  const hintRow = hide && exerciseNow() !== "choice"
    ? `<div class="answer-row russian-hint">
    ${s.showRussian ? `<h3 lang="ru">${esc(p.ru)}</h3>` : '<span aria-hidden="true">•••</span>'}${audio(false)}
    </div>`
    : ""
  return `<div class="answer-row"><h2 lang="${hide ? s.lang : "ru"}">${esc(hide ? p[s.lang] : p.ru)}</h2>${audio(hide)}</div>${hintRow}
  ${s.revealed ? `<div class="answer-row"><h3>${esc(p[s.lang])}</h3>${audio(true)}</div>` : ""}${context}`
}

function voiceControls() {
  const busy = s.checking || s.grading ? "disabled" : ""
  const status = s.live && !s.starting && teacherSpeaks() ? speaking() : s.live
  const mic = s.revealed
    ? btn("speak-again", icon("Mic") + t("Try again", "Erneut sprechen"), "outline", busy)
    : btn("mic", icon(s.starting ? "LoaderCircle" : "Mic") + (status || t("Speak", "Sprechen")), s.mic ? "secondary" : "default", `aria-pressed="${s.mic}" aria-keyshortcuts="m" ${busy}`)
  const replay = s.take
    ? btn("take", icon("Headphones") + t("My voice", "Aufnahme"), "outline", s.checking ? "disabled" : "")
    : ""
  return `<div class="speak-actions">${mic}${replay}</div>
  ${s.revealed ? "" : meter()}
  ${s.heard ? `<p id="heard" role="status">${esc(s.heard)}</p>` : s.input === "record" ? `<small>${t("Local recording · compare by ear", "Lokale Aufnahme · selbst vergleichen")}</small>` : ""}`
}

/** The standard Russian layout. The keys show capital letters, as on a real keyboard, and write small ones. */
const keyRows = ["ё1234567890-⌫", "йцукенгшщзхъ", "фывапролджэ", "ячсмитьбю."]
function russianKeys() {
  const key = (sign: string) =>
    sign === "⌫"
      ? btn("key-erase", sign, "outline", `aria-label="${t("Backspace", "Löschen")}"`)
      : btn("key-" + sign, sign.toUpperCase(), "outline")
  const rows = keyRows.map((row) => Array.from(row, key).join(""))
  return [...rows, key(",") + btn("key-space", t("Space", "Leertaste"), "outline") + key("?")].map((row) => `<div class="key-row">${row}</div>`).join("")
}
/** Keyboard that sticks to a message field. CSS shows it only while the field or a key has the focus. */
export const floatingKeys = () =>
  s.floatingKeys
    ? `<div class="keys keys-float" id="floating-keys" role="group" aria-label="${t("Russian keyboard", "Russische Tastatur")}">${russianKeys()}</div>`
    : ""
/** The on-screen keys replace a phone's own keyboard. */
export const keyMode = () => `inputmode="${s.floatingKeys ? "none" : "text"}"`

function typingField(prompt: string) {
  return `<div class="questionnaire-field">
 <label class="sr-only" for="typed-answer">${prompt}</label>
 <div class="type-row">
 <input id="typed-answer" type="text" name="answer" class="input" placeholder="По-русски…" lang="ru" required pattern=".*\\S.*" maxlength="160" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${keyMode()}>
 </div>
 <div id="cyrillic" class="keys" role="group" aria-label="${t("Russian keyboard", "Russische Tastatur")}" ${s.floatingKeys ? "" : "hidden"}>
  ${russianKeys()}
 </div></div>`
}

function question(p: Phrase, list: Phrase[]) {
  const method = exerciseNow()
  const prompt = {
    choice: t("Choose the Russian translation", "Wähle die russische Übersetzung"),
    type: t("Type your answer in Russian", "Schreibe die Antwort auf Russisch"),
    speak: exampleFor(p, s.scope, lesson())
      ? t("Say the word or the whole sentence", "Sag das Wort oder den ganzen Satz")
      : t("Say it in Russian", "Sag es auf Russisch"),
    read: t("What does this mean?", "Was bedeutet das?"),
  }[method]
  let controls = ""
  if (method === "choice") {
    const answers = alternatives(p, list, phrases)
    controls = `<div class="questionnaire-choices" data-columns="2" lang="ru">${answers.map((a) => `<div class="choice-audio"><label class="questionnaire-choice"><input type="radio" name="answer" value="${esc(a.ru)}" required ${s.wrong.includes(a.ru) ? "disabled" : ""}><span class="questionnaire-choice-label">${esc(a.ru)}</span></label>${ib("option-" + a.id, "Volume2", esc(t("Listen to ", "Anhören · ") + a.ru))}</div>`).join("")}</div>`
  } else if (method === "type") {
    controls = typingField(prompt)
  } else if (method === "speak") {
    controls = '<input type="hidden" name="answer" data-answer>'
  }
  return `<legend class="questionnaire-title">${prompt}</legend>${controls}`
}

function feedback() {
  if (!s.revealed) return ""
  if (s.checked === undefined)
    return s.skipped ? `<span>${t("Answer revealed", "Lösung angezeigt")}</span>` : ""
  const name = esc(s.name)
  const label = s.checked
    ? t("Correct", "Richtig")
    : name
      ? t(`Answer from ${name}`, `Antwort von ${name}`)
      : t("Your answer", "Deine Antwort")
  const praise = s.praise ? ` · <bdi lang="ru">${praiseText(s.praise)}</bdi> <small>${esc(s.praise[s.lang])}</small>` : ""
  return `<p class="result" data-correct="${s.checked}">${s.checked ? icon("CheckCircle2") : icon("X")}${label}${s.checked ? praise : ` · <bdi lang="ru">${esc(s.answer)}</bdi>`}</p>`
}

/** After a wrong answer: how many tries are left. */
function triesLeft() {
  if (s.revealed || !s.wrong.length) return ""
  const left = maxTries - s.wrong.length
  return `<p class="result">${icon("X")}${t("Not right yet", "Noch nicht richtig")} · ${left === 1 ? t("1 try left", "noch 1 Versuch") : t(`${left} tries left`, `noch ${left} Versuche`)}</p>`
}

function grades(p: Phrase) {
  const ratings: Rating[] = ["again", "hard", "good", "easy"]
  const labels = [t("Again", "Nochmal"), t("Hard", "Schwer"), t("Good", "Gut"), t("Easy", "Leicht")]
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
const formId = () =>
  JSON.stringify([s.current?.id, s.mode, exerciseNow(), s.lang, s.scope, s.wordsOnly, s.lesson, s.attempt])
/** A right answer is celebrated as in the alphabet. Cards come back by schedule, so this counts the day, not the word. */
function cheer() {
  if (!s.hit) return ""
  const { words, counted, serial, praise } = s.hit
  const today = tallyOf(localStorage.getItem("volna:vocab-today"), localDay())
  const note = `<b>+${counted}</b> ${t(`${today} right today`, `Heute ${today} richtig`)}`
  return cheerCard({ serial, word: words[0], praise, note })
}
function questionnaire(p: Phrase, list: Phrase[]) {
  const method = exerciseNow()
  const quiz = method === "choice" || method === "type"
  const reveal = t("Show answer", "Lösung zeigen")
  return `<form id="trainer" class="questionnaire" aria-label="${t("Vocabulary review", "Vokabeltraining")}" data-persist="none" data-method="${method}" data-shortcuts="digits" data-identity="${esc(formId())}">
   <div id="flash" class="card-content" data-answered="${s.revealed}">
    ${pic(p, true)}
    <div id="cue">${cue(p)}</div>
    <div id="tries" role="status">${triesLeft()}</div>
    <fieldset class="questionnaire-step" data-step="recall" ${quiz ? "data-optional" : ""}>${question(p, list)}</fieldset>
    <fieldset class="questionnaire-step" data-step="rating" data-end hidden>
      <legend class="questionnaire-title sr-only">${t("Rate your recall", "Wie gut wusstest du es?")}</legend>
      <div id="feedback" role="status" tabindex="-1">${feedback()}</div>
    </fieldset>
    ${method === "speak" ? `<div id="spoken">${voiceControls()}</div>` : ""}
   </div>
   <div class="card-footer questionnaire-actions">
    <button class="btn" type="submit" data-questionnaire="next" data-action="${quiz ? "check" : "reveal"}" data-variant="${method === "speak" ? "outline" : "default"}">${quiz ? t("Check answer", "Antwort prüfen") : reveal}</button>
    ${quiz ? `<button class="btn" type="submit" data-questionnaire="skip" data-variant="outline" data-action="reveal">${reveal}</button>` : ""}
    <div id="ratings" data-questionnaire="submit" hidden>${grades(p)}</div>
   </div>
   <div class="questionnaire-complete" role="status">${t("Saving review…", "Speichere Bewertung…")}</div>
   <div id="card-cheer">${cheer()}</div>
  </form>`
}
function vocab() {
  const list = all()
  if (s.all)
    return `${deckHeader()}<div class="card-content" id="list"></div>`
  const head = deckHeader()
  if (s.current) return head + questionnaire(s.current, list)
  const next = Math.min(...list.map((p) => s.reviews.get(p.id)?.due ?? Infinity))
  return `${head}<div id="flash" class="card-content">${icon("CheckCircle2")}<h2>${t("All caught up", "Alles geschafft")}</h2>
  ${Number.isFinite(next) ? `<p>${t("Next review", "Nächste Wiederholung")} · ${new Date(next).toLocaleString(s.lang)}</p>` : ""}
  </div><div class="card-footer">${btn("browse", t("Browse cards", "Alle Karten"), "secondary")}</div>`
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
  const title = t("Chat on this device", "Chat auf diesem Gerät")
  const loading = s.model === "loading"
  const label = s.modelError
    ? t("Try again", "Erneut versuchen")
    : s.modelCached
      ? t("Load cached model", "Modell aus dem Cache laden")
      : t("Load model · 219 MB", "Modell laden · 219 MB")
  const titleText = loading ? t("Loading model…", "Modell wird geladen…") : title
  return `<div id="intro" class="model-setup">
    ${icon("Cpu")}<h3>${titleText}</h3>
    <p>${t("LFM2.5-350M runs in your browser with WebGPU. The first download comes from Hugging Face. Your messages stay on this device.", "LFM2.5-350M läuft mit WebGPU in deinem Browser. Das Modell kommt von Hugging Face. Deine Nachrichten bleiben auf diesem Gerät.")}</p>
    ${
      loading
        ? `<div class="progress-field" role="status"><span id="load-status"></span><progress id="load-progress" class="progress" max="1" aria-labelledby="load-status"></progress></div>${btn("cancel-load", t("Cancel", "Abbrechen"), "outline")}`
        : (s.modelError ? `<p role="alert">${esc(s.modelError)}</p>` : "") +
          btn("load-model", icon("Download") + label, "default")
    }
    <small>${t("Voice and text · Russian is experimental. Check translations.", "Sprache und Text · Russisch ist experimentell. Prüfe Übersetzungen.")}</small>
    ${!loading && s.modelCached ? btn("clear-model", t("Remove download", "Download entfernen"), "ghost") : ""}
  </div>`
}

/** Text with a button behind it. The last word and the button never part at the end of a line. */
function withButton(text: string, button: string) {
  const [, head, last] = /^(.*\s)?(.*)$/s.exec(text)!
  return `${esc(head ?? "")}<span class="keep">${esc(last)}${button}</span>`
}
/** Russian text with one meaning under each word. The word `gap` is left out, but its meaning stays. */
function glossed(text: string, hint: { line?: string; sentence?: string } = {}, gap = "", button = "") {
  const parts = annotate(text, s.lang, { ...hint, words: wordMeanings[s.lang] }, s.custom)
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
    if (s.page === "chat") transcript(false)
    else panel()
  } catch {
    // Words with a card keep their translation. The next message tries again.
  } finally {
    awaiting = false
  }
}

/** Suggested first sentences for the chat. */
export const openers = [
  { ru: "Как прошёл твой день?", en: "How was your day?", de: "Wie war dein Tag?" },
  { ru: "Ты любишь путешествовать?", en: "Do you like to travel?", de: "Reist du gern?" },
]
function exchange(m: Turn, i: number) {
  const translated = s.translations && m.translations?.[s.lang]
  const words = m.complete && s.translations
  const meaning = s.translations && m.said?.[s.lang]
  const listen = (target: string, label: string) =>
    ib("listen-" + target + "-" + i, "Volume2", label, s.recording || s.busy ? "disabled" : "")
  const read = m.reply && !m.failed ? listen("reply", t("Read reply aloud", "Antwort vorlesen")) : ""
  const said = listen("said", t("Read your message aloud", "Deine Nachricht vorlesen"))
  const name = teachers[m.teacher][s.lang]
  const note = m.practice ? `<small>${t("Practice phrase", "Übungssatz")}</small>` : ""
  return `<div class="exchange" key="turn-${i}">
    ${m.complete && !m.user ? "" : `<div class="message" data-align="end">${face(learnerVoice())}<div class="message-content"><div class="message-header"><span class="message-name">${learnerName()}</span></div><div class="bubble" data-align="end" data-variant="tinted"><div class="bubble-content"><p dir="auto" ${m.language ? `lang="${m.language}"` : ""}>${m.user ? (s.translations ? glossed(m.user, { sentence: m.said?.[s.lang] }, "", said) : withButton(m.user, said)) : "…"}</p>${meaning ? `<p lang="${s.lang}">${withButton(meaning, listen("mine", t("Read translation aloud", "Übersetzung vorlesen")))}</p>` : ""}</div></div></div></div>`}
    <div class="message">${face(m.teacher)}<div class="message-content">
    <div class="message-header"><span class="message-name">${name}</span>${note}</div>
    <div class="bubble" data-variant="secondary"><div class="bubble-content">
    <p lang="ru">${m.reply ? (words ? glossed(m.reply, { sentence: m.translations?.[s.lang] }, "", read) : withButton(m.reply, read)) : m.failed ? t("Reply stopped", "Antwort gestoppt") : "…"}</p>${translated ? `<p lang="${s.lang}">${withButton(translated, listen("gloss", t("Read translation aloud", "Übersetzung vorlesen")))}</p>` : ""}
    </div></div></div></div>
  </div>`
}
/** What the learner could say next in chat. It answers the tutor's last message, not the topic of the scene. */
export function followUp(): Sentence | undefined {
  const last = s.messages.at(-1)
  if (!last?.complete || last.reply === done.ru || last.reply.startsWith("Скажи ещё раз")) return undefined
  const scripted = s.scenario && nextLine(s.scenario, s.messages)
  if (scripted) return scripted
  const line = quickReply(last.reply, s.messages.length) ?? last.next ?? (s.local ? undefined : undecided)
  return line && learnerGender() === "f" ? { ...line, ru: feminine1st(line.ru) } : line
}
export function transcript(follow = true) {
  const log = document.getElementById("log")
  if (!log) return
  const ready = s.local ? s.model === "ready" : s.providers?.chatReady
  const cue = followUp()
  const html =
    s.messages.map(exchange).join("") +
    (cue
      ? `<div key="cue">${chatSuggestion([[cue, "cue"]])}</div>`
      : "")
  const welcome = `<div id="intro"><h3>${t("Talk to ", "Sprich mit ") + teachers[s.teacher][s.lang]}</h3>
 <p>${s.local ? t("Type in any language or speak Russian. I’ll reply in simple Russian.", "Schreib in deiner Sprache oder sprich Russisch. Ich antworte auf einfachem Russisch.") : ready ? t("Start in Russian, or pick a topic below.", "Beginne auf Russisch oder wähle ein Thema.") : t("Connect a chat provider in Settings or choose on-device chat.", "Wähle den lokalen Chat oder richte einen Anbieter in den Einstellungen ein.")}</p>
 ${ready ? btn("mic", icon(s.starting ? "LoaderCircle" : "Mic") + voiceChatLabel(), s.mic ? "secondary" : "default", `aria-pressed="${s.mic}"`) + btn("roleplay", icon("MessagesSquare") + t("Practice", "Üben") + " · " + lesson()[s.lang], "secondary") + chatSuggestion(openers.map((x, i) => [x, "topic-" + i])) : btn("setup", icon("Settings2") + t("Connection settings", "Verbindungen"), "secondary")}</div>`
  set("#log", s.local && !ready ? modelSetup() : html || welcome)
  if (follow && s.messages.length) log.scrollTop = log.scrollHeight
}
/** Where speech is written: the message in chat or the reply in a lesson. */
export const messageField = () => document.querySelector<HTMLInputElement>("#message, #lesson-text")
const messageText = () => messageField()?.value.trim() ?? ""
/** Text that the learner typed or corrected. Speech must not overwrite it. */
export const ownDraft = () => !s.dictated && !!messageText()
/** Below the message field: what happens to its text next. */
export function draftHint() {
  // Without a loaded model there is no message field.
  if (!document.getElementById("draft-hint")) return
  const waiting = s.page === "lessons" && s.dictated ? s.dialogue.recording : undefined
  const hint =
    s.hearing || (!messageText() && !waiting)
      ? ""
      : !messageText()
        ? t("Recorded. Enter sends it. Speak again to replace it.", "Aufgenommen. Enter sendet die Aufnahme. Sprich noch einmal, um sie zu ersetzen.")
      : s.dictated
        ? s.live
          ? t("Is that right? Enter sends it. Speak again to replace it.", "Stimmt der Text? Enter sendet ihn. Sprich noch einmal, um ihn zu ersetzen.")
          : t("Is that right? Enter sends it.", "Stimmt der Text? Enter sendet ihn.")
        : s.live
          ? t("Enter sends it. Clear the field to speak again.", "Enter sendet. Leere das Feld, um wieder zu sprechen.")
          : ""
  set("#draft-hint", hint)
}
function chat() {
  const ready = s.local ? s.model === "ready" : s.providers?.chatReady
  const learn =
    s.messages.length && ready
      ? btn(
          "collect",
          icon("Layers") + `<span>${s.collecting ? t("Saving…", "Speichere…") : t("Words", "Wörter")}</span>`,
          "outline",
          `aria-label="${t("Words", "Wörter")}" title="${t("Words", "Wörter")}" ${s.collecting ? "disabled" : trigger("collect")}`,
        )
      : ""
  const engine = `<select class="select" id="chat-engine" aria-label="${t("Chat model", "Chatmodell")}" ${s.collecting ? "disabled" : ""}>
    <option value="local" ${s.local ? "selected" : ""}>${t("On device", "Auf dem Gerät")}</option>
    <option value="api" ${!s.local ? "selected" : ""}>${t("API chat", "API-Chat")}</option></select>`
  const info = s.local && !ready ? badge("WebGPU") : ""
  const restart = ib("restart-chat", "RotateCcw", t("Restart chat", "Chat neu starten"), s.messages.length && !s.collecting ? "" : "disabled")
  return `<div class="card-header chat-head"><div class="lesson-label">${engine}${ready ? restart : ""}</div><div class="chat-tools">${ready ? translationSwitch() : ""}${learn}${info}</div></div>
  ${s.scenario ? `<div class="chat-role">${(esc(s.name) || t("Your role", "Deine Rolle")) + " · " + learnerRole(s.scenario.speakers[1])}</div>` : ""}
  <div class="card-content" id="log" role="log" aria-live="polite"></div>${
    s.local && !ready
      ? ""
      : `<div class="card-footer">
 ${meter()}
 <form class="flex gap-2 w-full" id="composer">${micButton(t("Start voice chat", "Sprachchat starten"), ready ? "" : "disabled")}<input class="input" type="text" autocomplete="off" maxlength="2000" id="message" aria-label="${t("Message", "Nachricht")}" placeholder="${placeholder(t("Type a message…", "Nachricht schreiben…"))}" aria-describedby="draft-hint" ${keyMode()} ${ready ? "" : "disabled"}>${s.dictated ? "" : floatingKeys()}${s.local && s.busy ? ib("stop", "Square", t("Stop reply", "Antwort stoppen"), "", "default") : `<button class="btn" type="submit" data-size="icon" aria-label="${t("Send", "Senden")}" ${ready && !s.hearing ? "" : "disabled"}>${icon("Send")}</button>`}</form><small id="draft-hint" role="status"></small></div>`
  }`
}

let drawn = () => {}
/** `run` follows every change of the page, once the state is settled. */
export function afterChange(run: () => void) {
  drawn = run
}
export function panel() {
  queueMicrotask(drawn)
  const prior = trainer()
  if (prior && s.page === "vocab" && !s.all && s.current && prior.dataset.identity === formId()) {
    refreshTrainer(prior, s.current)
    return
  }
  prior?.remove()
  const views = { alphabet, lessons: lines, chat, vocab }
  set("#panel", views[s.page]())
  if (s.page === "vocab") {
    df$("#scope").prop("value", s.scope)
    df$("#card-kind").prop("value", s.wordsOnly ? "words" : "all")
    if (s.all) filterCards()
    else {
      const form = trainer()
      if (form)
        queueMicrotask(() => {
          if (form.isConnected && s.current) refreshTrainer(form, s.current)
        })
    }
  }
  df$("#translation").prop("checked", translating())
  if (s.page === "chat") {
    df$("#chat-engine").prop("value", s.local ? "local" : "api")
    draftHint()
    transcript()
  }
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
