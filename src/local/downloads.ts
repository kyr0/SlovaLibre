import { packs, speechPacks, clearPacks, type Pack } from "./packs"
import { cachedLfm, chatModels, clearLfmCache } from "./lfm"
import { checkCache, unloadModel } from "./chat"
import { coolVoices } from "./speech"
import { course } from "../courses/chosen"
import { language, t } from "../i18n"
import { notify, refreshPacks, s } from "../ui"

let owner: AbortController | undefined
let check = 0

export async function checkPacks() {
  const turn = ++check
  const found = await Promise.all(
    packs.map(async (p) => [p.id, await p.status().catch(() => undefined)] as const),
  )
  const llms = await Promise.all(chatModels.map(async (m) => ((await cachedLfm(m)) ? [m] : [])))
  if (turn !== check) return
  s.llms = llms.flat()
  s.packs = Object.fromEntries(found.flatMap(([id, status]) => (status ? [[id, status]] : [])))
  refreshPacks()
}

/** One at a time: each step holds a whole model in memory while it verifies the bytes. True if everything arrived. */
async function load(wanted: () => Pack[]) {
  if (owner) return false
  const { signal } = (owner = new AbortController())
  const tried = new Set<Pack>()
  s.packError = false
  try {
    // The learner may change the language in the meantime, so ask again after each model.
    for (;;) {
      const pack = wanted().find((p) => !tried.has(p) && !s.packs[p.id]?.ready)
      if (!pack) return true
      tried.add(pack)
      s.packLoading = { id: pack.id, fraction: 0 }
      refreshPacks()
      await pack.download(signal, (fraction) => {
        if (signal.aborted || s.packLoading?.id !== pack.id) return
        s.packLoading.fraction = fraction
        refreshPacks()
      })
      signal.throwIfAborted()
      await checkPacks()
    }
  } catch {
    s.packError = !signal.aborted
    return false
  } finally {
    owner = undefined
    s.packLoading = undefined
    await checkPacks()
  }
}

/** For the buttons in the settings. */
export async function downloadPacks(id?: string) {
  const all = await load(() => speechPacks.filter((p) => !id || p.id === id))
  if (all && speechPacks.every((p) => s.packs[p.id]?.ready))
    notify(t("Speech models ready. Everything runs on this device."))
}
const rank = { TTS: 0, VAD: 1, ASR: 2, MT: 3 }
/** What the app needs to read aloud and to listen, in the language of the course and in the learner's own. Every view reads aloud, so voices come first. */
const needed = () =>
  speechPacks.filter(({ languages }) => !languages.length || languages.includes(course.language) || languages.includes(language())).sort((a, b) => rank[a.kind] - rank[b.kind])
/** These models load by themselves, at the start and after a change of the language. A failed one loads again as soon as it is used. */
export const loadNeeded = () => load(needed)

export function cancelPacks() {
  owner?.abort()
}

/** Remove one model, or all of them. */
export async function removePacks(id?: string) {
  if (owner) return
  for (const [key, status] of Object.entries(s.packs)) if (!id || key === id) s.packs[key] = { ...status, ready: false }
  await coolVoices()
  const llm = chatModels.find((m) => m.id === id)
  // A model in use would survive in memory and look downloaded.
  if (!id || llm === chatModels[0]) unloadModel()
  if (llm) await clearLfmCache(llm)
  else await (id ? packs.find((p) => p.id === id)?.remove() : clearPacks())
  s.modelCached = await cachedLfm()
  await Promise.all([checkPacks(), checkCache()])
}
