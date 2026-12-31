import { Recognizer, reread, transcriber } from "./local/asr"
import { openSheet, tableWord, wordStep } from "./alphabet-view"
import { blank, onSpeaker, piecesOf, type Piece } from "./exercises/aloud"
import { choosePart, coverWord, keepResult, loadSheets, openSheet as openWorksheet, stepSheet, unsolve } from "./exercises-view"
import { readAnswers, storeAnswers } from "./exercises/answers"
import { answerQuestion, currentAnswer, isTesting, leaveTest, openTest, opening, spokenRight, tapTile, understood, wantsSpeech, winner, writeInstead } from "./tests-view"
import { addTests, isPassed, readTests, testsKey, type LevelId } from "./tests/results"
import { addResults, readResults, resultsKey } from "./exercises/results"
import { listenForWords } from "./drill"
import { letters, nearly, wordsIn, type Word } from "./learning/alphabet"
import { rowsIn } from "./learning/sheets"
import { readLevel, type Level } from "./learning/level"
import { localDay, readPlayed, readScores, repeat, tallyOf } from "./learning/challenge"
import { rules } from "./learning/rules"
import { identify, type Language } from "./local/language"
import { synthesize, Sentences, voiceStored, warmGermanVoice, warmVoice } from "./local/speech"
import type { Teacher } from "./learning/dialogue"
import type { Mood } from "./learning/content"
import {
  answer,
  suggestNext,
  cancelTranslation,
  checkCache,
  loadModel,
  removeModel,
  explainAll,
  explain,
  unloadModel,
} from "./local/chat"
import { intoRussian, fromRussian, prepareTranslator, translateWords } from "./local/translate"
import { annotate } from "./learning/glosses"
import { knownRussian, quickNote, type Quick } from "./learning/quick"
import { rehearsal } from "./learning/rehearsal"
import { cancelPacks, checkPacks, downloadPacks, loadNeeded, removePacks } from "./local/downloads"
import { feminine1st, readerOf } from "./learning/gender"
import { Dialogue, version } from "./learning/dialogue"
import "defuss-shadcn/dist/components/core.js"
import "defuss-shadcn/dist/components/dialog/dialog.js"
import "defuss-shadcn/dist/components/session/session.js"
import "defuss-shadcn/dist/components/questionnaire/questionnaire.js"
import { initialMode, cursorAfterGrade, isRight, maxTries, type Exercise } from "./learning/practice"
import { shine } from "./goal"
import { pickPraise, praiseClip, variety, type Praise, type Skill } from "./learning/praise"
import { withStress } from "./learning/stress"
import { df$ } from "defuss-query"
import {
  s,
  t,
  stage,
  render,
  heading,
  panel,
  transcript,
  dialog,
  dialogs,
  settingsTab,
  type SettingsTab,
  nav,
  afterChange,
  notify,
  previewChat,
  welcome,
  welcomeMeaning,
  neighbor,
  recast,
  player,
  pages,
  filterLessons,
  filterCards,
  lesson,
  current,
  trainer,
  exerciseNow,
  recallHidden,
  due,
  hasScope,
  neighborLesson,
  resume,
  type Page,
  learnerVoice,
  learnerGender,
  here,
  followUp,
  offers,
  openers,
  engaged,
  messageField,
  teacherSpeaks,
  sendsSpeech,
  draftHint,
  inField,
  ownDraft,
  shown,
  messageFields,
} from "./ui"
import { tokens, speechMatches } from "./learning/token"
import { exampleFor, firstWords, lessons, phrases, sentenceOf, words, type Phrase, type Native } from "./learning/content"
import type { Rating } from "./learning/schedule"
import { mergeScores, readBackup, writeBackup } from "./learning/backup"
import { progress } from "./local-data"
import { insert, type Draft } from "./insert"
import { frameSamples, speechOnly, wordFrames } from "./voice/note"
import type { TutorAvatar } from "./avatar"
import { portrait } from "./avatar/files"
import { chime } from "./voice/chime"
import { startBackdrop } from "./backdrop"
import { outputRate } from "./voice/playback"

let avatar: TutorAvatar | undefined
let id = 0,
  job = new AbortController()
/** Closes the microphone. It stays open in every view, until the learner switches it off. */
let power: AbortController | undefined
/** Ends listening in the current view. */
let mic: AbortController | undefined
/** What the current listener was started for, see ear(). */
let tuned: string | undefined
/** The microphone is off, but the text of the last sentence is still on its way. */
let ending = false
/** The learner has sent a sentence whose text is still on its way. */
let sendsHeard = false
let frames: Int16Array[] = [],
  activeCapture = 0,
  target: Phrase | undefined
let spoken: Sentences | undefined
let queued = Promise.resolve()

function speechStatus(status: string) {
  s.speechStatus = status
  const el = document.getElementById("speech-status")
  if (el) el.textContent = status
}

/** The model for the microphone loads. Without a fraction it is ready, and the line belongs to the voices again. */
function loadingRecognizer(fraction = 1) {
  if (fraction < 1) speechStatus("TinyASR · " + Math.round(fraction * 100) + "%")
  else if (s.speechStatus.startsWith("TinyASR")) speechStatus("")
}
async function speakLocal(
  text: string,
  teacher: Teacher,
  mood: Mood,
  signal: AbortSignal,
  language?: Language,
  learner = false,
) {
  signal.throwIfAborted()
  speechStatus(t("Preparing speech…", "Stimme wird vorbereitet…"))
  try {
    const audio = await synthesize(
      text,
      teacher,
      signal,
      (event) => {
        if (signal.aborted) return
        if (event.stage === "loading" && event.total)
          speechStatus(
            t("Loading voice · ", "Stimme laden · ") + Math.round((100 * event.loaded) / event.total) + "%",
          )
        else speechStatus(t("Preparing speech…", "Stimme wird vorbereitet…"))
      },
      language,
      s.page === "alphabet" || s.page === "vocab",
    )
    signal.throwIfAborted()
    if (!learner) player.mood(mood)
    await player.synthesized(audio.samples, audio.sampleRate, signal, learner)
    s.playing = true
    stage()
  } finally {
    if (!signal.aborted) speechStatus("")
  }
}

/** Queue sentences for speech. Lines of the learner's role leave the avatar still. */
function reader(teacher: Teacher, language?: Language, learner = false) {
  const signal = job.signal
  let failed = false
  return new Sentences((text, mood) => {
    if (!signal.aborted && !s.playing) {
      s.playing = true
      stage()
    }
    queued = queued
      .then(async () => {
        if (signal.aborted || failed) return
        await speakLocal(text, teacher, mood, signal, language, learner)
      })
      .catch(() => {
        failed = true
        if (!signal.aborted)
          notify(
            t(
              "Speech unavailable. Check your connection.",
              "Stimme nicht verfügbar. Prüfe deine Verbindung.",
            ),
          )
      })
  })
}
async function drain(text: string) {
  const turn = id
  spoken?.update(text, true)
  spoken = undefined
  await queued
  if (turn === id) finish()
}

function stop() {
  if (s.page === "chat") {
    const turn = s.messages.at(-1)
    if (s.busy && turn && !turn.complete) turn.failed = true
  }
  target = undefined
  sendsHeard = s.checking = false
  job.abort()
  spoken = undefined
  queued = Promise.resolve()
  speechStatus("")
  player.stop()
  id++
  job = new AbortController()
  s.playing = s.paused = s.busy = false
  s.recording = s.replying = false
  activeCapture = 0
  s.replaying = undefined
  if (ending) stopListening()
}
function stopListening() {
  mic?.abort()
  mic = tuned = undefined
  ending = false
  s.live = ""
  loadingRecognizer()
  s.starting = s.recording = false
  activeCapture = 0
}
function switchOff() {
  s.mic = warm = false
  power?.abort()
  stopListening()
}
function clearPractice() {
  stop()
  frames = []
  s.take = false
  s.heard = ""
}
function newAttempt() {
  s.attempt++
  s.hit = undefined
  s.revealed = false
  s.answer = ""
  s.checked = undefined
  s.praise = undefined
  s.skipped = false
  s.wrong = []
}

/** Count, praise and celebrate a right answer. Every try counts, as in the alphabet. */
function celebrateCard(p: Phrase, skill?: Skill) {
  const day = localDay()
  const count = tallyOf(localStorage.getItem("volna:vocab-today"), day) + 1
  localStorage.setItem("volna:vocab-today", JSON.stringify({ day, count }))
  s.praise = praise(skill)
  celebrate([p], 1, s.praise)
}
const speakSlower = () =>
  t("Tip: try speaking a little slower. Then you are often understood better.", "Tipp: Sprich ein wenig langsamer. Dann wirst du oft besser verstanden.")
/** Keep a wrong answer on the card for another try. False if the answer is right or the tries are used up. */
function tryAgain(p: Phrase, answer: string, method: Exclude<Exercise, "read">) {
  if (isRight(method, answer, p.ru, exampleFor(p, s.scope, lesson())?.line.ru)) return false
  s.wrong.push(answer)
  if (s.wrong.length >= maxTries) return false
  if (s.wrong.length === maxTries - 1) {
    const tips = {
      speak: speakSlower(),
      type: t("Tip: listen to the answer with the speaker button and write it sound by sound.", "Tipp: Hör dir die Antwort mit dem Lautsprecher an und schreib sie Laut für Laut."),
      choice: t("Tip: listen to the remaining answers with their speaker buttons and compare.", "Tipp: Hör dir die übrigen Antworten mit dem Lautsprecher an und vergleiche."),
    }
    notify(tips[method], "tip")
  }
  stage()
  panel()
  const form = trainer()
  const field = form?.querySelector<HTMLInputElement>("#typed-answer, input[type=radio]:enabled")
  field?.focus({ preventScroll: true })
  if (method === "type") field?.select()
  return true
}
/** The recognized answer goes through the same validated forward step as typed recall. */
function finishSpeaking(p: Phrase, transcript: string) {
  const form = trainer()
  if (!form || s.page !== "vocab" || s.current !== p || s.all || exerciseNow() !== "speak") return
  s.checking = false
  if (ending) {
    stopListening()
    nav()
  }
  // The microphone is always open, so a noise without words must not cost a try.
  if (!transcript.trim()) {
    s.heard = t("I didn’t catch that. Say it once more.", "Nicht verstanden. Sag es noch einmal.")
    if (++misses === 2) {
      misses = 0
      notify(speakSlower(), "tip")
    }
    stage()
    return panel()
  }
  misses = 0
  if (tryAgain(p, transcript.trim(), "speak")) return
  const field = form.querySelector<HTMLInputElement>("input[data-answer]")!
  field.value = transcript
  const next = form.querySelector<HTMLButtonElement>('[data-questionnaire="next"]')!
  next.disabled = false
  form.requestSubmit(next)
}

