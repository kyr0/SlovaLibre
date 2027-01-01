import { course } from "../courses/chosen"
import type { Phrase } from "./scene"
import { target, tokens, wordId } from "./token"

/** Words of the dialogues that are not among the ones to learn with them. */
export const additions: Phrase[] = []
/** The signs of the alphabet words that no card shows. */
export const letterCues = new Map<string, string>()
/** The sign for the picture of each card, and three for each scene. */
export const cues = new Map<string, string>()
export const sceneCues = new Map<string, string[]>()

function rows(text: string, width: number) {
  return text
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((row) => {
      const values = row.split("|").map((x) => x.trim())
      if (values.length !== width || values.some((x) => !x)) throw Error("Incomplete vocabulary row " + row)
      return values
    })
}
for (const { entries, pictures = "", scenes = "" } of course.lexicon) {
  for (const [text, image] of rows(entries, 2)) {
    const word = target.headword(text)
    const id = wordId(word)
    if (tokens(word)[0] !== target.plain(word) || cues.has(id)) throw Error("Invalid or repeated word " + text)
    additions.push({ id, text, mood: "neutral" })
    cues.set(id, image)
  }
  for (const [id, image] of rows(pictures, 2)) {
    if (cues.has(id)) throw Error("Repeated picture " + id)
    cues.set(id, image)
  }
  for (const [id, ...props] of rows(scenes, 4)) {
    if (sceneCues.has(id)) throw Error("Repeated scene " + id)
    sceneCues.set(id, props)
  }
}

/** The file in public/pictures/ that shows a sign of a course without drawings of its own. */
export const signFile = (sign: string) => "sign-" + Array.from(sign.replaceAll("\ufe0f", ""), (char) => char.codePointAt(0)!.toString(16)).join("-")
/** The name of the picture of a card. A word to learn with a dialogue shows the same in every course, unless its course has another sign for it. */
export function pictureFile(id: string) {
  const sign = course.ownPictures ? undefined : (cues.get(id) ?? letterCues.get(id))
  return sign ? signFile(sign) : id
}
