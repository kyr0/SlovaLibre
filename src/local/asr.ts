import type { Language, Progress, TinyASR, Transcript } from "../../vendor/tinyasr/asr/index"

type Options = {
  /** What the learner speaks. Russian, except for a quick translation. */
  language?: Language
  progress(fraction: number): void
  error(error: Error): void
}

/** A loaded model. `owner` receives its events. */
type Engine = { asr: TinyASR; language?: Language; owner?: Events; work: Promise<unknown> }
type Events = { progress(event: Progress): void; update(transcript: Transcript): void; error(error: Error): void }
/** Loading takes a second. So the model of the last session waits here for the next view. */
let spare: Engine | undefined
let keeping = Promise.resolve()
/** The model that keep() still waits for, perhaps in the middle of its download. */
let settling: Engine | undefined
function keep(engine: Engine) {
  engine.owner = undefined
  settling = engine
  keeping = keeping.then(async () => {
    await engine.work.catch(() => {})
    // The session ended in the middle of a sentence.
    if (engine.asr.state === "streaming") await engine.asr.finish().catch(() => {})
    if (spare || engine.asr.state !== "ready") engine.asr.dispose()
    else spare = engine
    if (settling === engine) settling = undefined
  })
}
async function borrow(owner: Events): Promise<Engine> {
  // Only the progress is news for the next view. The text belongs to the session before.
  if (settling) settling.owner = { progress: owner.progress, update() {}, error() {} }
  await keeping
  const engine = spare
  spare = undefined
  if (engine) return Object.assign(engine, { owner })
  const url = new URL("asr/index.js", document.baseURI).href
  const api: typeof import("../../vendor/tinyasr/asr/index") = await import(url)
  const created: Engine = {
    asr: new api.TinyASR({
      onProgress: (event) => created.owner?.progress(event),
      onUpdate: (transcript) => created.owner?.update(transcript),
      onError: (error) => {
        if (spare === created) spare = undefined
        created.owner?.error(error)
      },
    }),
    owner,
    work: Promise.resolve(),
  }
  return created
}

/**
 * Nearly every chat starts with "Как дела?", and the recognizer sometimes writes "Как деда?", which is no sentence.
 * "Как деда зовут?" is one, so only the end of a sentence counts.
 */
export const corrected = (text: string) => text.replace(/(?<!\p{L})(как (?:у тебя |у вас |твои |ваши )?)(?:деда|дело|тела)(?=\s*(?:[.,?!…]|$))/giu, "$1дела")

/**
 * One microphone session. Call prepare once, then start / push / finish at VAD boundaries.
 * TinyASR takes a language before it receives any samples. The app always knows it, so nothing has to guess.
 * Only the finished text leaves this class. A text that still changes would distract from speaking.
 */
export class Recognizer {
  private engine?: Engine
  private last = ""
  private closed = false
  private language: Language
  constructor(private options: Options) {
    this.language = options.language ?? "ru"
  }

  async prepare() {
    if (this.closed || this.engine) throw new Error("Recognizer unavailable")
    let progress = 0
    const report = (value: number) => {
      if (this.closed || progress >= value) return
      progress = value
      this.options.progress(value)
    }
    const engine = await borrow({
      progress: (p) => {
        if (p.phase === "init") report(0.95)
        else if (p.phase === "unpack") report(0.8 + (0.15 * p.loaded) / p.total)
        else if (p.total) report((0.8 * p.loaded) / p.total)
      },
      update: ({ text, final }) => {
        if (!final && !this.closed) this.last = text
      },
      error: (error) => {
        if (this.closed) return
        this.dispose()
        this.options.error(error)
      },
    })
    if (this.closed) {
      keep(engine)
      throw new DOMException("Recognition cancelled", "AbortError")
    }
    this.engine = engine
    try {
      if (engine.asr.state !== "ready" || engine.language !== this.language) await this.run(engine.asr.prepare(this.language))
      engine.language = this.language
      report(1)
    } catch (error) {
      this.dispose()
      throw error
    }
  }

  private run<T>(work: Promise<T>) {
    if (this.engine) this.engine.work = work
    return work
  }

  async start() {
    const asr = this.engine?.asr
    if (!asr) throw new Error("Prepare TinyASR before capture")
    // A tap can interrupt a sentence. Then nobody asked for its text.
    if (asr.state === "streaming") await this.run(asr.finish())
    this.last = ""
    await this.run(asr.start(this.language))
  }

  push(frame: Float32Array) {
    this.engine?.asr.push(frame)
  }

