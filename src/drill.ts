import { wordFrames } from "./voice/note"

/** A short pause ends a word, 640 ms. Sentences need more time to think. */
const pause = 20
/** Longer sounds than ten seconds are not a word. */
const longest = 312
/** A click lasts one frame. Words such as мышь have only a few with a voice. */
const shortest = 2
type Frame = { mono: Int16Array; voiced: boolean }
type Options = {
  /** The avatar speaks. Its voice must not score for the learner. */
  speaking(): boolean
  onReady(): void
  onHearing(hearing: boolean): void
  onLevel(level: number): void
  onError(error?: unknown): void
  /** Called for one word at a time, in the order they were spoken. */
  onWord(mono16k: Int16Array[]): Promise<void>
}
/** The microphone stays on: every word is recognized by itself, so practice needs no tap in between. */
/** `power` closes the microphone itself, see startMic(). */
export async function listenForWords(options: Options, signal: AbortSignal, power: AbortSignal) {
  const { startMic } = await import("./voice/mic")
  signal.throwIfAborted()
  let frames: Frame[] = []
  let work = Promise.resolve()
  await startMic(
    {
      onReady: options.onReady,
      onStart() {
        frames = []
        if (!options.speaking()) options.onHearing(true)
      },
      onFrame(_, mono, voiced = false) {
        if (options.speaking()) frames = []
        else if (frames.length < longest) frames.push({ mono, voiced })
      },
      onEnd() {
        const voiced = frames.map((frame) => frame.voiced)
        const word = wordFrames(frames, voiced).map((frame) => frame.mono)
        frames = []
        options.onHearing(false)
        if (voiced.lastIndexOf(true) - voiced.indexOf(true) < shortest) return
        work = work.then(() => (signal.aborted ? undefined : options.onWord(word))).catch((error) => {
          if (!signal.aborted) options.onError(error)
        })
      },
      onLevel: options.onLevel,
      onError: options.onError,
    },
    signal,
    power,
    pause,
  )
}
