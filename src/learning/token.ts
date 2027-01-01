import { course } from "../courses/chosen"

export const { target } = course
/** The words of a text in lower case. A word with a hyphen stays whole. */
export const tokens = (text: string) => target.split(text.toLowerCase()).filter((_, i) => i % 2)
/** Names of cards. They do not depend on the order of the lessons or on changes in a dialogue. */
export const { wordId } = target

const parts = (text: string): string[] => target.loose(text).match(/[\p{L}\d]+/gu) ?? []
/** The words of a spoken text with every number in digits, as recognizers write them. */
export const spokenForm = (text: string) => target.inDigits(parts(text))

/** Preserve word boundaries when comparing speech. Recognizers often omit ё and hyphens and write numbers as digits. */
export function speechMatches(transcript: string, text: string, context?: string) {
  const norm = (text: string) => (/\d/.test(transcript) ? spokenForm(text) : parts(text)).join(" ")
  const heard = norm(transcript)
  return heard !== "" && (heard === norm(text) || (context !== undefined && heard === norm(context)))
}