document.addEventListener("questionnaire-invalid", (event) => {
  if (event.target !== trainer()) return
  const error = document.querySelector<HTMLElement>("#trainer .questionnaire-error")
  if (error)
    error.textContent =
      exerciseNow() === "choice"
        ? t("Choose an answer first.", "Wähle zuerst eine Antwort.")
        : t("Enter an answer first.", "Gib zuerst eine Antwort ein.")
})

document.addEventListener("questionnaire-step", (event) => {
  const form = trainer(),
    p = s.current
  if (!form || event.target !== form || s.page !== "vocab" || !p || s.all || s.revealed) return
  const detail = (event as CustomEvent<{ step: string; answers: { answer?: string } }>).detail
  if (detail.step !== "rating") return
  const method = exerciseNow()
  const answer = detail.answers.answer?.trim() ?? ""
  s.answer = answer
  s.skipped = !answer && (method === "choice" || method === "type")
  if (answer) s.checked = isRight(method, answer, p.ru, exampleFor(p, s.scope, lesson())?.line.ru)
  if (s.checked) celebrateCard(p, method === "type" ? "write" : method === "speak" ? "say" : undefined)
  s.revealed = true
  panel()
  if (method !== "read") void say(p, "ru", s.praise)
  else stage()
  form.querySelector<HTMLElement>("#feedback")?.focus({ preventScroll: true })
})

// Enter on the page must never assign a grade or close a recording.
document.addEventListener(
  "keydown",
  (event) => {
    if (event.key !== "Enter" || !trainer()) return
    if (
      (event.target === document.body || event.target === document.documentElement) &&
      (s.revealed || s.recording || s.checking || s.grading)
    )
      event.preventDefault()
  },
  true,
)

let selectedRating: Rating | undefined
document.addEventListener(
  "submit",
  (event) => {
    const form = trainer()
    if (!form || form !== event.target) return
    selectedRating = undefined
    if (s.revealed) selectedRating = event.submitter?.dataset.rating as Rating | undefined
    if (s.grading || s.checking || (s.revealed && !selectedRating)) {
      event.preventDefault()
      event.stopImmediatePropagation()
      return
    }
    const method = exerciseNow()
    if (s.revealed || !s.current || (method !== "choice" && method !== "type")) return
    if (event.submitter?.dataset.questionnaire === "skip") return
    const answer = String(new FormData(form).get("answer") ?? "").trim()
    // The questionnaire itself asks for a missing answer.
    if (answer && tryAgain(s.current, answer, method)) {
      event.preventDefault()
      event.stopImmediatePropagation()
    }
  },
  true,
)
document.addEventListener("questionnaire-submit", (event) => {
  const form = trainer()
  if (!form || event.target !== form || !s.current || s.page !== "vocab" || s.all || !s.revealed) return
  const rating = selectedRating
  selectedRating = undefined
  if (!rating || s.grading || s.checking) return form.api?.setState("review")
  void reviewAction("grade", s.current, rating)
})
function finish() {
  const turn = id
  player.finish(() => {
    if (turn !== id) return
    const replied = s.replying
    s.playing = s.busy = s.paused = s.replying = false
    s.replaying = undefined
    turnWord(true)
    if (s.page !== "vocab") panel()
    if (replied) latest()
    stage()
  })
}
/** What the message field held before the current utterance, and where the cursor stood. */
let before: Draft & { dictated: boolean; recording?: Int16Array[] } = { text: "", start: 0, end: 0, dictated: false }
/**
 * Put recognized speech into the message field. The learner sends it, or it goes by itself if they chose that.
 * It appears at the cursor. If the learner is not in the field, a new sentence replaces the one that waits there.
 */
function dictate(text: string) {
  const field = messageField()
  if (!field) return
  text = text.trim()
  // Text that the learner typed stays theirs, also with spoken words in it.
  const typed = !before.dictated && !!before.text.trim()
  const next = insert(before, text, field.maxLength)
  if (text) {
    field.value = next.text
    s.dictated = !typed
    // Whatever was spoken can be heard again, also beside typed words. Text that was replaced takes its recording with it.
    const earlier = before.start || before.end < before.text.length ? (before.recording ?? []) : []
    // Two sentences need a breath between them.
    const pause = earlier.length ? Array.from({ length: 8 }, () => new Int16Array(frameSamples)) : []
    if (s.page === "lessons") s.dialogue.recording = [...earlier, ...pause, ...frames]
  } else {
    // Noise without words. Keep an earlier sentence that still waits.
    field.value = before.text
    s.dictated = before.dictated
    if (s.page === "lessons") s.dialogue.recording = before.recording
    if (!sendsHeard || !before.text.trim()) notify(t("I didn’t catch that. Try again.", "Bitte noch einmal sprechen."))
  }
  if (s.page === "lessons") s.dialogue.draft = field.value
  // The learner switched the microphone off to end the sentence.
  if (ending) {
    stopListening()
    nav()
  }
  s.checking = false
  stage()
  panel()
  if (text) field.setSelectionRange(next.cursor, next.cursor)
  else field.setSelectionRange(before.start, before.end)
  if (next.cursor === field.value.length) field.scrollLeft = field.scrollWidth
  const sends = sendsHeard || (!!text && sendsSpeech() && !typed)
  sendsHeard = false
  if (document.querySelector("dialog[open]")) return
  if (sends && field.value.trim()) return field.form!.requestSubmit()
  if (!text) return
  // Enter is enough to send it.
  field.focus({ preventScroll: true })
}
/** What the learner said to a test question waits there. They can say it again or go on. */
function answerAloud(text: string) {
  understood(text)
  s.checking = false
  s.heard = text ? t("Heard · ", "Erkannt · ") + text : t("I didn’t catch that. Say it once more.", "Nicht verstanden. Sag es noch einmal.")
  if (ending) {
    stopListening()
    nav()
  }
  stage()
  panel()
}
/** What the learner said to a card is the answer. */
function answerCard(text: string) {
  if (s.page === "tests") return answerAloud(text)
  if (!target) return
  const example = exampleFor(target, s.scope, lesson())
  const matching = speechMatches(text, target.ru, example?.line.ru)
  s.heard = text ? (matching ? "✓ " : t("Heard · ", "Erkannt · ")) + text : t("No words recognized.", "Keine Wörter erkannt.")
  finishSpeaking(target, text)
}
function switchTeacher(teacher: Teacher) {
  if (teacher === s.teacher) return
  clearPractice()
  s.teacher = teacher
  // The running conversation continues with the new teacher, name and voice included.
  for (const turn of s.messages) turn.teacher = teacher
  localStorage.setItem("teacher", teacher)
  recast()
  render()
  dialogs()
  void checkPacks()
  void loadTeacher()
}
let praised: string[] = []
function praise(skill?: Skill) {
  const line = pickPraise(skill, praised)
  praised = [line.id, ...praised].slice(0, variety)
  return line
}
/** The praise begins while the last note of the sound still rings. */
const praiseAfter = 0.45
/** A sound at once, then the praise. It is recorded, so it needs no voice model. Without the clip only the sound plays. */
async function playPraise(line: Praise, signal: AbortSignal) {
  const sound = await chime(outputRate).catch(() => undefined)
  if (signal.aborted) return
  if (sound) player.effect(sound, praiseAfter)
  player.mood("happy")
  await player.cached(praiseClip(line, s.teacher), signal).catch(() => {})
}
/** Speak one line. In a dialogue the learner's role has the other voice. */
function speakLine(p: Phrase, lang: Native | "ru") {
  const voice = s.page === "lessons" && p !== s.noted ? readerOf(s.dialogue.lesson, p.id, s.teacher, s.gender) : s.teacher
  return speakLocal(lang === "ru" ? withStress(p.ru) : p[lang], voice, p.mood, job.signal, lang, voice !== s.teacher)
}
/** Pause between praise, word and translation, in seconds. */
const pauseBetween = 0.5
/** `first` is praise for a right answer. The phrase follows it, and then its translation, as with `both`. The translation and all that
 * follows praise in the alphabet start no download. */
