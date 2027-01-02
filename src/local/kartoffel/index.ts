import type { Gender } from "../../dialogues/script"
import type { Delivery } from "../delivery"
import { sampleRate } from "./rate"
import { styled } from "./style"
import type { Reply, Request } from "./worker"

/**
 * Position among the 74 speakers of the model, here s13 and m07, and the pace that the player shows as 1×. m07 speaks slowly.
 * `drill` is the pace for single words and translations in the alphabet and the vocabulary.
 */
const speakers: Record<Gender, { speaker: number; softR: boolean; speed: number; drill: number }> = {
  f: { speaker: 63, softR: true, speed: 1, drill: 0.9 },
  m: { speaker: 30, softR: false, speed: 1.265, drill: 1.265 },
}

export type Report = (
  event: { stage: "loading"; loaded: number; total: number } | { stage: "initializing" | "phonemizing" | "synthesizing" },
) => void
type Job = { resolve(samples: Float32Array<ArrayBuffer>): void; reject(error: unknown): void; report?: Report }
const jobs = new Map<number, Job>()
let worker: Worker | undefined
let last = 0

function start() {
  const created = new Worker(new URL("kartoffel/worker.js", document.baseURI), { type: "module" })
  created.onmessage = ({ data }: MessageEvent<Reply>) => {
    const job = jobs.get(data.id)
    if (!job) return
    if ("stage" in data) return job.report?.(data)
    jobs.delete(data.id)
    if ("samples" in data) job.resolve(data.samples)
    else job.reject(new Error(data.error))
  }
  created.onerror = () => {
    created.terminate()
    worker = undefined
    for (const job of jobs.values()) job.reject(new Error("German voice failed"))
    jobs.clear()
  }
  return created
}

type Manner = Delivery & { joy: number; drill?: boolean }
function run(text: string | undefined, teacher: Gender, { drill, joy, seed, ...manner }: Manner, signal?: AbortSignal, report?: Report) {
  const id = ++last
  const post = (request: Request) => (worker ??= start()).postMessage(request)
  return new Promise<Float32Array<ArrayBuffer>>((resolve, reject) => {
    signal?.throwIfAborted()
    const cancel = () => {
      if (!jobs.delete(id)) return
      // The worker keeps the loaded model and only skips this text.
      post({ cancel: id })
      reject(signal!.reason)
    }
    signal?.addEventListener("abort", cancel, { once: true })
    const settled = () => signal?.removeEventListener("abort", cancel)
    jobs.set(id, {
      resolve: (samples) => (settled(), resolve(samples)),
      reject: (error) => (settled(), reject(error)),
      report,
    })
    const { speaker, softR, ...base } = speakers[teacher]
    const { pace, ...style } = styled(teacher, joy, seed)
    post({ id, text, speaker, softR, ...style, ...manner, speed: (drill ? base.drill : base.speed) * manner.speed * pace })
  })
}

/** Both voices share one model, so a dialogue in German loads it once. */
export async function speakGerman(text: string, teacher: Gender, manner: Manner, signal: AbortSignal, report: Report) {
  return { samples: await run(text, teacher, manner, signal, report), sampleRate }
}
/** Load the model before it is needed. */
export const warmGerman = (signal?: AbortSignal) => run(undefined, "f", { speed: 1, pitch: 0, range: 1, joy: 0, seed: 0.5 }, signal).then(() => {}).catch(() => {})
