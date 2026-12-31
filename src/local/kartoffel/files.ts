const revision = "fe5ae11e83c24ca3f5fd30f23a6337f861838108"
const base = `https://huggingface.co/SebastianBodza/Kartoffel-TinyVoca-Nano/resolve/${revision}/`
const cacheName = "kartoffel-nano-v0.3.3"

/** The German voice model, exactly as published. */
export const files = {
  acoustic: {
    url: base + "onnx/acoustic.onnx",
    bytes: 19_452_688,
    sha256: "70effce44a53b0e4aab14ad5b1acc6ae51ef75a23d94ad6b20d412036ba69824",
  },
  vocoder: {
    url: base + "onnx/vocoder.onnx",
    bytes: 8_205_570,
    sha256: "0c9479aa0824a0d05832cf8700b1c25d11311b0385c23857dc0f3e47ac3637d6",
  },
  /** Guesses the pronunciation of words that the dictionary does not have. */
  g2p: {
    url: base + "src/dizione/built/g2p.npz",
    bytes: 2_355_356,
    sha256: "77d482b39199a2a1197904c073c9d62292c6f65a337183627e14dd77db09714b",
  },
} as const
type Name = keyof typeof files
type File = (typeof files)[Name]
const names = Object.keys(files) as Name[]

async function matches(file: File, data: Uint8Array<ArrayBuffer>) {
  if (data.length !== file.bytes) return false
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", data))
  return Array.from(digest, (b) => b.toString(16).padStart(2, "0")).join("") === file.sha256
}

async function download(file: File, received: (bytes: number) => void, signal?: AbortSignal) {
  const response = await fetch(file.url, {
    credentials: "omit",
    referrerPolicy: "no-referrer",
    cache: "no-store",
    signal,
  })
  if (!response.ok || !response.body) throw new Error("German voice unavailable (HTTP " + response.status + ")")
  const data = new Uint8Array(file.bytes)
  let offset = 0
  // Not every browser can iterate over a stream.
  const reader = response.body.getReader()
  for (let next = await reader.read(); !next.done; next = await reader.read()) {
    const part = next.value
    if (offset + part.length > data.length) throw new Error("German voice: file too large")
    data.set(part, offset)
    offset += part.length
    received(part.length)
  }
  if (offset !== data.length || !(await matches(file, data))) throw new Error("German voice: checksum mismatch")
  return data
}

/** Read the model from storage. Download and check whatever is missing. */
export async function loadFiles(report: (loaded: number, total: number) => void, signal?: AbortSignal) {
  // Storage can be disabled. A verified model still works in memory.
  const cache = await globalThis.caches?.open(cacheName).catch(() => undefined)
  let loaded = 0
  const add = (bytes: number) => report((loaded += bytes), allBytes)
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
  const [acoustic, vocoder, g2p] = await Promise.all([load("acoustic"), load("vocoder"), load("g2p")])
  return { acoustic, vocoder, g2p }
}

export const allBytes = names.reduce((sum, name) => sum + files[name].bytes, 0)
/** Bytes that still have to be downloaded. */
export async function missingBytes() {
  // Opening a cache would create it.
  const stored = await Promise.all(
    names.map((name) => caches.match(files[name].url, { cacheName }).catch(() => undefined)),
  )
  return names.reduce((sum, name, i) => sum + (stored[i] ? 0 : files[name].bytes), 0)
}
export const removeFiles = () => caches.delete(cacheName)