async function say(p: Phrase, lang: Native | "ru" = "ru", first?: Praise, both = !!first, pieces: Piece[] = [{ text: lang === "ru" ? p.ru : p[lang], lang }]) {
  stop()
  const turn = id
  s.playing = true
  stage()
  try {
    await player.ready()
    if (turn !== id) return
    if (first) {
      await playPraise(first, job.signal)
      if (turn !== id) return
      player.rest(pauseBetween)
    }
    const stored = (lang: Native | "ru") => voiceStored(s.teacher, lang).catch(() => false)
    const speaks = !first || s.page !== "alphabet" || (await stored(lang))
    if (turn !== id) return
    if (speaks)
      for (const [i, { text, lang }] of pieces.entries()) {
        if (i) player.rest(pauseBetween)
        await speakLine({ ...p, [lang]: text }, lang)
        if (turn !== id) return
      }
    const translates = both && speaks && (await stored(s.lang))
    if (turn !== id) return
    if (translates) {
      player.rest(pauseBetween)
      await speakLine(p, s.lang)
    }
    if (turn === id) finish()
  } catch {
    if (id === turn) {
      stop()
      stage()
      panel()
      notify(t("Could not play audio.", "Wiedergabe fehlgeschlagen."))
    }
  }
}
function latest() {
  requestAnimationFrame(() => {
    const view = document.getElementById("rows")
    if (view) view.scrollTop = view.scrollHeight
  })
}
/** Remember dialogues that were played through. Another tab may have added some in the meantime. */
function completed(ids: Iterable<string>) {
  s.played = new Set([...readPlayed(localStorage.getItem("volna:dialogues")), ...ids])
  localStorage.setItem("volna:dialogues", JSON.stringify([...s.played]))
}
/** The microphone stays on for the next reply, until the lesson is complete. */
function afterReply(advance: boolean) {
  stop()
  s.noted = undefined
  frames = []
  s.dictated = false
  const line = s.dialogue.succeeded ? praise() : undefined
  if (line) {
    completed([s.dialogue.lesson.id])
    celebrate([], 1, line)
  }
  if (advance && !s.dialogue.finished) void selectLine(s.dialogue.turn, "ru", true)
  else {
    s.line = s.dialogue.lastVisible
    render()
  }
  latest()
  if (line) void applaud(line).catch(() => {})
}
/** A tapped suggestion waits in the message field like a spoken sentence, with what the learner said before. They send it, or speak instead. */
function take(text = "") {
  const field = messageField()
  if (!text || !field || engaged()) return
  // A suggestion is Russian already. Whoever takes it wants to send it.
  s.quick = undefined
  field.value = text
  s.dictated = true
  if (s.page === "lessons") s.dialogue.draft = text
  panel()
  // The hint below the field takes a line from the messages.
  latest()
  // With the cursor in the field, speech would be added to the text. On a phone the focus opens the keyboard.
  if (s.mic || !matchMedia("(hover: hover)").matches) field.blur()
  else field.focus({ preventScroll: true })
}
/** Fill the message field, with the recording that belongs to the text. */
function put({ text, dictated, recording }: NonNullable<typeof s.quick>) {
  const field = messageField()
  if (field) field.value = text
  s.dictated = dictated
  if (s.page !== "lessons") return
  s.dialogue.draft = text
  s.dialogue.recording = recording
}
/** The model for the learner's own language did not load. The microphone stays on and hears Russian again after the translation. */
let deaf = false
/** The next message is translated and not sent. What stood in the field comes back afterwards. */
function startQuick(text = "") {
  const field = messageField()
  if (!field || engaged()) return
  s.quick = { text: field.value, dictated: s.dictated, recording: s.dialogue.recording }
  put({ text, dictated: false })
  deaf = false
  render()
  // With the microphone on, the learner may type as well. On a phone the focus would open the keyboard.
  if (!s.mic || (!s.expanded && matchMedia("(hover: hover)").matches)) messageField()?.focus({ preventScroll: true })
}
function endQuick() {
  const kept = s.quick
  if (!kept) return
  s.quick = undefined
  // The enlarged portrait covers the field, and typed text in it would silence the microphone.
  if (s.expanded && !kept.dictated) {
    aside = kept.text
    put({ text: "", dictated: false })
  } else put(kept)
}
/** Undefined if this browser has no translator, or not yet. */
async function translateQuick(text: string, lang: Native): Promise<Partial<Quick> | undefined> {
  // Whoever writes Russian here wants to know what it means.
  if (/[а-яё]/iu.test(text)) {
    const meaning = await fromRussian(text, lang)
    return meaning ? { ru: text, en: meaning, de: meaning } : undefined
  }
  const ru = knownRussian(text, lang) ?? (await intoRussian(text, lang))
  return ru ? { ru: learnerGender() === "f" ? feminine1st(ru) : ru } : undefined
}
/** Translate what the learner entered, show it between the messages and read it aloud. The conversation does not notice. */
async function sendQuick(text: string) {
  const { page, lang } = s
  if (page !== "chat" && page !== "lessons") return
  // Otherwise the Russian keyboard would come back and cover the translation.
  messageField()?.blur()
  prepareTranslator(lang)
  endQuick()
  stop()
  const { signal } = job
  const list = s.quicks[page]
  const note = quickNote(text, lang, here())
  list.push(note)
  render()
  latest()
  const found = await translateQuick(text, lang).catch(() => undefined)
  if (!found) {
    s.quicks[page] = s.quicks[page].filter((other) => other !== note)
    if (s.page !== page) return
    render()
    // The text is not lost. The learner can try again.
    if (!signal.aborted) startQuick(text)
    return notify(t("The translator is not ready. It needs Chrome 138 or later on a computer. Try again in a moment.", "Der Übersetzer ist nicht bereit. Er braucht Chrome ab Version 138 auf einem Computer. Versuche es gleich noch einmal."))
  }
  Object.assign(note, found)
  const missing = annotate(note.ru, lang).flatMap((word) => word.missing ?? [])
  void translateWords(new Set(missing), lang).then(
    () => s.page === page && !s.recording && missing.length && panel(),
    () => {},
  )
  if (s.page !== page || !s.quicks[page].includes(note)) return
  if (!signal.aborted) s.noted = note
  render()
  latest()
  if (!signal.aborted && !player.muted && (page === "lessons" || s.autoSpeak)) await say(note, "ru", undefined, true)
}
/** `next` marks the teacher's next line: the suggested answer waits until it has been heard. */
function selectLine(index: number, lang: Native | "ru" = "ru", next = false) {
  if (!lesson().lines[index] || index > s.dialogue.lastVisible || engaged()) return
  s.noted = undefined
  s.take = false
  frames = []
  s.heard = ""
  s.line = index
  const result = say(current(), lang)
  s.replying = next
  panel()
  return result
}
async function togglePause() {
  if (s.paused) await player.ready()
  else await player.pause()
  s.paused = !s.paused
  stage()
  if (s.replaying !== undefined) panel()
}
async function replay(audio: Int16Array[], which?: typeof s.replaying) {
  if (engaged() || !audio.length) return
  if (which !== undefined && s.replaying === which && s.playing) return togglePause()
  stop()
  const turn = id
  await player.ready()
  if (turn !== id) return
  const samples = new Int16Array(audio.reduce((sum, v) => sum + v.length, 0))
  let pos = 0
  for (const block of audio) {
    samples.set(block, pos)
    pos += block.length
  }
  player.pcm(samples, true)
  s.playing = true
  s.replaying = which
  stage()
  if (which !== undefined) panel()
  finish()
}

