import { packs, clearPacks } from "./packs"
import { cachedLfm, chatModels, clearLfmCache } from "./lfm"
import { checkCache, unloadModel } from "./chat"
import { notify, refreshPacks, s, t } from "../ui"

let owner: AbortController | undefined
let check = 0

/** Downloaded speech models serve lessons, cards and chat. A later choice in Settings still wins. */
function useDevice() {
  s.audio = "device"
  s.input = "device"
  localStorage.setItem("volna:audio", s.audio)
  localStorage.setItem("volna:input", s.input)
  localStorage.setItem("volna:packs", "yes")
  for (const [id, value] of [
    ["audio", s.audio],
    ["speech-input", s.input],
  ]) {
    const field = document.getElementById(id) as HTMLSelectElement | null
    if (field) field.value = value
  }
}

export async function checkPacks() {
  const turn = ++check
  const found = await Promise.all(
    packs.map(async (p) => [p.id, await p.status().catch(() => undefined)] as const),
  )
  const llms = await Promise.all(chatModels.map(async (m) => ((await cachedLfm(m)) ? [m] : [])))
  if (turn !== check) return
  s.llms = llms.flat()
  s.packs = Object.fromEntries(found.flatMap(([id, status]) => (status ? [[id, status]] : [])))
  if (packs.every((p) => s.packs[p.id]?.ready) && localStorage.getItem("volna:packs") !== "yes") useDevice()
  refreshPacks()
}

/** One at a time: each step holds a whole model in memory while it verifies the bytes. */
export async function downloadPacks(id?: string) {
  if (owner) return
  const { signal } = (owner = new AbortController())
  s.packError = false
  try {
    for (const pack of packs) {
      if (id ? pack.id !== id : s.packs[pack.id]?.ready) continue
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
    if (packs.every((p) => s.packs[p.id]?.ready)) {
      useDevice()
      notify(t("Speech models ready. Everything runs on this device.", "Sprachmodelle bereit. Alles läuft auf diesem Gerät."))
    }
  } catch {
    s.packError = !signal.aborted
  } finally {
    owner = undefined
    s.packLoading = undefined
    await checkPacks()
  }
}

export function cancelPacks() {
  owner?.abort()
}

/** Remove one model, or all of them. */
export async function removePacks(id?: string) {
  if (owner) return
  const llm = chatModels.find((m) => m.id === id)
  // A model in use would survive in memory and look downloaded.
  if (!id || llm === chatModels[0]) unloadModel()
  if (llm) await clearLfmCache(llm)
  else {
    await (id ? packs.find((p) => p.id === id)?.remove() : clearPacks())
    localStorage.removeItem("volna:packs")
  }
  s.modelCached = await cachedLfm()
  await Promise.all([checkPacks(), checkCache()])
}
