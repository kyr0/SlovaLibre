import { cachedLfm, clearLfmCache, loadLfm, type LoadProgress } from "./lfm"
import { knownTranslation, Tutor, type Turn } from "./tutor"
import { fromRussian, interpreter, translateWords } from "./translate"
import { annotate } from "../learning/glosses"
import type { Native } from "../learning/content"
import { quickReply, undecided } from "../learning/followup"
import { nextLine } from "../learning/rehearsal"
import { s, panel, render, stage, transcript, t, notify } from "../ui"

let model: Tutor | undefined
let loading: AbortController | undefined
let translation: AbortController | undefined
/** Stopping the voice does not stop it, the next message does. */
let suggestion: AbortController | undefined
let progress: LoadProgress | undefined
let unloaded = false

function refresh() {
  if (s.page === "chat" && s.local) {
    stage()
    panel()
  }
}

/** Pass `stop` to load a cached model right away, unless the learner unloaded it or it failed. */
export async function checkCache(stop?: () => void) {
  const cached = await cachedLfm()
  if (s.model !== "idle") return
  if (cached && stop && !unloaded && !s.modelError) {
    s.modelCached = true
    return loadModel(stop)
  }
  if (s.modelCached === cached) return
  s.modelCached = cached
  refresh()
}

export function paintProgress(event = progress) {
  const meter = document.querySelector<HTMLProgressElement>("#load-progress")
  const label = document.getElementById("load-status")
  if (!event || !meter || !label) return
  const fraction = event.fraction
  if (fraction === undefined) meter.removeAttribute("value")
  else meter.value = fraction
  const status =
    event.kind === "bytes"
      ? event.fromCache
        ? t("Reading cache", "Aus dem Cache")
        : t("Downloading", "Download")
      : event.kind === "tensors"
        ? t("Preparing GPU", "GPU vorbereiten")
        : event.status === "warmup"
          ? t("Warming up", "Aufwärmen")
          : t("Starting WebGPU", "WebGPU starten")
  label.textContent = status + (fraction === undefined ? "" : " · " + Math.round(fraction * 100) + "%")
}

export async function loadModel(stop: () => void) {
  if (!s.local || s.model !== "idle") return
  const owner = (loading = new AbortController())
  unloaded = false
  s.model = "loading"
  s.modelError = ""
  progress = undefined
  refresh()
  try {
    const engine = await loadLfm({
      signal: owner.signal,
      onProgress: (event) => {
        if (!owner.signal.aborted) {
          progress = event
          paintProgress(event)
        }
      },
      onDeviceLost: () => {
        if (owner.signal.aborted) return
        if (s.local && s.page === "chat") stop()
        cancelTranslation()
        model = undefined
        s.model = "idle"
        s.modelError = t(
          "GPU connection lost. Reload the model.",
          "GPU-Verbindung verloren. Lade das Modell erneut.",
        )
        refresh()
      },
    })
    if (owner.signal.aborted) {
      engine.dispose()
      return
    }
    model = new Tutor(engine)
    s.model = "ready"
  } catch (e) {
    if (owner.signal.aborted) return
    s.model = "idle"
    s.modelError =
      e instanceof Error && /WebGPU (unavailable|requires)/.test(e.message)
        ? t(
            "WebGPU needs HTTPS or localhost and a compatible browser with graphics acceleration.",
            "WebGPU benötigt HTTPS oder localhost und einen kompatiblen Browser mit Grafikbeschleunigung.",
          )
        : t(
            "The model could not start. Check your connection, storage and GPU memory.",
            "Modellstart fehlgeschlagen. Prüfe Verbindung, Speicher und GPU.",
          )
  }
  refresh()
  // Focus opens the keyboard, which would cover the suggestions of an empty chat.
  if (s.model === "ready" && s.page === "chat" && s.messages.length) document.getElementById("message")?.focus({ preventScroll: true })
  else void checkCache()
}

export function cancelTranslation() {
  translation?.abort()
  translation = undefined
}

export function unloadModel() {
  unloaded = true
  loading?.abort()
  loading = undefined
  cancelTranslation()
  const current = model
  model = undefined
  if (current) void current.dispose()
  s.model = "idle"
  s.modelError = ""
  refresh()
  void checkCache()
}

export async function removeModel() {
  if (s.model !== "idle") return
  await clearLfmCache()
  s.modelCached = false
  s.modelError = ""
  refresh()
}