let wordListener: ReturnType<typeof transcriber> | undefined
function dropWords() {
  wordListener?.dispose()
  wordListener = undefined
  s.hit = undefined
}
/** Table words in a spoken text. The word on display may be off by one sound, because recognition misses some. */
function spokenWords(text: string) {
  const words = namedWords(text, true)
  const shown = tableWord()
  // In a phrase the ending counts, for example часа or часов.
  return words.length || shown.ru.includes(" ") || !nearly(text, shown) ? words : [shown]
}
/** Words of the open table in a text. */
function namedWords(text: string, spoken = false): Word[] {
  const sheet = openSheet()
  return sheet ? rowsIn(sheet, text, spoken) : wordsIn(text, spoken)
}
/** Make a word of the open table the current one. */
function showWord(word: Word) {
  const sheet = openSheet()
  if (sheet) s.rows[sheet.id] = sheet.words.findIndex((entry) => entry === word)
  else {
    s.letter = letters.findIndex((letter) => letter.words.includes(word))
    s.picks[s.letter] = letters[s.letter].words.indexOf(word)
  }
}
/** Sound has arrived from the open microphone. */
let warm = false
/** Tell the learner to wait. A change of the view takes a tenth of a second, so then only if it takes longer. Returns what to call when ready. */
function showStart(signal: AbortSignal, ready: string) {
  s.live = ready
  const show = () => {
    s.starting = true
    s.live = t("Starting mic, one moment…", "Mikro startet, einen Moment…")
    showMic()
  }
  const timer = warm ? setTimeout(show, 300) : undefined
  if (!warm) show()
  signal.addEventListener("abort", () => clearTimeout(timer), { once: true })
  return () => {
    clearTimeout(timer)
    warm = true
    s.starting = false
    s.live = ready
    showMic()
  }
}
/** Listen for words of the open table. */
async function listenForWord() {
  const { signal } = (mic = new AbortController())
  s.heard = ""
  misses = 0
  const started = showStart(signal, t("Speak now", "Jetzt sprechen"))
  function fail() {
    if (signal.aborted) return
    dropWords()
    micFailed()
  }
  try {
    const listener = (wordListener ??= transcriber({
      progress(fraction) {
        if (s.starting) loadingRecognizer(fraction)
      },
    }))
    await Promise.all([s.paused ? undefined : player.ready(), listener.ready])
    signal.throwIfAborted()
    await listenForWords(
      {
        speaking: () => s.playing || !!document.querySelector("dialog[open]"),
        onReady: started,
        onHearing(hearing) {
          if (hearing) s.heard = ""
          s.recording = hearing
          panel()
        },
        onLevel(level) {
          const meter = document.querySelector<HTMLProgressElement>("#level")
          if (meter) meter.value = level
        },
        async onWord(frames) {
          s.checking = true
          panel()
          const text = await listener.run(frames, signal, (text) => spokenWords(text).length > 0)
          s.checking = false
          if (!signal.aborted) score(text, true)
        },
        onError: fail,
      },
      signal,
      power!.signal,
    )
  } catch {
    fail()
  }
}
let cheers = 0
/** Show the picture, the praise and a burst of sparks for a moment. */
function celebrate(words: Phrase[], counted: number, line: Praise) {
  const serial = ++cheers
  s.hit = { words, counted, serial, praise: line }
  setTimeout(() => {
    if (s.hit?.serial !== serial) return
    s.hit = undefined
    shine()
    turnWord()
    panel()
    heading()
  }, 1900)
}
/** The letter whose word was just right, and the turn of the teacher that praises it. */
let praisedLetter: { index: number; turn: number; spoken: boolean } | undefined
/** Go on to the next word of the letter once the teacher has finished and the card is gone. Whoever does something else in the meantime stays where they are. */
function turnWord(spoken = false) {
  if (!praisedLetter || praisedLetter.turn !== id) return
  praisedLetter.spoken ||= spoken
  if (!praisedLetter.spoken || s.hit) return
  const { index } = praisedLetter
  praisedLetter = undefined
  s.picks[index] = (s.picks[index] + 1) % letters[index].words.length
}
/** Spoken tries in a row without a word from the table. */
let misses = 0
/** Count the table words in what the learner said or typed, and celebrate them. */
function score(text: string, spoken: boolean) {
  const words = spoken ? spokenWords(text) : namedWords(text)
  if (!words.length) {
    s.hit = undefined
    const said = text.trim()
    if (!said) s.heard = t("I didn’t catch that. Say it once more.", "Nicht verstanden. Sag es noch einmal.")
    else if (!spoken && /\d/.test(said)) s.heard = t("Write the number in words, for example семь.", "Schreib die Zahl in Wörtern, zum Beispiel семь.")
    else s.heard = t(`Understood “${said}”. That is not in the table.`, `Verstanden: „${said}“. Das steht nicht in der Tabelle.`)
    if (spoken && ++misses === 2) {
      misses = 0
      notify(speakSlower(), "tip")
    }
    panel()
    return false
  }
  misses = 0
  // Another tab may have counted in the meantime.
  s.scores = readScores(localStorage.getItem("volna:alphabet"))
  let counted = 0
  for (const word of words) {
    const result = repeat(s.scores, word.ru, localDay())
    s.scores = result.scores
    if (result.counted) counted++
    showWord(word)
  }
  localStorage.setItem("volna:alphabet", JSON.stringify(s.scores))
  s.praise = praise(spoken ? "say" : "write")
  celebrate(words, counted, s.praise)
  s.heard =
    "✓ " +
    words.map((word) => word.ru).join(", ") +
    (counted ? ` · +${counted}` : t(" · done for today", " · für heute geschafft")) +
    (namedWords(text, spoken).length ? "" : t(` · understood “${text}”`, ` · verstanden: „${text}“`))
  // Several words can count at once. The teacher repeats the one on display.
  s.exampleLang = "ru"
  void say(tableWord(), "ru", s.praise)
  praisedLetter = openSheet() ? undefined : { index: s.letter, turn: id, spoken: false }
  panel()
  showRow()
  return true
}
/** Bring the current row into the upper part of the table without moving the page. The praise appears below it. */
function showRow() {
  const view = document.getElementById("abc")
  const row = view?.querySelector<HTMLElement>('tr[data-current="true"]')
  if (!view || !row) return
  const top = row.getBoundingClientRect().top - view.getBoundingClientRect().top
  const head = view.querySelector("thead")!.clientHeight
  if (top >= head && top + row.clientHeight <= view.clientHeight / (s.hit ? 2 : 1)) return
  view.scrollTo({ top: view.scrollTop + top - head - 12 })
}
/** Read the word of a row or its translation. */
function sayRow(word: Word, lang: Native | "ru" = "ru") {
  showWord(word)
  s.exampleLang = lang
  const result = say(word, lang)
  panel()
  showRow()
  return result
}
async function stepWord(step: -1 | 1) {
  const next = wordStep(step)
  if (next) await sayRow(next)
}
function alphabetAction(name: string) {
  const [kind, step, at, native] = name.split("-")
  if (kind === "tab") {
    clearPractice()
    s.hit = undefined
    s.tab = step as typeof s.tab
    render()
    document.getElementById("abc")!.scrollTop = 0
    if (s.tab !== "rules") showRow()
    return
  }
  if (kind === "rule") {
    s.example = rules[Number(step)].examples[Number(at)]
    s.exampleLang = native ? s.lang : "ru"
    const result = say(s.example, s.exampleLang)
    panel()
    return result
  }
  const row = Number(at)
  const sheet = openSheet()
  if (sheet) return sayRow(sheet.words[row], native ? s.lang : "ru")
  return sayRow(letters[row].words[(s.picks[row] + { say: 0, next: 1, prev: 2 }[step]!) % 3])
}
async function classifyInput(turn: import("./local/tutor").Turn, text: string, signal: AbortSignal) {
  const lang = await identify(text).catch(() => undefined)
  if (lang && !signal.aborted && turn.user === text) {
    turn.language = lang
    transcript()
  }
}
function chatTurn(text = "", said?: Record<Native, string>) {
  stop()
  s.noted = undefined
  cancelTranslation()
  s.busy = true
  s.messages.push({ user: text, reply: "", teacher: s.teacher, said: said && { en: said.en, de: said.de } })
  const turn = s.messages.at(-1)!
  if (text) void classifyInput(turn, text, job.signal)
  if (s.messages.length > 40) {
    const previous = s.messages.shift()!
    for (const form of tokens(previous.user + " " + previous.reply)) s.previousForms.add(form)
  }
  if (s.autoSpeak && !player.muted) spoken = reader(s.teacher)
  s.replying = !!spoken
}
async function respond() {
  const turn = s.messages.at(-1)!
  const signal = job.signal
  await answer(turn, signal, (text) => spoken?.update(text))
  if (!signal.aborted && !turn.complete) {
    stop()
    return
  }
  if (signal.aborted) return
  void explain(turn)
  void suggestNext(turn)
  if (!spoken && turn.complete)
    avatar?.setEmotion(turn.reply.includes("?") ? "curious" : turn.reply.includes("!") ? "happy" : "neutral")
  if (spoken && turn.complete) await drain(turn.reply)
}
/** `suggested` brings the meaning of a suggestion that the learner has sent as it was. */
async function sendChat(text: string, suggested?: Record<Native, string>) {
  if (!text.trim()) return
  prepareTranslator(s.lang)
  if (s.busy || s.model !== "ready") return
  chatTurn(text, suggested)
  render()
  const signal = job.signal
  if (spoken) {
    try {
      await player.ready()
    } catch {
      if (signal.aborted) return
      spoken = undefined
      s.replying = false
      notify(t("Audio unavailable. You can still read and type.", "Der Ton ist gerade nicht verfügbar. Lesen und schreiben kannst du weiter."))
    }
  }
  if (!signal.aborted) await respond()
}
/** Back to the start of the chat, out of a scene too. */
function resetChat() {
  endQuick()
  stop()
  s.noted = undefined
  s.quicks.chat = []
  s.scenario = undefined
  s.previousForms.clear()
  s.chatDeck = []
  if (s.scope === "chat") s.scope = ""
  s.messages = []
  if (s.dictated) clearMessage()
  render()
}
/** The tutor opens the scene with its first line. That needs no model. */
async function openScene() {
  if (s.busy) return
  s.scenario = rehearsal(lesson())
  recast()
  chatTurn()
  const line = version(s.scenario.lines[0], s.teacher)
  const turn = s.messages.at(-1)!
  Object.assign(turn, { reply: line.ru, complete: true, translations: { en: line.en, de: line.de } })
  render()
  const { signal } = job
  try {
    if (spoken) await player.ready()
  } catch {
    spoken = undefined
    s.replying = false
  }
  if (!signal.aborted) await drain(line.ru)
}
/** The view changed, or its answers go somewhere else: start listening there, or stop. The microphone stays open. */
function tune() {
  const here = ear()
  // The last sentence before the microphone went off still arrives.
  if (ending && here === tuned) return
  const wanted = s.mic ? here : undefined
  if (wanted === tuned) return
  // A setting changed in the middle of a sentence. Its text will not arrive any more.
  if (s.recording || s.checking) stop()
  stopListening()
  tuned = wanted
  if (wanted) return void (s.page === "alphabet" ? listenForWord() : listenForSpeech())
  stage()
  panel()
}
afterChange(tune)
/** Everything that needs a new listener when it changes. Undefined where nothing listens. */
function ear() {
  const open = {
    alphabet: s.tab !== "rules",
    lessons: !s.dialogue.finished,
    vocab: !s.all,
    chat: s.model === "ready",
    exercises: false,
    tests: wantsSpeech(),
  }[s.page]
  return open && !(s.quick && deaf) ? [s.page, s.page === "alphabet" && s.tab, s.silence, s.quick && s.lang].join() : undefined
}
function showMic() {
  nav()
  stage()
  panel()
}
/** Every microphone button and the key M: on for all views, or off. */
function toggleMic() {
  if (s.mic) {
    s.mic = false
    const talking = s.recording || s.checking
    if (talking && s.page !== "alphabet") endTurn?.()
    else if (talking) stop()
    power?.abort()
    warm = false
    if (!ending) stopListening()
    showMic()
    // Enter must send the waiting text, not press the microphone button again.
    if (s.dictated) messageField()?.focus({ preventScroll: true })
    return
  }
  s.mic = true
  power = new AbortController()
  showMic()
}
function micFailed() {
  switchOff()
  stop()
  render()
  notify(
    t(
      "Could not start voice input. Check microphone access and model downloads.",
      "Spracheingabe fehlgeschlagen. Prüfe Mikrofonzugriff und Modelldownloads.",
    ),
  )
}
/** What the room still returns of the teacher's last word, about 200 ms. */
const echoFrames = 6
/** Ends the running sentence. Its text still arrives. */
let endSentence: (() => void) | undefined
/** The same, and the microphone goes off. */
let endTurn: (() => void) | undefined
/** The learner does not have to wait for the text. It goes as soon as it is there. */
function sendWhenHeard() {
  sendsHeard = true
  if (s.recording) endSentence?.()
}
/** Listen for replies in chat and lessons, and for the answer of a card. */
async function listenForSpeech() {
  const inTest = s.page === "tests"
  const practice = s.page === "vocab" || inTest
  const inChat = s.page === "chat"
  const translates = !!s.quick
  if (inChat) prepareTranslator(s.lang)
  const { signal } = (mic = new AbortController())
  const capture = new AbortController()
  signal.addEventListener("abort", () => capture.abort(), { once: true })
  const idle = () => (practice ? t("Speak now", "Jetzt sprechen") : t("Mic on", "Mikro an"))
  const started = showStart(signal, idle())
  function fail() {
    if (signal.aborted) return
    if (!translates) return micFailed()
    deaf = true
    tune()
    notify(t("I can’t hear English right now. Type your sentence instead.", "Deutsch verstehe ich gerade nicht. Tippe deinen Satz ein."))
  }
  // Serialize decoder start, preroll, live frames and flush. A new VAD onset
  // interrupts playback synchronously, even while the old decoder drains.
  let work = Promise.resolve()
  let decoding = 0
  let count = 0
  /** The card that the running answer belongs to. */
  let expected: Phrase | undefined
  /** The spoken card or reply, for a second reading. */
  let word: { mono: Int16Array; voiced: boolean }[] = []
  const matches = (text: string) =>
    // Nobody knows what the learner wants to have translated.
    translates
      ? text !== ""
      : inTest
      ? spokenRight(text)
      : expected
      ? speechMatches(text, expected.ru, exampleFor(expected, s.scope, lesson())?.line.ru)
      : speechMatches(text, s.dialogue.expected?.ru ?? "")
  /** The voice began while nobody could answer, and it goes on. */
  let missed = false
  let early: Parameters<typeof hear>[] = []
  /** Frames since the teacher finished. The first ones still carry the echo. */
  let after = 0
  const blocked = () =>
    teacherSpeaks() ||
    // The open microphone also hears noises. They must not cancel a reply that is still being written.
    (s.busy && !s.playing) ||
    sendsHeard ||
    !!document.querySelector("dialog[open]") ||
    (inTest ? !wantsSpeech() : practice ? !s.current || s.revealed || s.grading || exerciseNow() !== "speak" : ownDraft() && !inField())
  function enqueue(task: () => void | Promise<void>) {
    work = work.then(() => (signal.aborted ? undefined : task())).catch(fail)
  }
  function recognized(text: string) {
    if (signal.aborted || decoding !== id) return
    if (practice) answerCard(text)
    else dictate(text)
  }
  const recognizer = new Recognizer({
    language: translates ? s.lang : "ru",
    progress: (fraction) => {
      if (!signal.aborted) loadingRecognizer(fraction)
    },
    error: fail,
  })
  function begin() {
    stop()
    if (practice) target = expected = inTest ? undefined : s.current
    else {
      const field = messageField()
      const text = field?.value ?? ""
      const [start, end] = inField() ? [field!.selectionStart!, field!.selectionEnd!] : [0, text.length]
      before = { text, start, end, dictated: s.dictated, recording: s.dialogue.recording }
    }
    activeCapture = id
    const current = id
    count = 0
    frames = []
    word = []
    s.take = false
    s.heard = ""
    s.recording = true
    s.live = t("Listening…", "Ich höre zu…")
    enqueue(() => {
      decoding = current
      return recognizer.start()
    })
    stage()
    panel()
  }
  function hear(pcm: Int16Array, mono: Int16Array, voiced: boolean) {
    if (activeCapture !== id) return
    // After 90 seconds the turn ends. Music or a talk without a pause must not switch the microphone off.
    if (++count > 2800) return end()
    if (!inChat) {
      frames.push(pcm)
      word.push({ mono, voiced })
    }
    enqueue(() => recognizer.push(Float32Array.from(mono, (v) => v / 32768)))
  }
  function end() {
    if (signal.aborted) return
    missed = false
    s.live = capture.signal.aborted ? "" : idle()
    if (activeCapture !== id) {
      stage()
      return panel()
    }
    activeCapture = 0
    s.recording = false
    s.checking = true
    if (!inChat) {
      frames = speechOnly(
        frames,
        word.map((frame) => frame.voiced),
      )
    }
    if (practice) {
      s.take = true
      s.heard = t("Checking…", "Prüfe…")
    }
    enqueue(async () => {
      const text = await recognizer.finish()
      if (inChat || matches(text)) return recognized(text)
      const spoken = wordFrames(
        word,
        word.map((frame) => frame.voiced),
      )
      const again = await reread(
        recognizer,
        spoken.map((frame) => frame.mono),
        signal,
        matches,
      )
      recognized(matches(again) ? again : text || again)
    })
    panel()
    stage()
  }
  endSentence = end
  endTurn = () => {
    ending = true
    capture.abort()
    end()
  }
  signal.addEventListener("abort", () => recognizer.dispose(), { once: true })
  try {
    const [{ startMic }] = await Promise.all([
      import("./voice/mic"),
      // It would also resume a paused teacher, and the microphone would hear that voice.
      s.paused ? undefined : player.ready(),
      recognizer.prepare(),
    ])
    if (signal.aborted) return
    await startMic(
      {
        onReady() {
          if (!signal.aborted) started()
        },
        onStart() {
          if (signal.aborted) return
          missed = blocked()
          early = []
          after = 0
          if (!missed) begin()
        },
        onFrame(pcm, mono, voiced = false) {
          if (signal.aborted) return
          if (!missed) return hear(pcm, mono, voiced)
          if (blocked()) after = 0
          else if (++after > echoFrames) early.push([pcm, mono, voiced])
          if (!voiced || !early.length) return
          missed = false
          begin()
          for (const frame of early) hear(...frame)
        },
        onEnd: end,
        onLevel(level) {
          const el = document.querySelector<HTMLProgressElement>("#level")
          if (el) el.value = level
        },
        onError: fail,
      },
      capture.signal,
      power!.signal,
      s.silence,
    )
  } catch {
    fail()
  }
}
async function sync() {
  s.reviews = new Map((await progress.list()).map((r) => [r.id, r]))
}
async function reviewAction(action: "save" | "grade", p: Phrase, rating?: Rating) {
  if (s.grading) return
  s.grading = true
  const page = s.page
  const mode = s.mode
  const attempt = s.attempt
  // Continue behind a card that the learner skipped to, not at the top of the deck.
  const upcoming = neighbor(1)?.id
  if (action === "grade") {
    clearPractice()
    panel()
  }
  try {
    let current = true
    if (action === "save") await progress.save(p.id)
    else
      await progress.grade(p.id, rating!, s.reviews.get(p.id)?.reps ?? 0).catch((error) => {
        if (error.message !== "conflict") throw error
        current = false
        notify(t("Card changed in another tab.", "Karte wurde in einem anderen Tab geändert."))
      })
    await sync()
    if (action === "save") notify(t("Saved to vocabulary", "Als Vokabel gespeichert"))
    if (current && action === "grade" && mode === "mixed") {
      s.cursor = cursorAfterGrade(mode, s.cursor)
      localStorage.setItem("mixedCursor", String(s.cursor))
    }
    if (page === s.page && action === "grade" && (attempt === s.attempt || s.current?.id === p.id)) {
      newAttempt()
      const list = due()
      s.current = list.find((card) => card.id === upcoming) ?? list[0]
    }
  } catch {
    notify(t("Could not save your review.", "Speichern fehlgeschlagen."))
  } finally {
    s.grading = false
    stage()
    panel()
  }
}
/** Offer the progress as a download. */
async function saveProgress() {
  await sync()
  const url = URL.createObjectURL(new Blob([writeBackup({ reviews: [...s.reviews.values()], alphabet: s.scores, dialogues: s.played, exercises: readResults(), answers: readAnswers(), tests: readTests() })], { type: "application/json" }))
  const link = Object.assign(document.createElement("a"), { href: url, download: `slovalibre-${localDay()}.json` })
  link.click()
  // The browser reads the file after the click.
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}
async function restoreProgress(file: File) {
  try {
    const saved = readBackup(await file.text())
    const cards = await progress.restore(saved.reviews)
    s.scores = mergeScores(readScores(localStorage.getItem("volna:alphabet")), saved.alphabet)
    localStorage.setItem("volna:alphabet", JSON.stringify(s.scores))
    completed(saved.dialogues)
    storeAnswers(saved.answers)
    s.results = addResults(saved.exercises)
    s.tests = addTests(saved.tests)
    // An open sheet shows its answers from the file.
    openWorksheet(s.sheet)
    await sync()
    if (s.page === "vocab" && !s.all) {
      s.current = due()[0]
      newAttempt()
    }
    render()
    notify(t(`Progress loaded. Cards updated: ${cards}.`, `Lernstand geladen. Aktualisierte Karten: ${cards}.`))
  } catch (error) {
    notify(
      error instanceof SyntaxError || error instanceof TypeError
        ? t("This is not a progress file of SlovaLibre.", "Das ist keine Lernstand-Datei von SlovaLibre.")
        : t("Could not save the progress.", "Der Lernstand ließ sich nicht speichern."),
    )
  }
}
/** Read what the avatar shows in large letters. */
async function readShown() {
  const p = shown()
  if (p) await say(p, recallHidden() ? s.lang : "ru")
}
/** Move through the due cards without grading the one left behind, or through the list. The avatar reads the new one. */
function showCard(p: Phrase | undefined) {
  if (!p || s.grading) return
  clearPractice()
  newAttempt()
  s.current = p
  if (!s.all) panel()
  return readShown()
}
function clearMessage() {
  const field = document.querySelector<HTMLInputElement>("#message")
  if (field) field.value = ""
  s.dictated = false
}
/** The learner corrects the text. Speech leaves it alone from now on, and the Russian keyboard is available again. */
function editMessage() {
  const waited = s.dictated || engaged()
  if (engaged()) stop()
  s.dictated = false
  if (waited) panel()
  else draftHint()
}
/** What the learner typed before the portrait covered the field. It must not silence the microphone or go along with speech. */
let aside = ""
function expand(on: boolean) {
  if (on === s.expanded) return
  s.expanded = on
  const field = messageField()
  if (!field) return
  if (on) {
    field.blur()
    aside = ownDraft() ? (s.recording || s.checking ? before.text : field.value) : ""
  }
  if (!aside) return
  const text = on ? "" : aside
  if (!on) aside = ""
  field.value = text
  if (s.page === "lessons") s.dialogue.draft = text
  // Words that are still being spoken follow the text.
  before = { text, start: text.length, end: text.length, dictated: false }
}
function change(page: Page) {
  endQuick()
  s.noted = undefined
  s.dictated = false
  df$("#notice").prop("hidden", true)
  clearPractice()
  expand(false)
  s.volumeOpen = false
  s.page = page
  // A praise belongs to the view, and the next view would show its own card for it.
  s.hit = undefined
  if (page !== "alphabet") dropWords()
  // Ready before the first right answer.
  if (page !== "chat") chime(outputRate).catch(() => {})
  if (page === "exercises")
    loadSheets()
      .then(() => s.page === page && render())
      .catch(() => notify(t("Could not load the exercises.", "Übungen konnten nicht geladen werden.")))
  // A solved card must not hide the microphone of a question.
  if (page === "tests") newAttempt()
  if (page === "vocab") {
    s.cardQuery = ""
    s.current = due()[0]
    newAttempt()
    s.all = false
  }
  if (page === "chat") {
    prepareTranslator(s.lang)
    void checkCache(stop)
  }
  render()
  loadPortraits()
  void warmVoices()
}
/** Make a dialogue the current one, in whatever view. */
function openLesson(index: number) {
  s.quicks.lessons = []
  s.dialogue = new Dialogue(lessons[index])
  recast(lessons[index])
  s.lesson = index
  s.line = 0
  localStorage.setItem("lesson", lesson().id)
}
/** Set the level of the whole app. The view stays, and each view follows the next time it is drawn. */
function setLevel(level: Level) {
  s.level = level
  localStorage.setItem("volna:level", level)
  choosePart(level.toLowerCase())
  if (!hasScope(level)) s.scope = ""
  const index = resume(level, lesson().id, s.played)
  if (index === s.lesson) return
  if (s.page === "lessons") return choose(index)
  openLesson(index)
}
function choose(index: number | undefined) {
  if (index === undefined || !lessons[index]) return
  endQuick()
  openLesson(index)
  change("lessons")
  queueMicrotask(dialogs)
  // Starting a lesson is a tap, so the browser allows sound. Load the learner's voice after the first line.
  if (!player.muted) void selectLine(0, "ru", true)?.then(() => void warmVoices())
}
/** Start both dialogue voices if they are downloaded. The download has its own turn, see `loadNeeded`. */
async function warmVoices() {
  if (s.page === "vocab") return
  // The learner may remove a voice in the meantime, so ask before each one.
  for (const teacher of [s.teacher, s.teacher === "anya" ? "maxim" : "anya"] as const) if (s.packs["tts-ru"]?.ready) await warmVoice(teacher)
  if (s.lang === "de" && s.packs["tts-de"]?.ready) await warmGermanVoice()
}
function chatForms() {
  const forms = new Set(s.previousForms)
  for (const m of s.messages) {
    for (const word of tokens(m.user + " " + m.reply)) forms.add(word)
  }
  // Only words with a card. Nobody has checked a translation of the others.
  const known = new Set(words.map((p) => p.ru.toLowerCase()))
  return [...forms].filter((form) => known.has(form))
}
/** Practice the words of the chat. */
function studyChat() {
  const known = new Map(words.map((p) => [p.ru.toLowerCase(), p]))
  s.chatDeck = chatForms().map((form) => known.get(form)!)
  s.scope = "chat"
  change("vocab")
}
/** What a speaker button in chat reads, in which language, and whether it is the learner's side. */
function chatSpeech(a: string) {
  const [, verb, target, index] = /^(listen|hear)-(reply|gloss|said|mine|cue|topic|welcome|hello)(?:-(\d+))?$/.exec(a) ?? []
  const turn = s.messages[Number(index)]
  // A suggestion can be heard in both languages.
  const offered = verb === "hear" ? "ru" : s.lang
  const says = (text?: string, language?: Language, mine = false) => ({ text, language, mine, teacher: turn?.teacher ?? s.teacher })
  switch (target) {
    case "reply":
      return says(turn?.reply)
    case "gloss":
      return says(turn?.translations?.[s.lang], s.lang)
    case "said":
      return says(turn?.user, turn?.language ?? (/[а-яё]/i.test(turn?.user ?? "") ? "ru" : undefined), true)
    case "mine":
      return says(turn?.said?.[s.lang], s.lang, true)
    case "cue":
      return says(followUp()?.[offered], offered, true)
    case "topic":
      return says(openers[Number(index)]?.[offered], offered, true)
    case "welcome":
      return says(welcome, "ru")
    case "hello":
      return says(welcomeMeaning(), s.lang)
  }
}
/** The field of a worksheet that the learner types in. The keys below it leave the cursor there. */
const sheetField = () => document.querySelector<HTMLInputElement>("#sheet-area .ws-practice-input:focus")
function sheetAction(a: string, button: HTMLButtonElement) {
  if (a === "sheet-say" || a === "sheet-meaning") {
    const { say: ru = "", meaning = "", secret } = button.dataset
    // The learner hears it while writing.
    s.said = { id: "sheet", ru: ru.replaceAll(blank, "…"), en: meaning, de: meaning, mood: "neutral", secret: secret === "true" }
    return say(s.said, a === "sheet-meaning" ? s.lang : "ru", undefined, false, piecesOf(button, s.lang))
  }
  if (a === "sheet-book" || a === "sheet-print") {
    stop()
    const pages = a === "sheet-print" ? s.sheet : "all"
    if (!open("workbook.html?" + new URLSearchParams({ pages }), "slovalibre-workbook")) notify(t("Allow pop-ups to open the workbook.", "Erlaube Pop-ups, um das Arbeitsheft zu öffnen."))
    return
  }
  stop()
  s.hit = undefined
  if (a.startsWith("part-")) choosePart(a.slice(5))
  else if (a.startsWith("sheet-open-")) openWorksheet(a.slice(11))
  else if (a === "sheet-list") openWorksheet()
  else stepSheet(a === "sheet-next" ? 1 : -1)
  render()
  // On a phone the list may be scrolled far down.
  const card = document.getElementById("panel")!
  if (card.getBoundingClientRect().top < 0) card.scrollIntoView()
}
/** Show the next question from its top, and let the teacher read what belongs to it. */
function showQuestion() {
  s.said = opening()
  render()
  document.querySelector(".test-question, #tests, #test-result")?.scrollTo(0, 0)
  // On a phone the portrait stands above the question. The buttons below it have to be in view.
  if (s.test) document.getElementById("panel")!.scrollIntoView({ block: "nearest" })
  // A phone would cover the question with its keyboard.
  if (matchMedia("(pointer: fine)").matches) document.querySelector<HTMLInputElement>("#test-form #typed-answer")?.focus({ preventScroll: true })
  if (s.said) return say(s.said)
}
function testAction(a: string, button: HTMLButtonElement) {
  if (a === "test-say") {
    const { say: text = "", lang, secret } = button.dataset
    const native = lang !== "ru"
    s.said = { id: "test", ru: native ? "" : text, en: native ? text : "", de: native ? text : "", mood: "neutral", secret: native || secret === "true" }
    return say(s.said, native ? s.lang : "ru")
  }
  if (a.startsWith("test-tile-")) {
    tapTile(Number(a.slice(10)))
    return panel()
  }
  clearPractice()
  s.hit = undefined
  if (a === "test-skip") return submitAnswer("")
  if (a === "test-level-yes" || a === "test-level-no") {
    if (a === "test-level-yes") setLevel(readLevel(s.test!.run.level))
    s.test!.level = a === "test-level-yes" ? "raised" : "kept"
    queueMicrotask(dialogs)
    return render()
  }
  if (a === "test-write") writeInstead()
  else if (a === "test-list") leaveTest()
  else openTest(a === "test-resume" ? undefined : (a.slice(11) as LevelId))
  return showQuestion()
}
function submitAnswer(answer: string) {
  clearPractice()
  answerQuestion(answer)
  const result = s.test?.result
  if (!result || !isPassed(result)) return showQuestion()
  const line = praise()
  celebrate([winner()], result.right, line)
  s.said = undefined
  render()
  return applaud(line).catch(() => {})
}
/** Praise without a word to read. */
async function applaud(line: Praise) {
  stop()
  const turn = id
  s.playing = true
  stage()
  try {
    await player.ready()
    if (turn === id) await playPraise(line, job.signal)
  } finally {
    if (turn === id) finish()
  }
}
// The Practice component compared the answers of a worksheet with the solutions.
document.addEventListener("ws-practice-check", (event) => {
  const { right, total } = (event as CustomEvent<{ right: number; total: number }>).detail
  const cover = coverWord()
  if (!s.sheet || !total || !cover) return
  if (keepResult(s.sheet, { right, total })) {
    const line = praise()
    celebrate([cover], right, line)
    void applaud(line).catch(() => {})
  }
  render()
})
document.addEventListener("ws-practice-change", unsolve)
// "Start over" and "Solution" send no event of their own.
document.addEventListener("click", ({ target }) => {
  const bar = (target as Element).closest?.("#sheet-area .ws-practice-bar")
  if (bar && (bar.parentElement as HTMLElement & { api: { getState(): { name: string } } }).api.getState().name !== "checked") unsolve()
})
// The workbook runs in a window of its own and adds results there.
window.addEventListener("storage", ({ key }) => {
  if (key === testsKey) {
    s.tests = readTests()
    if (s.page === "tests" && !isTesting()) render()
  }
  if (key !== resultsKey) return
  s.results = readResults()
  if (s.page === "exercises") render()
})
async function action(button: HTMLButtonElement) {
  const a = button.dataset.action!
  if (pages.includes(a as Page)) {
    // A second tap on the menu leads back to the overview.
    if (a === s.page && a === "exercises") openWorksheet()
    if (a === s.page && a === "tests") leaveTest()
    return change(a as Page)
  }
  if (a.startsWith("mode-")) {
    const mode = initialMode(a.slice(5))
    if (s.mode === mode) return
    const before = exerciseNow()
    s.mode = mode
    localStorage.setItem("practiceMode", mode)
    // The card stays. An open question stays too, if the new mode asks it in the same way.
    if (exerciseNow() !== before || s.revealed) {
      clearPractice()
      newAttempt()
    }
    return render()
  }
  if (a.startsWith("key-")) {
    const input = button.closest("form")?.querySelector<HTMLInputElement>("#typed-answer, " + messageFields) ?? sheetField()
    if (!input || input.disabled || (input.id === "typed-answer" && s.revealed)) return
    const k = a.slice(4)
    let start = input.selectionStart ?? input.value.length
    const end = input.selectionEnd ?? start
    if (k === "erase" && start === end) start = Math.max(0, start - 1)
    const value = k === "erase" ? "" : k === "space" ? " " : k
    if (input.maxLength < 0 || input.value.length - (end - start) + value.length <= input.maxLength) {
      input.setRangeText(value, start, end, "end")
      input.dispatchEvent(new Event("input", { bubbles: true }))
    }
    input.focus({ preventScroll: true })
    return
  }
  if (a.startsWith("take-")) {
    const index = Number(a.slice(5))
    return replay(s.dialogue.replies[index]?.audio ?? [], index)
  }
  if (a.startsWith("option-")) {
    const p = phrases.find((x) => x.id === a.slice(7))
    if (p) return say(p)
    return
  }
  if (/^(abc|tab|rule)-/.test(a)) return alphabetAction(a)
  if (/^(sheet|part)-/.test(a)) return sheetAction(a, button)
  if (a.startsWith("test-")) return testAction(a, button)
  if (a.startsWith("line-")) return selectLine(Number(a.slice(5)))
  if (a.startsWith("meaning-")) return selectLine(Number(a.slice(8)), s.lang)
  if (a.startsWith("choose-")) return choose(Number(a.slice(7)))
  if (a.startsWith("title-")) {
    const { id, ru, en, de } = lesson()
    return say({ id: "title-" + id, ru, en, de, mood: "neutral" }, a === "title-ru" ? "ru" : s.lang)
  }
  if (a.startsWith("save-")) {
    const p = version(s.dialogue.lesson.lines[Number(a.slice(5))], s.teacher)
    if (s.reviews.has(p.id)) {
      notify(t("Already in vocabulary", "Bereits gespeichert"))
      return
    }
    return reviewAction("save", p)
  }
  const speech = s.page === "chat" ? chatSpeech(a) : undefined
  if (speech) {
    const { text, language, mine, teacher } = speech
    if (!text || s.recording || s.busy) return
    stop()
    const signal = job.signal
    s.playing = true
    stage()
    try {
      await player.ready()
      if (signal.aborted) return
      spoken = reader(mine ? learnerVoice() : teacher, language, mine)
      await drain(text)
    } catch {
      if (!signal.aborted) {
        stop()
        render()
        notify(t("Could not read this reply.", "Vorlesen fehlgeschlagen."))
      }
    }
    return
  }
  const [, side, id] = /^(read|own)-(quick-\d+)$/.exec(a) ?? []
  const note = id && Object.values(s.quicks).flat().find((q) => q.id === id)
  if (note) {
    if (engaged() || s.busy) return
    s.noted = note
    return say(note, side === "own" ? note.lang : "ru")
  }
  if (a.startsWith("listen-") || a.startsWith("native-")) {
    const p = phrases.find((p) => p.id === a.slice(7))
    if (!p) return
    // The sentence of a word belongs to its card.
    if (s.all) s.current = firstWords.find((word) => sentenceOf(word) === p) ?? p
    return say(p, a.startsWith("native-") ? s.lang : "ru")
  }
  if (a.startsWith("unpack-")) return removePacks(a.slice(7))
  if (a.startsWith("teacher-")) return switchTeacher(a === "teacher-maxim" ? "maxim" : "anya")
  if (a.startsWith("topic-")) return take(openers[Number(a.slice(6))].ru)
  if (a.startsWith("pack-")) return downloadPacks(a.slice(5))
  switch (a) {
    case "load-model":
      return loadModel(stop)
    case "cancel-load":
      stop()
      unloadModel()
      return
    case "download-packs":
      return downloadPacks()
    case "cancel-packs":
      return cancelPacks()
    case "clear-packs":
      return removePacks()
    case "clear-model":
      return removeModel()
    case "hear-reference":
      if (s.current) await say(s.current)
      break
    case "restart-lesson":
      choose(s.lesson)
      break
    case "accept-reply":
      if (!engaged() && s.dialogue.accept()) afterReply(true)
      break
    case "en":
    case "de":
      cancelTranslation()
      s.noted = undefined
      s.said = undefined
      s.lang = a
      localStorage.setItem("native", a)
      void explainAll()
      void loadNeeded().then(warmVoices)
      render()
      queueMicrotask(dialogs)
      break
    case "collect": {
      if (s.busy || s.recording) return notify(t("Finish this turn first.", "Bitte erst den Satz beenden."))
      clearPractice()
      render()
      const forms = chatForms()
      if (!forms.length)
        return notify(t("No matching cards in your deck yet.", "Noch keine passenden Karten im Wortschatz."))
      previewChat(forms)
      break
    }
    case "collect-now":
      ;(document.getElementById("collect") as HTMLDialogElement).close()
      studyChat()
      break
    case "roleplay":
      await openScene()
      break
    case "cue":
      take(followUp()?.ru)
      break
    case "lesson-words":
      clearPractice()
      render()
      dialog("words")
      break
    case "study-words":
      s.wordsOnly = true
      localStorage.setItem("wordsOnly", "yes")
      s.scope = "lesson"
      change("vocab")
      break
    case "scene":
    case "choose":
    case "settings":
    case "language":
      dialog(a)
      break
    case "settings-preferences":
    case "settings-models":
    case "settings-licenses":
      settingsTab(a.slice(9) as SettingsTab)
      if (a === "settings-models") void checkPacks()
      break
    case "restart-chat":
      resetChat()
      break
    case "progress-save":
      await saveProgress()
      break
    case "progress-load":
      document.getElementById("progress-file")?.click()
      break
    case "prevLesson":
      choose(neighborLesson(-1))
      break
    case "nextLesson":
      choose(neighborLesson(1))
      break
    case "next":
      if (s.page === "vocab") await showCard(neighbor(1))
      else if (s.page === "alphabet") await stepWord(1)
      else await selectLine(s.line + 1)
      break
    case "prev":
      if (s.page === "vocab") await showCard(neighbor(-1))
      else if (s.page === "alphabet") await stepWord(-1)
      else await selectLine(s.line - 1)
      break
    case "quick":
      if (engaged()) break
      // Chrome loads its language packs only after a click.
      prepareTranslator(s.lang)
      if (!s.quick) startQuick()
      else {
        endQuick()
        render()
      }
      break
    case "mic":
      toggleMic()
      break
    case "speak-again":
      clearPractice()
      newAttempt()
      if (!s.mic) toggleMic()
      stage()
      panel()
      break
    case "line":
      take(s.dialogue.expected?.ru)
      break
    case "stop":
      stop()
      render()
      break
    case "hear":
      await readShown()
      break
    case "play":
      if (s.playing) await togglePause()
      else if (s.page === "lessons") await selectLine(s.line)
      else await readShown()
      break
    case "take":
      return replay(frames)
    case "speed":
      player.rate = player.rate === 1 ? 0.85 : player.rate === 0.85 ? 0.7 : player.rate === 0.7 ? 1.15 : 1
      stage()
      if (s.playing && s.page === "lessons") await say(s.noted ?? current(), "ru")
      break
    case "volume":
      s.volumeOpen = !s.volumeOpen
      stage()
      if (s.volumeOpen) document.getElementById("volume")?.focus()
      break
    case "context-native":
    case "context": {
      const example = s.current && exampleFor(s.current, s.scope, lesson())
      if (example) await say(example.line, a === "context-native" ? s.lang : "ru")
      break
    }
    case "translate": {
      const p = shown()
      if (p) await say(p, s.lang)
      panel()
      break
    }
    case "expand":
      expand(!s.expanded)
      render()
      break
    case "browse":
      clearPractice()
      s.cardQuery = ""
      s.all = !s.all
      newAttempt()
      s.current = s.all ? undefined : due()[0]
      render()
      break
  }
}
df$(document).on("click", (event) => {
  const button = (event.target as Element).closest<HTMLButtonElement>("button[data-action]")
  if (button && button.type !== "submit")
    void action(button).catch(() => notify(t("Could not complete the action.", "Aktion fehlgeschlagen.")))
})
onSpeaker((button) => void sheetAction(button.dataset.action!, button))
// The open keyboard takes space from the messages, so keep the latest one in view.
document.addEventListener("focusin", (event) => {
  if (!s.floatingKeys || !(event.target as Element).matches(messageFields)) return
  const list = document.querySelector<HTMLElement>("#rows, #log:not(:has(#intro))")
  if (list) requestAnimationFrame(() => (list.scrollTop = list.scrollHeight))
})
// The component finds only the buttons that a dialog has at first. A new level brings other dialogues, each with a new button.
document.addEventListener(
  "click",
  ({ target }) => {
    if (target instanceof Element) target.closest("[data-dialog-close]")?.closest("dialog")?.close()
  },
  true,
)
document.addEventListener("click", (event) => {
  // A tap into the field while the learner speaks changes nothing yet.
  if (s.dictated && !engaged() && event.target === messageField()) editMessage()
})
// With the cursor in the field, speech is added there. The hint below says so.
for (const event of ["focusin", "focusout"])
  document.addEventListener(event, ({ target }) => {
    // The new focus counts only after this event.
    if (target === messageField()) queueMicrotask(draftHint)
  })
