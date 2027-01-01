import type { Language } from "../languages"

export type Gender = "m" | "f"
/** Who says a line to whom. `parent` is the one that a child speaks to. */
export type Cast = { self: Gender; other: Gender; parent?: "mom" | "dad" }
/** The dialogues in one language, as their file has them. */
export type Script = {
  topics: Record<string, string>
  scenes: string
  phrases: Record<string, string>
  forms: Record<string, readonly [who: "s" | "a", man: string, woman: string]>
  parents: readonly (readonly [dad: string, mom: string])[]
}
export type Lines = Omit<Script, "scenes"> & {
  /** Titles of the dialogues. */
  titles: Map<string, string>
  /** All sentences by name, such as `cafe-l0`. */
  texts: Map<string, string>
}

function read({ scenes, ...rest }: Script): Lines {
  const titles = new Map<string, string>()
  const texts = new Map(Object.entries(rest.phrases))
  for (const block of scenes.trim().split("\n\n")) {
    const [head, ...lines] = block.split("\n")
    const [id, title] = head.split(" | ")
    if (!title || titles.has(id) || lines.length !== 6 || lines.some((line) => !line.trim())) throw Error("Expected a title and six lines in " + id)
    titles.set(id, title)
    for (const [i, line] of lines.entries()) texts.set(`${id}-l${i}`, line)
  }
  return { ...rest, titles, texts }
}

const files: Record<Language, () => Promise<{ default: Script }>> = {
  en: () => import("./en"),
  de: () => import("./de"),
  ru: () => import("./ru"),
}
const loaded = new Map<Language, Promise<Lines>>()
/** The dialogues in this language. Each file loads once. */
export function linesIn(language: Language) {
  let lines = loaded.get(language)
  if (!lines) {
    lines = files[language]().then((file) => read(file.default))
    // A failed download is tried again on the next request.
    lines.catch(() => loaded.delete(language))
    loaded.set(language, lines)
  }
  return lines
}

/** The same lines with those that a course says differently. */
export function changed(lines: Lines, changes: Record<string, Record<Language, string>> | undefined, language: Language): Lines {
  if (!changes) return lines
  const [titles, texts] = [new Map(lines.titles), new Map(lines.texts)]
  for (const [id, said] of Object.entries(changes)) {
    const place = [titles, texts].find((map) => map.has(id))
    if (!place) throw Error("No such line: " + id)
    place.set(id, said[language])
  }
  return { ...lines, titles, texts }
}

const whole = (word: string) => new RegExp(`(?<!\\p{L})${word}(?!\\p{L})`, "u")
/** The line as these two people say it. It is written for one of them and changes only where the language asks for it. */
export function recast({ forms, parents }: Pick<Lines, "forms" | "parents">, id: string, text: string, { self, other, parent }: Cast) {
  const form = forms[id]
  if (form) {
    const [who, man, woman] = form
    const [from, to] = (who === "s" ? self : other) === "f" ? [man, woman] : [woman, man]
    text = text.replace(whole(from), to)
  }
  for (const [dad, mom] of parent ? parents : []) {
    const [from, to] = parent === "mom" ? [dad, mom] : [mom, dad]
    if (text.startsWith(from + ",")) return to + text.slice(from.length)
  }
  return text
}
