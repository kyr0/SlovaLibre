import { modelCache } from "../avatar/files"
import { forgetSilero, sileroUrl, SILERO } from "../voice/silero"
import { extraBytes, stopTranslator, translators } from "./bergamot"
import { allBytes, loadFiles, missingBytes, removeFiles } from "./kartoffel/files"
import { detector, forgetDetector, lidPack, type Language } from "./language"
import { chatModels, clearLfmCache } from "./lfm"
import { arrive, speechLibrary, voiceOf } from "./speech"

type Report = (fraction: number) => void
/** `bytes` is the size of the whole model, `missing` what a download still has to fetch. */
export type Status = { ready: boolean; bytes: number; missing: number }
const status = (bytes: number, missing: number): Status => ({ ready: !missing, bytes, missing })
export type Pack = {
  id: string
  /** MT loads with the chat model, and only in a browser without a translator. */
  kind: "VAD" | "ASR" | "TTS" | "MT"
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

/** `languages` are those that one model file understands. */
const asr = (...languages: Language[]): Pack => {
  const [language] = languages
  return {
    id: "asr-" + language,
    kind: "ASR",
    name: "TinyASR",
    languages,
    async status() {
      const api = await recognition()
      const { bytes } = api.packFor(language)
      return status(bytes, (await api.hasPack(language)) ? 0 : bytes)
    },
    remove: async () => (await recognition()).removePack(language),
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
        await worker.prepare(language)
      } finally {
        signal.removeEventListener("abort", cancel)
        worker.dispose()
      }
    },
  }
}

// The teacher reads one role and the other voice reads the learner's, so both belong to the download.
const cast = ["f", "m"] as const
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
    return status(allBytes, await missingBytes())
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
      if (!wanted.length) throw new Error("No voice for " + language)
      // Two Russian voices share everything except their own graph.
      const together = (sizes: number[]) => Math.max(0, ...sizes) + Math.max(0, sizes.length - 1) * vanyaVoiceBytes
      return status(together(wanted.map((e) => e.bytes)), together(wanted.filter((e) => !e.ready).map((e) => e.missingBytes)))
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

/** Speech waits for a voice that is on its way. */
const voice = (pack: Pack): Pack => ({
  ...pack,
  download: (signal, report) =>
    arrive(pack.languages[0], (tell) =>
      pack.download(signal, (fraction) => {
        report(fraction)
        tell(fraction)
      }),
    ),
})

const translator = (language: Language): Pack => {
  const store = translators[language]!
  return {
    id: "mt-" + language,
    kind: "MT",
    name: "Bergamot",
    languages: [language],
    status: async () => status(store.bytes, await store.missing()),
    download: async (signal, report) => void (await store.load((loaded, total) => report(loaded / total), signal)),
    async remove() {
      // In use it would survive in memory and look downloaded.
      stopTranslator()
      await store.remove()
    },
  }
}

/** Everything lessons, cards and voice chat need besides the chat model itself, and which language each model speaks. */
export const packs: Pack[] = [
  {
    id: "vad",
    kind: "VAD",
    name: "Silero",
    languages: [],
    async status() {
      const found = await Promise.all([has(SILERO.cache, SILERO.url), has(lidPack.cache, lidPack.url)])
      const bytes = 2_405_476
      return status(bytes, found.every(Boolean) ? 0 : bytes)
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
  // English and German are for quick translations.
  asr("ru", "en"),
  asr("de"),
  voice(tts("ru", "Tiny Vanya")),
  voice(german),
  voice(tts("en", "Kitten TTS")),
  translator("ru"),
]
/** Packs for speech. Every view uses them, so they load without the chat. */
export const speechPacks = packs.filter((p) => p.kind !== "MT")
/** What to list: the translator only where the chat uses it or while it takes up space. */
export const inList = (pack: Pack, found?: Status) => pack.kind !== "MT" || !!extraBytes || (!!found && found.missing < found.bytes)

/** Remove every downloaded model, the chat models and the 3D models of the tutors included. */
export async function clearPacks() {
  const lib = await speechLibrary()
  const worker = new lib.BrowserTTS()
  try {
    await Promise.all([
      worker.clearCache(),
      caches.delete(modelCache),
      ...packs.map((p) => p.remove()),
      ...chatModels.map((model) => clearLfmCache(model)),
    ])
  } finally {
    worker.dispose()
  }
}
