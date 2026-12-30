import type { Teacher } from "../../learning/dialogue"
import type { Delivery } from "../delivery"
import { sampleRate } from "./rate"
import type { Reply, Request } from "./worker"

/** Position among the 74 speakers of the model, and the pace that the player shows as 1×. m07 speaks slowly. */
const speakers = { s13: { speaker: 63, speed: 1 }, m07: { speaker: 30, speed: 1.15 } }
export const germanVoice: Record<Teacher, keyof typeof speakers> = { anya: "s13", maxim: "m07" }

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

function run(text: string | undefined, teacher: Teacher, manner: Delivery, signal?: AbortSignal, report?: Report) {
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
    const { speaker, speed } = speakers[germanVoice[teacher]]
    post({ id, text, speaker, ...manner, speed: speed * manner.speed })
  })
}

/** Both teachers share one model, so a dialogue in German loads it once. */
export async function speakGerman(text: string, teacher: Teacher, manner: Delivery, signal: AbortSignal, report: Report) {
  return { samples: await run(text, teacher, manner, signal, report), sampleRate }
}
/** Load the model before it is needed. */
export const warmGerman = () => run(undefined, "anya", { speed: 1, pitch: 0, range: 1 }).then(() => {}).catch(() => {})
