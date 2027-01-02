import { mirrored } from "./mirror"

// Pinned weights and mobile kernels. The runtime is the one of the standalone LFM WebGPU demo.
export const MODEL = Object.freeze({
  id: "LiquidAI/LFM2.5-350M-GGUF",
  // The variant trained for 4-bit weights. It has the same size as the plain one and answers better.
  file: "LFM2.5-350M-QAD-Q4_0.gguf",
  revision: "657e078c94084481950a2d555a941481f715536b",
  bytes: 219312832,
  context: 2048,
  runtime:
    "https://huggingface.co/spaces/webml-community/lfm2-webgpu-kernels/resolve/747a2efcfcc394ea82fbed3cfb97a180000fad4c/lfm2_5.js",
  runtimeSha256: "ee6c540df308055347d2c720ec7642ce44c4a8f2fb0328c866fcd52a434d7b39",
})
const cacheName = "lfm-350m-v1"
const weights = "https://huggingface.co/" + MODEL.id + "/resolve/" + MODEL.revision + "/" + MODEL.file
/** Chat models this browser may hold. An earlier version of SlovaLibre downloaded the smaller one. */
export const chatModels = [
  { id: "lfm-350m", name: "LFM2.5-350M", bytes: MODEL.bytes, cache: cacheName, weights },
  {
    id: "lfm-230m",
    name: "LFM2.5-230M",
    bytes: 149_080_928,
    cache: "lfm-demo-230m-v1",
    weights:
      "https://huggingface.co/LiquidAI/LFM2.5-230M-GGUF/resolve/03502067c64ce32ac4fe87b0cec0310a1a13d3e9/LFM2.5-230M-Q4_0.gguf",
  },
]
export type ChatModel = (typeof chatModels)[number]

export interface Message {
  role: "system" | "assistant" | "user"
  content: string
}
export interface LoadProgress {
  status: string
  message?: string
  fraction?: number
  fromCache?: boolean
  kind?: "bytes" | "tensors"
  loaded?: number
  total?: number | null
}

type Options = {
  signal: AbortSignal
  onProgress(event: LoadProgress): void
  onDeviceLost(reason: string): void
}

export interface Engine {
  /** Each update is the complete decoded text so far. */
  generate(
    messages: Message[],
    options: { maxNewTokens: number; signal: AbortSignal },
  ): AsyncIterable<{ text: string }>
  encodePrompt(messages: Message[]): { length: number }
  reset(): void
  dispose(): void
}

interface Mobile extends Engine {
  deviceInfo(): { isFallbackAdapter: boolean }
  warmup(): Promise<void>
  runtime: { host: { device: { lost: Promise<{ message: string }> } } }
}

interface Loader {
  load(
    id: string,
    options: Pick<Options, "signal" | "onProgress"> & {
      file: string
      revision: string
      maxLength: number
      cacheName: string
      cache: boolean
      fetch(address: string, init?: RequestInit): Promise<Response>
    },
  ): Promise<Mobile>
}

async function openCache() {
  try {
    return await globalThis.caches?.open(cacheName)
  } catch {
    // Private browsing may disable persistent storage.
    return undefined
  }
}

export async function clearLfmCache({ cache, weights } = chatModels[0]) {
  if (!globalThis.caches) return
  await caches.delete(cache)
  // The upstream header probe shares a cache with other models.
  const headers = "gguf-v1-headers"
  if (await caches.has(headers)) {
    await (await caches.open(headers)).delete(weights)
  }
}

async function importRuntime(cache: Cache | undefined, signal: AbortSignal): Promise<Loader> {
  const checked = async (response: Response) => {
    const bytes = await response.arrayBuffer()
    const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))
    return Array.from(hash, (b) => b.toString(16).padStart(2, "0")).join("") === MODEL.runtimeSha256 ? bytes : undefined
  }
  const cached = await cache?.match(MODEL.runtime).catch(() => undefined)
  let bytes = cached && (await checked(cached).catch(() => undefined))
  if (!bytes) {
    // A damaged copy is replaced at once.
    if (cached) await cache?.delete(MODEL.runtime).catch(() => {})
    const response = await fetch(mirrored(MODEL.runtime), { signal, credentials: "omit" })
    if (!response.ok) throw new Error("Hugging Face runtime download failed (HTTP " + response.status + ").")
    bytes = await checked(response)
    if (!bytes) throw new Error("WebGPU runtime checksum mismatch. Retry the download.")
    signal.throwIfAborted()
    await cache?.put(MODEL.runtime, new Response(bytes)).catch(() => {})
  }
  signal.throwIfAborted()
  // The HF Space serves text/plain. Only import a Blob after verifying its raw bytes, even on cache hits.
  const url = URL.createObjectURL(new Blob([bytes], { type: "text/javascript" }))
  try {
    return (await import(url)).Lfm2Mobile
  } finally {
    URL.revokeObjectURL(url)
  }
}

export async function loadLfm({ signal, onProgress, onDeviceLost }: Options): Promise<Engine> {
  signal.throwIfAborted()
  if (!globalThis.isSecureContext) throw new Error("WebGPU requires HTTPS or localhost.")
  const gpu = (navigator as Navigator & { gpu?: { requestAdapter(): Promise<unknown> } }).gpu
  const adapter = await gpu?.requestAdapter()
  signal.throwIfAborted()
  if (!adapter) throw new Error("WebGPU unavailable. Enable graphics acceleration or switch browsers.")

  onProgress({ status: "runtime", message: "Loading WebGPU runtime" })
  const cache = await openCache()
  const loader = await importRuntime(cache, signal)
  signal.throwIfAborted()
  let preparing = false
  // VERIFIED: The runtime downloads the weights itself, so only HTTPS and the pinned revision vouch for them.
  const model = await loader
    .load(MODEL.id, {
      file: MODEL.file,
      revision: MODEL.revision,
      maxLength: MODEL.context,
      signal,
      cacheName,
      cache: Boolean(cache),
      fetch: (address, init) => fetch(mirrored(address), init),
      onProgress(event) {
        signal.throwIfAborted()
        if (event.kind === "tensors") preparing = true
        if (event.status !== "ready") onProgress(event)
      },
    })
    .catch(async (error) => {
      // The runtime stores GGUF bytes before parsing the file and tokenizer.
      if (
        !signal.aborted &&
        !preparing &&
        /gguf|tokenizer|short read|truncated|offset|unexpected end|length mismatch/i.test(String(error))
      )
        await clearLfmCache().catch(() => {})
      throw error
    })
  let disposed = false
  function dispose() {
    if (disposed) return
    disposed = true
    model.dispose()
  }
  try {
    signal.throwIfAborted()
    if (!model.deviceInfo().isFallbackAdapter) {
      onProgress({ status: "warmup", message: "Warming up kernels" })
      await model.warmup()
      signal.throwIfAborted()
    }
    void model.runtime.host.device.lost.then((info) => {
      if (disposed) return
      dispose()
      onDeviceLost(info.message || "WebGPU device lost. Reload the model.")
    })
    onProgress({ status: "ready", message: "Ready", fraction: 1 })
    return {
      generate: (messages, options) => model.generate(messages, options),
      encodePrompt: (messages) => model.encodePrompt(messages),
      reset: () => model.reset(),
      dispose,
    }
  } catch (error) {
    dispose()
    throw error
  }
}

export async function cachedLfm({ cache, weights } = chatModels[0]) {
  try {
    // Opening a cache would create it.
    return !!(await caches.match(weights, { cacheName: cache }))
  } catch {
    return false
  }
}
