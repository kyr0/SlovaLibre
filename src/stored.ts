import { course } from "./courses/chosen"
import { isLanguage, type Language } from "./languages"

/**
 * The name under which a course stores something: a value in localStorage or the review of a card. The Russian course came first and
 * keeps its names, so nobody loses their progress. The others get their language in front, such as `de:cafe-l0`.
 */
export const stored = (name: string, language: Language = course.language) => (language === "ru" ? name : `${language}:${name}`)
/** The other way round. */
export function ownerOf(name: string): { language: Language; name: string } {
  const [language] = name.split(":", 1)
  return language !== name && isLanguage(language) ? { language, name: name.slice(language.length + 1) } : { language: "ru", name }
}
