import type { Database } from "defuss-db"
import { phrases } from "./learning/content"
import { newCard, review, type Rating, type Review } from "./learning/schedule"

const ids = new Set(phrases.map((p) => p.id))

/** The review dates of the cards. Several tabs can use them at once. */
export function openReviews(db: Database) {
  async function write(id: string, next: (prior?: Review) => Review) {
    if (!ids.has(id)) throw new TypeError("Unknown phrase")
    const receipt = await db.transaction(async (tx) => {
      const rows = tx.collection<Review>("reviews")
      const prior = await rows.get(id)
      const changed = next(prior)
      if (changed !== prior) await rows.put(changed)
      return changed
    })
    return receipt.result
  }
  return {
    // A card can disappear with an update of the app. Its review stays stored, but nothing shows it.
    list: async () => (await db.collection<Review>("reviews").find()).filter((r) => ids.has(r.id)),
    /** Saving a card again keeps its interval. */
    save: (id: string) => write(id, (prior) => prior ?? newCard(id, Date.now())),
    /** `reps` is what the learner saw. Another tab may have graded the card in the meantime. */
    grade: (id: string, rating: Rating, reps: number) =>
      write(id, (prior) => {
        if (reps !== (prior?.reps ?? 0)) throw new Error("conflict")
        return review(prior, id, rating, Date.now())
      }),
    /** Take over reviews from a file. The card that was practiced more often wins. Returns how many cards changed. */
    async restore(saved: Review[]) {
      const known = saved.filter((r) => ids.has(r.id))
      const receipt = await db.transaction(async (tx) => {
        const rows = tx.collection<Review>("reviews")
        let changed = 0
        for (const card of known) {
          const prior = await rows.get(card.id)
          if (prior && prior.reps >= card.reps) continue
          await rows.put(card)
          changed++
        }
        return changed
      })
      return receipt.result
    },
    close: () => db.close(),
  }
}
export type Reviews = ReturnType<typeof openReviews>

// This file is also the module worker entry. OPFS sync handles are worker-only.
// Only data operations cross the boundary.
type Action = Exclude<keyof Reviews, "close">
type Query = { [K in Action]: [K, ...Parameters<Reviews[K]>] }[Action]
function execute(repo: Reviews, q: Query) {
  switch (q[0]) {
    case "list":
      return repo.list()
    case "save":
      return repo.save(q[1])
    case "grade":
      return repo.grade(q[1], q[2], q[3])
    case "restore":
      return repo.restore(q[1])
  }
}
const isConflict = (error: unknown) =>
  error instanceof Error && (error.message === "conflict" || ("code" in error && error.code === "CONFLICT"))

if (typeof document === "undefined" && "importScripts" in globalThis) {
  let store: Promise<Reviews> | undefined
  self.onmessage = async ({ data, ports }: MessageEvent<Query>) => {
    const port = ports[0]
    try {
      store ??= import("defuss-db/browser")
        .then(({ openOPFS }) => openOPFS({ namespace: "volna", name: "learner" }))
        .then(openReviews)
        .catch((error) => {
          // The next request tries again.
          store = undefined
          throw error
        })
      const db = await store
      const result = await navigator.locks.request("volna:learner:reviews", async () => await execute(db, data))
      port.postMessage({ result })
    } catch (error) {
      port.postMessage({ error: isConflict(error) ? "conflict" : "Local storage unavailable" })
    } finally {
      port.close()
    }
  }
}

let worker: Worker | undefined
function ask<K extends Action>(method: K, ...args: Parameters<Reviews[K]>): Promise<Awaited<ReturnType<Reviews[K]>>> {
  return new Promise((resolve, reject) => {
    const target = (worker ??= new Worker(new URL("local-data.js", document.baseURI), { type: "module" }))
    const { port1, port2 } = new MessageChannel()
    function done() {
      target.removeEventListener("error", failed)
      port1.close()
    }
    function failed() {
      done()
      if (worker === target) worker = undefined
      reject(new Error("Local storage worker unavailable"))
    }
    target.addEventListener("error", failed)
    port1.onmessage = ({ data }) => {
      done()
      if (data.error) reject(new Error(data.error))
      else resolve(data.result)
    }
    target.postMessage([method, ...args], [port2])
  })
}
/** The learner's progress in this browser. A grade that another tab was faster with fails with "conflict". */
export const progress: Omit<Reviews, "close"> = {
  list: () => ask("list"),
  save: (id) => ask("save", id),
  grade: (id, rating, reps) => ask("grade", id, rating, reps),
  restore: (saved) => ask("restore", saved),
}
