import { course } from "../courses/chosen"
import type { Language } from "../languages"
import { fileStore, type FileStore } from "./files"

/**
 * The translator of Firefox, for browsers that have none of their own. It stands between the chat model and the learner.
 * Mozilla's server does not let other sites read the models. This copy holds the same files, which the checksums prove.
 */
const base = "https://huggingface.co/midudev/firefox-translations/resolve/6f6acd72c26975a06a8e61b72d1fbacbd184c23f/"
/** Into the language of the course and back: the network, a list of likely words for each word, and the vocabulary. */
type Part = `${"to" | "from"}${"Model" | "Words" | "Vocabulary"}`
/**
 * Only courses whose language the chat model does not speak. VERIFIED: From the same English sentences these models made
 * 2 wrong ones of 36 in Russian, but 6 in German, where the chat model does as well without a translator.
 */
export const translators: Partial<Record<Language, FileStore<Part>>> = {
  ru: fileStore("bergamot-v1", "Translator", {
    toModel: { url: base + "en-ru/model.enru.intgemm.alphas.bin", bytes: 31_561_787, sha256: "184cb5cda528eeefc0f75f5d0035d787b71d74af135e3c5608d01ae02ecfb920" },
    toWords: { url: base + "en-ru/lex.50.50.enru.s2t.bin", bytes: 2_774_540, sha256: "4d91839726b960e70b6d05c53d0cffd16262832b1c0e1ea99d66f412dcc6a239" },
    toVocabulary: { url: base + "en-ru/vocab.enru.spm", bytes: 904_455, sha256: "56ee63e14e8cb926c394242adc3ed7cc602644c3d33058cff2ce2959d52a6258" },
    fromModel: { url: base + "ru-en/model.ruen.intgemm.alphas.bin", bytes: 31_561_787, sha256: "aa0efa194b3dbd2da129ba0b8db8ef139126cb0914e57072f62061294746f1e2" },
    fromWords: { url: base + "ru-en/lex.50.50.ruen.s2t.bin", bytes: 4_397_908, sha256: "c944e753f298bbdf6506388de7257fb48cbd12c83e2807e2c284fc323771895b" },
    fromVocabulary: { url: base + "ru-en/vocab.ruen.spm", bytes: 952_371, sha256: "de8af5f87e231ee4016cec4bb482e6b584cb1ca34dcb624fc7b8398f25bb35df" },
  }),
}

// VERIFIED: It takes about 600 MB of memory. Whether a phone has that to spare beside the chat model is unknown, and a page that runs out of it closes.
const handheld = globalThis.matchMedia?.("(hover: none) and (pointer: coarse)").matches
const store = "Translator" in globalThis || handheld ? undefined : translators[course.language]
/** What the chat loads besides its model, in bytes. */
export const extraBytes = store?.bytes ?? 0

type Translator = { translate(text: string): Promise<string> }
type Running = { english: Translator; taught: Translator; stop(reason: string): void }
let running: Running | undefined
/** The loaded translator, into English and into the language of the course. */
export const ownTranslator = (): Omit<Running, "stop"> | undefined => running

export function stopTranslator() {
  running?.stop("Translator stopped")
  running = undefined
}

/** Does nothing in a browser with a translator, on a phone, and in a course that needs none. */
export async function startTranslator(report: (fraction: number, stored: boolean) => void, signal: AbortSignal) {
  if (!store || running) return
  const stored = !(await store.missing().catch(() => 1))
  const files = await store.load((loaded, total) => report(loaded / total, stored), signal)
  signal.throwIfAborted()
  const worker = new Worker(new URL("translator/translator-worker.js", document.baseURI))
  const calls = new Map<number, PromiseWithResolvers<any>>()
  let last = 0
  worker.onmessage = ({ data: { id, result, error } }) => {
    const call = calls.get(id)
    calls.delete(id)
    if (error) call?.reject(new Error(error.message))
    else call?.resolve(result)
  }
  // Whoever waits for a sentence has to hear about it, or the chat would hang.
  const stop = (reason: string) => {
    worker.terminate()
    for (const call of calls.values()) call.reject(new Error(reason))
    calls.clear()
  }
  worker.onerror = () => {
    stop("Translator failed")
    if (running?.stop === stop) running = undefined
  }
  const call = (name: string, args: unknown[], give: ArrayBuffer[] = []) => {
    const answer = Promise.withResolvers<any>()
    calls.set(++last, answer)
    worker.postMessage({ id: last, name, args }, give)
    return answer.promise
  }
  const own = course.language
  const add = (from: Language, to: Language, model: ArrayBuffer, shortlist: ArrayBuffer, vocabulary: ArrayBuffer) =>
    call("loadTranslationModel", [{ from, to }, { model, shortlist, vocabs: [vocabulary] }], [model, shortlist, vocabulary])
  const way = (from: Language, to: Language): Translator => ({
    translate: async (text) => (await call("translate", [{ models: [{ from, to }], texts: [{ text, html: false }] }]))[0].target.text,
  })
  try {
    await call("initialize", [{}])
    await add("en", own, files.toModel.buffer, files.toWords.buffer, files.toVocabulary.buffer)
    await add(own, "en", files.fromModel.buffer, files.fromWords.buffer, files.fromVocabulary.buffer)
    signal.throwIfAborted()
  } catch (error) {
    stop("Translator stopped")
    throw error
  }
  running = { english: way(own, "en"), taught: way("en", own), stop }
}
