import type { BrowserTTS } from "../../vendor/speech/lib/nano"
import { course } from "../courses/chosen"
import type { Language } from "../languages"
import { teachers, type Teacher } from "../learning/dialogue"
import type { Mood } from "../learning/scene"
import { stored } from "../stored"
import { delivery, tones } from "./delivery"
import { speakGerman, warmGerman, type Report } from "./kartoffel"
import { missingBytes } from "./kartoffel/files"
import { habits } from "./habits"
import { identify } from "./language"

type Library = typeof import("../../vendor/speech/lib/nano")
let module: Promise<Library> | undefined
type Engine = { tts: BrowserTTS; warm?: Promise<void> }
// A runtime instance holds one voice model. Both teachers alternate in a dialogue, so each keeps an own one.
const engines = new Map<string, Engine>()
function engineFor(lib: Library, teacher: Teacher, language: Language) {
  const key = language === course.language ? teacher : "translation"
  const engine = engines.get(key) ?? { tts: new lib.BrowserTTS() }
  engines.set(key, engine)
  return engine
}
let warming = new AbortController()
let german: Promise<void> | undefined
/** Load a voice of the course before it is needed, so that the first line starts at once. */
export async function warmVoice(teacher: Teacher) {
  const { language } = course
  if (language === "de") return warmGermanVoice()
  const { signal } = warming
  const lib = await speechLibrary()
  const engine = engineFor(lib, teacher, language)
  if (engine.warm || engine.tts.busy) return engine.warm
  // An interrupted line stops the worker, so ask again each time. A loaded voice is ready at once.
  engine.warm = engine.tts
    .prepare(language, { ...voiceOf(lib, teacher, language), signal })
    .catch(() => {})
    .finally(() => (engine.warm = undefined))
  return engine.warm
}
export const warmGermanVoice = () => (german = warmGerman(warming.signal))
/** Stop loading voices in advance. A voice would store its files again after they were removed. */
export async function coolVoices() {
  warming.abort()
  warming = new AbortController()
  await Promise.all([german, ...[...engines.values()].map((engine) => engine.warm)])
}
export function speechLibrary() {
  return (module ??= (import(new URL("tts/nano.js", document.baseURI).href) as Promise<Library>).catch(
    (error) => {
      module = undefined
      throw error
    },
  ))
}
const speakerOf = (teacher: Teacher) => (teacher === "f" ? ("F" as const) : ("M" as const))
/** The voice from the time when the settings offered several, unless it would give a teacher the voice of the other gender. */
export function voiceOf(lib: Library, teacher: Teacher, language: Language) {
  const speaker = speakerOf(teacher)
  const voice = localStorage.getItem(stored(`volna:voice:${teachers[teacher].id}:${language}`))
  const all = lib.speakers[language][speaker]
  return { voice: voice && all.includes(voice) ? voice : (habits[language]?.voices?.[speaker] ?? all[0]!) }
}
type Watcher = (fraction: number) => void
const arrivals = new Map<Language, { done: Promise<unknown>; watchers: Set<Watcher> }>()
/** Download a voice in the background. Whoever wants to hear it meanwhile waits for it instead of loading it a second time. */
export function arrive(language: Language, download: (report: Watcher) => Promise<void>) {
  const watchers = new Set<Watcher>()
  const work = download((fraction) => watchers.forEach((watch) => watch(fraction)))
  arrivals.set(language, { done: work.catch(() => {}), watchers })
  return work.finally(() => arrivals.delete(language))
}
async function awaitVoice(language: Language, signal: AbortSignal, onProgress: Report) {
  const arrival = arrivals.get(language)
  if (!arrival) return
  const watch = (fraction: number) => onProgress({ stage: "loading", loaded: fraction, total: 1 })
  arrival.watchers.add(watch)
  const stopped = new Promise<void>((resolve) => signal.addEventListener("abort", () => resolve(), { once: true }))
  await Promise.race([arrival.done, stopped])
  arrival.watchers.delete(watch)
  signal.throwIfAborted()
}
/** Whether this voice can speak without a download. */
export async function voiceStored(teacher: Teacher, language: Language) {
  if (language === "de") return !(await missingBytes())
  const lib = await speechLibrary()
  const { voice } = voiceOf(lib, teacher, language)
  const probe = new lib.BrowserTTS()
  try {
    // The English voices share their files, so their entry names no voice.
    return (await probe.cacheInfo()).entries.some((e) => e.ready && e.language === language && (e.voice ?? voice) === voice)
  } finally {
    probe.dispose()
  }
}
/** Semitones. The library lowers both Russian voices by three. The man sounds good that way, the woman gets rough. */
const pitch: Record<Teacher, number> = { f: 0, m: -3 }
export async function synthesize(
  text: string,
  teacher: Teacher,
  signal: AbortSignal,
  onProgress: Report,
  /** `drill` is for practice of single words. */
  { language, drill = false, mood = "neutral" }: { language?: Language; drill?: boolean; mood?: Mood } = {},
) {
  const lang = language ?? (await identify(text))
  signal.throwIfAborted()
  if (!lang) throw new Error("Unidentified speech")
  await awaitVoice(lang, signal, onProgress)
  const manner = delivery()
  const { joy, pitch: higher, range: livelier } = tones[mood]
  if (lang === "de") return speakGerman(text, teacher, { ...manner, joy, drill }, signal, onProgress)
  const lib = await speechLibrary()
  signal.throwIfAborted()
  const engine = engineFor(lib, teacher, lang)
  // The runtime rejects a second job while it still loads.
  await engine.warm
  signal.throwIfAborted()
  const { pace = 1, say } = habits[lang] ?? {}
  return engine.tts.synthesize(say?.(text) ?? text, {
    language: lang,
    ...voiceOf(lib, teacher, lang),
    speed: pace * manner.speed,
    // The English voices have no control for pitch and melody and ignore both. The Russian ones ignore the seed.
    pitch: pitch[teacher] + manner.pitch + higher,
    range: manner.range * livelier,
    seed: manner.seed,
    signal,
    onProgress,
  })
}

// BrowserTTS accepts complete phrases. Consume cumulative prefixes but enqueue
// each sentence once, as soon as its boundary is stable.
export class Sentences {
  private sent = ""
  constructor(private submit: (text: string, mood: Mood) => void) {}
  update(text: string, final = false) {
    if (!text.startsWith(this.sent)) return
    let rest = text.slice(this.sent.length)
    while (rest) {
      const punctuation = rest.match(/^.*?[.!?…]+[»”"]?(?=\s|$)/su)?.[0]
      let phrase = punctuation ?? (final ? rest : "")
      if (phrase.length > 560 || (!phrase && rest.length > 560)) {
        const part = rest.slice(0, 560)
        phrase = part.slice(0, part.lastIndexOf(" ") > 0 ? part.lastIndexOf(" ") : 560)
      }
      if (!phrase) break
      this.sent += phrase
      rest = rest.slice(phrase.length)
      if (!/\p{L}/u.test(phrase)) continue
      this.submit(phrase.trim(), phrase.includes("?") ? "curious" : phrase.includes("!") ? "happy" : "neutral")
    }
  }
}