// A tap anywhere else closes the volume slider.
document.addEventListener("pointerdown", (event) => {
  if (!s.volumeOpen || (event.target as Element).closest?.("#volume-control")) return
  s.volumeOpen = false
  stage()
})
// A tap on a key must not take the focus from the field, or the keyboard would close. The same holds for
// buttons among the messages: they would move under the finger, and the tap would miss them.
for (const press of ["pointerdown", "mousedown"])
  document.addEventListener(press, (event) => {
    if ((event.target as Element).closest?.(".keys-float, #log button, #rows button")) event.preventDefault()
  })
df$(document).on("input", (event) => {
  const field = event.target as HTMLInputElement
  if (field.id === "lesson-text") {
    s.dialogue.draft = field.value
    if (!field.value.trim()) s.dialogue.recording = undefined
  }
  if (field.id === "volume") {
    player.volume = Number(field.value) / 100
    localStorage.setItem("volna:volume", String(player.volume))
    stage()
  }
  if (field.id === "learner-name") {
    s.name = field.value.trim()
    localStorage.setItem("volna:name", s.name)
    panel()
  }
  if (field === messageField()) editMessage()
  if (field.id === "lesson-search") filterLessons()
  if (field.id === "word-search") {
    s.cardQuery = field.value
    filterCards()
    // The next card comes from the cards that were found.
    stage()
  }
})
df$(document).on("change", (event) => {
  const field = event.target as HTMLInputElement
  if (field.id === "progress-file") {
    const [file] = field.files ?? []
    // The same file can be chosen again.
    if (file) void restoreProgress(file).finally(() => (field.value = ""))
  } else if (field.id === "learner-gender") {
    clearPractice()
    s.gender = field.value === "m" ? "m" : "f"
    localStorage.setItem("volna:gender", s.gender)
    recast()
    render()
  } else if (field.id === "topic") {
    filterLessons()
  } else if (field.id === "app-level") {
    if (s.page === "vocab") clearPractice()
    setLevel(readLevel(field.value))
    // In the chat the next answer follows the level. The conversation goes on.
    if (s.page === "vocab") {
      s.current = s.all ? undefined : due()[0]
      newAttempt()
    }
    render()
    queueMicrotask(dialogs)
  } else if (field.id === "russian-keys") {
    s.floatingKeys = field.checked
    localStorage.setItem("volna:russianKeys", s.floatingKeys ? "yes" : "no")
    panel()
  } else if (field.id === "scope" || field.id === "card-kind") {
    clearPractice()
    if (field.id === "scope") s.scope = field.value
    else {
      s.wordsOnly = field.value === "words"
      localStorage.setItem("wordsOnly", s.wordsOnly ? "yes" : "no")
    }
    s.cardQuery = ""
    s.current = s.all ? undefined : due()[0]
    newAttempt()
    stage()
    panel()
    if (s.all) df$("#word-search").prop("value", "")
  } else if (field.id === "translation") {
    if (s.page === "vocab") {
      s.showRussian = field.checked
      localStorage.setItem("choiceHint", s.showRussian ? "show" : "hide")
    } else {
      s.translations = field.checked
      localStorage.setItem("translations", String(s.translations))
    }
    if (s.page === "chat") void explainAll()
    panel()
    stage()
  } else if (field.id === "silence") {
    s.silence = Number(field.value)
    localStorage.setItem("silenceFrames", field.value)
    tune()
  } else if (field.id === "auto-speak") {
    s.autoSpeak = field.checked
    localStorage.setItem("volna:autoSpeak", s.autoSpeak ? "yes" : "no")
  } else if (field.id === "auto-send") {
    s.autoSend = field.checked
    localStorage.setItem("volna:autoSend", s.autoSend ? "yes" : "no")
  }
})
df$(document).on("submit", (event) => {
  if ((event.target as HTMLFormElement).id === "lesson-composer") {
    event.preventDefault()
    const field = document.querySelector<HTMLInputElement>("#lesson-text")
    const { recording } = s.dialogue
    if (!field) return
    if (engaged()) return sendWhenHeard()
    if (!field.value.trim()) return
    if (s.quick) return void sendQuick(field.value.trim())
    // Leave the field after a spoken sentence, also a corrected one, or the Russian keyboard would cover the reply.
    if (s.dictated || recording) field.blur()
    afterReply(s.dialogue.answer(field.value, recording))
    return
  }
  if ((event.target as HTMLFormElement).id === "test-form") {
    event.preventDefault()
    const answer = currentAnswer(event.target as HTMLFormElement)
    if (answer) void submitAnswer(answer)
    return
  }
  if ((event.target as HTMLFormElement).id === "abc-composer") {
    event.preventDefault()
    const field = document.querySelector<HTMLInputElement>("#abc-text")
    if (!field?.value.trim()) return
    if (score(field.value, false)) field.value = ""
    else field.select()
    return
  }
  if ((event.target as HTMLFormElement).id !== "composer") return
  event.preventDefault()
  if (s.model !== "ready") return
  if (engaged()) return sendWhenHeard()
  if (s.busy) return
  const input = df$<HTMLInputElement>("#message")[0]
  const text = input.value.trim()
  if (text && s.quick) return void sendQuick(text)
  if (text) {
    // Leave the field after a spoken sentence, or the Russian keyboard would cover the reply.
    if (s.dictated) input.blur()
    clearMessage()
    void sendChat(text, offers().find((line) => line.ru === text))
  }
})
df$(document).on("keydown", (event) => {
  const typing = document.activeElement as HTMLElement | null
  if ((event as KeyboardEvent).key === "Escape" && s.floatingKeys && typing?.closest("#composer, #lesson-composer, #abc-composer"))
    return typing.blur()
  if ((event as KeyboardEvent).key === "Escape" && s.volumeOpen) {
    s.volumeOpen = false
    stage()
    return document.querySelector<HTMLElement>('[data-action="volume"]')?.focus()
  }
  if ((event as KeyboardEvent).key === "Escape" && s.expanded) {
    expand(false)
    render()
  }
})
/** While the microphone is on, a tapped suggestion waits without the cursor in its field. Enter sends it all the same. */
df$(document).on("keydown", (e) => {
  const event = e as unknown as KeyboardEvent
  if (event.key !== "Enter" || event.repeat || event.target !== document.body || !(engaged() || s.dictated)) return
  messageField()?.form?.requestSubmit()
})
/** M switches the microphone, as in a video call, but not while the learner types an M. */
df$(document).on("keydown", (e) => {
  const event = e as unknown as KeyboardEvent
  if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
  const field = (event.target as Element).closest?.<HTMLInputElement>("input:not([type=radio], [type=checkbox], [type=range]), textarea, select")
  // Whoever has the translator open types a sentence, perhaps with the cursor outside the field.
  if (!field && s.quick) return
  // On a Russian keyboard the same key writes ь. Recognized Russian text waits for Enter, so an M in it is meant for the microphone.
  if (!(field ? /^m$/i.test(event.key) && s.dictated && !s.quick && field === messageField() : /^[mь]$/i.test(event.key))) return
  event.preventDefault()
  toggleMic()
})
window.addEventListener("pagehide", () => {
  switchOff()
  stop()
  unloadModel()
})
setInterval(() => {
  if (s.page === "vocab" && !s.all && !s.current && due().length) {
    newAttempt()
    s.current = due()[0]
    render()
  }
}, 10000)
await sync().catch(() =>
  notify(
    t("Local storage unavailable. Check site permissions.", "Lokaler Speicher nicht verfügbar. Websiteberechtigungen prüfen."),
  ),
)
dialogs()
render()
startBackdrop(document.getElementById("backdrop")!)
void checkPacks().then(loadNeeded).then(warmVoices)
void checkCache(stop)
/** Chat and lessons show both pictures. After a failed download the next view tries again. */
function loadPortraits() {
  for (const who of [s.teacher, "anya", "maxim"] as const)
    void portrait(who).then(
      (url) => {
        if (s.portraits[who] === url) return
        s.portraits[who] = url
        render()
      },
      () => {},
    )
}
let avatarGeneration = 0
async function loadTeacher() {
  const teacher = s.teacher,
    seq = ++avatarGeneration
  player.attach()
  avatar?.dispose()
  avatar = undefined
  const host = document.getElementById("avatar")!
  host.replaceChildren()
  host.dataset.teacher = teacher
  loadPortraits()
  try {
    const { createAvatar } = await import("./avatar")
    if (seq !== avatarGeneration) return
    const a = await createAvatar(host, teacher)
    if (seq !== avatarGeneration) {
      a.dispose()
      return
    }
    avatar = a
    player.attach(a)
  } catch {
    if (seq === avatarGeneration)
      notify(t("WebGL unavailable. Showing a still portrait.", "WebGL nicht verfügbar. Standbild aktiv."))
  }
}
void loadTeacher()
