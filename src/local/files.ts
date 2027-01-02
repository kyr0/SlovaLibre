import { mirrored } from "./mirror"

/** A published model file at a fixed revision. */
export type ModelFile = { url: string; bytes: number; sha256: string }

async function matches(file: ModelFile, data: Uint8Array<ArrayBuffer>) {
  if (data.length !== file.bytes) return false
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", data))
  return Array.from(digest, (b) => b.toString(16).padStart(2, "0")).join("") === file.sha256
}

export type FileStore<Name extends string> = ReturnType<typeof fileStore<Name>>
/** The files of one model, `what` names it in errors. The browser keeps them under `cacheName`. */
export function fileStore<Name extends string>(cacheName: string, what: string, files: Record<Name, ModelFile>) {
  const names = Object.keys(files) as Name[]
  const bytes = names.reduce((sum, name) => sum + files[name].bytes, 0)

  async function download(file: ModelFile, received: (bytes: number) => void, signal?: AbortSignal) {
    const response = await fetch(mirrored(file.url), {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      cache: "no-store",
      signal,
    })
    if (!response.ok || !response.body) throw new Error(what + " unavailable (HTTP " + response.status + ")")
    const data = new Uint8Array(file.bytes)
    let offset = 0
    // Not every browser can iterate over a stream.
    const reader = response.body.getReader()
    for (let next = await reader.read(); !next.done; next = await reader.read()) {
      const part = next.value
      if (offset + part.length > data.length) throw new Error(what + ": file too large")
      data.set(part, offset)
      offset += part.length
      received(part.length)
    }
    if (offset !== data.length || !(await matches(file, data))) throw new Error(what + ": checksum mismatch")
    return data
  }

  return {
    bytes,
    urls: names.map((name) => files[name].url),
    /** Read the model from storage. Download and check whatever is missing. */
    async load(report: (loaded: number, total: number) => void, signal?: AbortSignal) {
      // Storage can be disabled. A verified model still works in memory.
      const cache = await globalThis.caches?.open(cacheName).catch(() => undefined)
      let loaded = 0
      const add = (more: number) => report((loaded += more), bytes)
      const load = async (name: Name) => {
        const file = files[name]
        const hit = await cache?.match(file.url).catch(() => undefined)
        if (hit) {
          const data = await hit.arrayBuffer().then((stored) => new Uint8Array(stored), () => undefined)
          if (data && (await matches(file, data))) {
            add(data.length)
            return data
          }
          await cache?.delete(file.url).catch(() => {})
        }
        const data = await download(file, add, signal)
        await cache?.put(file.url, new Response(data)).catch(() => {})
        return data
      }
      return Object.fromEntries(await Promise.all(names.map(async (name) => [name, await load(name)] as const))) as Record<Name, Uint8Array<ArrayBuffer>>
    },
    /** Bytes that still have to be downloaded. */
    async missing() {
      // Opening a cache would create it.
      const stored = await Promise.all(names.map((name) => caches.match(files[name].url, { cacheName }).catch(() => undefined)))
      return names.reduce((sum, name, i) => sum + (stored[i] ? 0 : files[name].bytes), 0)
    },
    remove: () => caches.delete(cacheName),
  }
}
