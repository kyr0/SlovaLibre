import { course, from } from "../courses/chosen"
import { notes } from "../i18n"
import type { Native } from "../languages"
import { target } from "./token"

const everyday = new Map<Native, Map<string, string>>()
/** Short words that the dictionary explains badly. */
function everydayIn(lang: Native) {
  let found = everyday.get(lang)
  if (!found) {
    found = new Map(notes(lang).everyday.trim().split("\n").flatMap((row) => {
      const [forms, meaning] = row.split("|")
      return forms.split(" ").map((form) => [form, meaning] as const)
    }))
    everyday.set(lang, found)
  }
  return found
}

let forms: Map<string, string> | undefined
let loading: Promise<void> | undefined

/** One line per word: its meaning in each language that explains the course, and all its forms, separated by tabs. */
export function readDictionary(text: string) {
  const map = new Map<string, string>()
  for (const line of text.split("\n")) for (const form of line.slice(line.lastIndexOf("\t") + 1).split(" ")) map.set(form, line)
  return map
}
/** Load the dictionary once. A failed download is tried again on the next request. */
export function loadDictionary() {
  return (loading ??= (async () => {
    const response = await fetch(new URL(`dictionary/${course.language}.dict`, document.baseURI))
    if (!response.ok || !response.body) throw new Error("Dictionary unavailable")
    forms = readDictionary(await new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).text())
  })().catch((error) => {
    loading = undefined
    throw error
  }))
}
export const dictionaryReady = () => !!forms
/** All forms of a word, or undefined if the dictionary does not know it or is not loaded. */
export function formsOf(word: string, source = forms) {
  const line = source?.get(target.loose(word))
  return line?.slice(line.lastIndexOf("\t") + 1).split(" ")
}

/** The meaning of a word in any of its forms, or undefined if it is unknown. */
export function meaning(word: string, lang: Native, source = forms) {
  const key = target.loose(word)
  const known = everydayIn(lang).get(key)
  if (known) return known
  const column = from.indexOf(lang)
  return (column < 0 ? undefined : source?.get(key)?.split("\t")[column]) || undefined
}