// VERIFIED: A tapped suggestion is read aloud first. Its answer is written meanwhile, and shown and spoken once it is this turn's.
function propose(turn: Turn, signal: AbortSignal) {
  if (!model) throw new Error("No model loaded")
  suggestion?.abort()
  const tutor = model
  const input = turn.user
  const owner = new AbortController()
  let latest = "",
    output: ((text: string) => void) | undefined
  const history = s.messages.slice(0, -1)
  const scene = s.scenario
  const result = interpreter().then((help) =>
    tutor.reply(
      history,
      input,
      turn.teacher,
      scene,
      AbortSignal.any([signal, owner.signal]),
      (text) => {
        latest = text
        output?.(text)
      },
      help,
    ),
  )
  // The learner may interrupt before anybody waits for the answer.
  void result.catch(() => {})
  return {
    turn,
    input,
    owner,
    commit(update: (text: string) => void) {
      output = update
      if (latest) update(latest)
      return result
    },
  }
}
let candidate: ReturnType<typeof propose> | undefined
export function speculate(turn: Turn, signal: AbortSignal) {
  if (!model || !turn.user || signal.aborted) return
  candidate?.owner.abort()
  candidate = propose(turn, signal)
}

export async function answer(turn: Turn, signal: AbortSignal, speak: (text: string) => void) {
  try {
    let draft = candidate
    candidate = undefined
    if (draft?.turn !== turn || draft.input !== turn.user) {
      draft?.owner.abort()
      draft = propose(turn, signal)
    }
    const result = await draft.commit((text) => {
      if (signal.aborted) return
      speak(text)
      turn.reply = text
      transcript()
      const subtitle = document.getElementById("russian")
      if (subtitle) subtitle.textContent = text
    })
    signal.throwIfAborted()
    Object.assign(turn, result, { complete: true })
  } catch (error) {
    if (signal.aborted) return
    turn.failed = true
    turn.reply = ""
    notify(
      error instanceof RangeError
        ? t("Message too long. Try a shorter sentence.", "Nachricht zu lang. Versuche einen kürzeren Satz.")
        : t(
            "Could not generate an answer. Try reloading the model.",
            "Keine Antwort. Lade das Modell erneut.",
          ),
    )
  } finally {
    if (!signal.aborted) {
      s.busy = false
      render()
    }
  }
}

/** Let the model write the learner's next line, unless the scene or common small talk already has one. */
export async function suggestNext(turn: Turn) {
  suggestion?.abort()
  const { signal } = (suggestion = new AbortController())
  if (!model || (s.scenario && nextLine(s.scenario, s.messages)) || quickReply(turn.reply, 0)) return
  const help = await interpreter()
  const line = help && (await model?.suggest(turn, signal, help).catch(() => undefined))
  const german = line && s.lang === "de" ? await fromRussian(line.ru, "de").catch(() => undefined) : undefined
  if (signal.aborted) return
  turn.next = line ? { ...line, de: german ?? line.en } : undecided
  if (s.page === "chat" && turn === s.messages.at(-1)) transcript()
}

async function translated(text: string, lang: Native) {
  return knownTranslation(text, lang) ?? fromRussian(text, lang)
}
/**
 * Translate a finished exchange unasked, for the sentence and the meanings under its words.
 * Only a browser without a translator needs the chat model for that. The model invents some translations.
 */
export async function explain(turn: Turn) {
  const { lang } = s
  if (!s.translations || !turn.complete) return
  try {
    const [reply, said] = await Promise.all([
      turn.translations?.[lang] ?? translated(turn.reply, lang),
      /[а-яё]/iu.test(turn.user) ? (turn.said?.[lang] ?? translated(turn.user, lang)) : undefined,
    ])
    const gloss = reply ?? (await askModel(turn.reply, lang))
    if (gloss) turn.translations = { ...turn.translations, [lang]: gloss }
    if (said) turn.said = { ...turn.said, [lang]: said }
    const words = [turn.user, turn.reply].flatMap((text) => annotate(text, lang, {}, s.custom))
    await translateWords(new Set(words.flatMap((w) => w.missing ?? [])), lang)
  } catch {
    return
  }
  if (s.page !== "chat" || !s.messages.includes(turn)) return
  transcript(turn === s.messages.at(-1))
  stage()
}
/** After the switch or the language changed: translate the whole conversation, the newest message first. */
export async function explainAll() {
  for (const turn of [...s.messages].reverse()) await explain(turn)
}
async function askModel(text: string, lang: Native) {
  if (!model || s.busy) return
  cancelTranslation()
  const { signal } = (translation = new AbortController())
  return model.translate(text, lang, signal)
}
