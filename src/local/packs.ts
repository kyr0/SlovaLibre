import { forgetSilero, sileroUrl, SILERO } from "../voice/silero"
import { loadFiles, missingBytes, removeFiles } from "./kartoffel/files"
import { detector, forgetDetector, lidPack, type Language } from "./language"
import { chatModels, clearLfmCache } from "./lfm"
import { speechLibrary, voiceOf } from "./speech"

type Report = (fraction: number) => void
type Status = { ready: boolean; bytes: number }
export type Pack = {
  id: string
  kind: "VAD" | "ASR" | "TTS"
  name: string
  languages: Language[]
  status(): Promise<Status>
  download(signal: AbortSignal, report: Report): Promise<void>
  remove(): Promise<unknown>
}

const recognition = () =>
  import(new URL("asr/index.js", document.baseURI).href) as Promise<
    typeof import("../../vendor/tinyasr/asr/index")
  >

async function has(name: string, url: string) {
  try {
    // Opening a cache would create it.
    return !!(await caches.match(url, { cacheName: name }))
  } catch {
    return false
  }
}

const asr: Pack = {
  id: "asr-ru",
  kind: "ASR",
  name: "TinyASR",
  languages: ["ru"],
  async status() {
    const api = await recognition()
    // Earlier versions also stored a German model. Nothing uses it any more.
    if (await api.hasPack("de")) await api.removePack("de")
    return { ready: await api.hasPack("ru"), bytes: api.packFor("ru").bytes }
  },
  remove: async () => (await recognition()).removePack("ru"),
  async download(signal, report) {
    const api = await recognition()
    signal.throwIfAborted()
    const worker = new api.TinyASR({
      onProgress: (p) => {
        if (p.phase === "download") report(p.loaded / p.total)
      },
    })
    const cancel = () => worker.dispose()
    signal.addEventListener("abort", cancel, { once: true })
    try {
      await worker.prepare("ru")
    } finally {
      signal.removeEventListener("abort", cancel)
      worker.dispose()
    }
  },
}

// The teacher reads one role and the other voice reads the learner's, so both belong to the download.
const cast = ["anya", "maxim"] as const
const vanyaVoiceBytes = 43_792_080
// VERIFIED: The library clears all its voices or none, but keeps them in one cache by address.
const voiceFiles = {
  ru: /\/tiny-vanya\/|\/espeak-ng-data\//,
  de: /nano_de_int4|voices_de/,
  en: /\/kitten-tts-2-nano\/|\/kitten-tts-2-text\/.*\/en\//,
}
async function removeVoiceFiles(language: Language) {
  for (const name of (await caches.keys()).filter((n) => n.startsWith("browser-tts-"))) {
    const cache = await caches.open(name)
    for (const file of await cache.keys()) if (voiceFiles[language].test(file.url)) await cache.delete(file)
  }
}
const german: Pack = {
  id: "tts-de",
  kind: "TTS",
  name: "Kartoffel TinyVoca",
  languages: ["de"],
  async status() {
    // Earlier versions read German with Kitten TTS. Nothing uses those files any more.
    await removeVoiceFiles("de")
    const bytes = await missingBytes()
    return { ready: !bytes, bytes }
  },
  remove: removeFiles,
  download: async (signal, report) => void (await loadFiles((loaded, total) => report(loaded / total), signal)),
}
const tts = (language: Language, name: string): Pack => ({
  id: "tts-" + language,
  kind: "TTS",
  name,
  languages: [language],
  async status() {
    const lib = await speechLibrary()
    const probe = new lib.BrowserTTS()
    try {
      const { entries } = await probe.cacheInfo()
      // Kitten voices share one pack per language, listed without a voice name.
      const wanted = entries.filter((e) => e.language === language)
      const missing = wanted.filter((e) => !e.ready)
      return {
        ready: wanted.length > 0 && !missing.length,
        // Two Russian voices share everything except their own graph.
        bytes: Math.max(0, ...missing.map((e) => e.missingBytes)) + Math.max(0, missing.length - 1) * vanyaVoiceBytes,
      }
    } finally {
      probe.dispose()
    }
  },
  remove: () => removeVoiceFiles(language),
  async download(signal, report) {
    const lib = await speechLibrary()
    const worker = new lib.BrowserTTS()
    try {
      for (const [i, teacher] of cast.entries())
        await worker.prepare(language, {
          ...voiceOf(lib, teacher, language),
          signal,
          onProgress: (p) => {
            if (p.stage === "loading" && p.total) report((i + p.loaded / p.total) / cast.length)
          },
        })
    } finally {
      worker.dispose()
    }
  },
})

/** Everything lessons, cards and voice chat need besides the chat model itself. */
export const packs: Pack[] = [
  {
    id: "vad",
    kind: "VAD",
    name: "Silero",
    languages: [],
    async status() {
      const found = await Promise.all([has(SILERO.cache, SILERO.url), has(lidPack.cache, lidPack.url)])
      return { ready: found.every(Boolean), bytes: 2_405_476 }
    },
    // The small language detector picks the voice. It is useless on its own, so it ships with the VAD.
    async download(signal) {
      await Promise.all([sileroUrl(signal), detector()])
    },
    async remove() {
      await Promise.all([caches.delete(SILERO.cache), caches.delete(lidPack.cache)])
      forgetSilero()
      forgetDetector()
    },
  },
  asr,
  tts("ru", "Tiny Vanya"),
  german,
  tts("en", "Kitten TTS"),
]

/** Remove every downloaded model, the chat models included. */
export async function clearPacks() {
  const lib = await speechLibrary()
  const worker = new lib.BrowserTTS()
  try {
    await Promise.all([
      worker.clearCache(),
      ...packs.map((p) => p.remove()),
      ...chatModels.map((model) => clearLfmCache(model)),
    ])
  } finally {
    worker.dispose()
  }
}