  /** Samples at 16 kHz that the decoder still has to read. */
  get queued() {
    return this.engine?.asr.queuedSamples ?? 0
  }

  async finish() {
    const result = this.engine && (await this.run(this.engine.asr.finish()))
    if (this.closed || !result) throw new DOMException("Recognition cancelled", "AbortError")
    // The final pass stays blank on some short words that the partial text already shows.
    const text = result.text || this.last
    return this.language === "ru" ? corrected(text) : text
  }

  dispose() {
    this.closed = true
    if (this.engine) keep(this.engine)
    this.engine = undefined
  }
}

const rate = 16000
// TinyASR refuses more than ten queued seconds, so hand over a recording in portions.
const maxQueued = 5 * rate
const portion = 512
/** Below this length a recording is a word or two. */
const short = 2 * rate
/**
 * TinyASR often returns nothing for a single word. Stillness around the word helps, and hearing it twice helps most.
 * So a short recording has two readings: first repeated, then once. Sentences are read as they are.
 */
export function readings(mono16k: Int16Array[]): { samples: Int16Array; repeated: boolean }[] {
  const quiet = (seconds: number) => new Int16Array(seconds * rate)
  const join = (parts: Int16Array[]) => {
    const all = new Int16Array(parts.reduce((sum, part) => sum + part.length, 0))
    let at = 0
    for (const part of parts) {
      all.set(part, at)
      at += part.length
    }
    return all
  }
  const speech = join(mono16k)
  if (speech.length >= short) return [{ samples: speech, repeated: false }]
  return [
    { samples: join([quiet(0.3), speech, quiet(0.1), speech, quiet(0.8)]), repeated: true },
    { samples: join([quiet(0.9), speech, quiet(0.7)]), repeated: false },
  ]
}
/**
 * What a text of a repeated recording can mean, the best guess first: "Код, код." becomes "Код". Sometimes the recognizer hears the
 * same sound in two ways: "Эта книга, это книга." Then the whole text comes first and each half follows.
 */
export function hearings(text: string) {
  const words = text.trim().split(/\s+/)
  const half = words.length / 2
  if (!Number.isInteger(half)) return [text.trim()]
  const parts = [words.slice(0, half), words.slice(half)].map((part) => part.join(" ").replace(/[,;:]$/, ""))
  const plain = (part: string) => part.toLowerCase().replace(/[^\p{L}\d ]/gu, "")
  return plain(parts[0]) === plain(parts[1]) ? [parts[0]] : [text.trim(), ...parts]
}
/** Read a finished recording with a prepared recognizer until the text fits. Otherwise return the first text. */
export async function reread(
  recognizer: Recognizer,
  mono16k: Int16Array[],
  signal: AbortSignal,
  fits = (text: string) => text !== "",
) {
  let first = ""
  for (const { samples, repeated } of readings(mono16k)) {
    await recognizer.start()
    for (let at = 0; at < samples.length; at += portion) {
      while (recognizer.queued > maxQueued) {
        await new Promise((resolve) => setTimeout(resolve, 20))
        signal.throwIfAborted()
      }
      recognizer.push(Float32Array.from(samples.subarray(at, at + portion), (v) => v / 32768))
    }
    const heard = (await recognizer.finish()).trim()
    signal.throwIfAborted()
    const texts = repeated ? hearings(heard) : [heard]
    const text = texts.find(fits)
    if (text !== undefined) return text
    first ||= texts[0]
  }
  return first
}
/** Transcribe one finished Russian recording. The model loads at once, while the learner still speaks. */
export function transcriber(options: Omit<Options, "error">) {
  let fail!: (error: unknown) => void
  const failed = new Promise<never>((_, reject) => (fail = reject))
  const recognizer = new Recognizer({ ...options, error: fail })
  const ready = recognizer.prepare()
  // The learner may never send the recording. Then nobody awaits these.
  failed.catch(() => {})
  ready.catch(() => {})
  async function decode(mono16k: Int16Array[], signal: AbortSignal, fits?: (text: string) => boolean) {
    await ready
    return reread(recognizer, mono16k, signal, fits)
  }
  return {
    /** Settles once the model is loaded. */
    get ready() {
      return Promise.race([ready, failed])
    },
    run: (mono16k: Int16Array[], signal: AbortSignal, fits?: (text: string) => boolean) =>
      Promise.race([decode(mono16k, signal, fits), failed]),
    dispose: () => recognizer.dispose(),
  }
}
