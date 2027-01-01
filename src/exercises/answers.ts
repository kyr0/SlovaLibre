import type { Language } from "../languages"
import { stored } from "../stored"

const prefix = "volna:sheet:"
/** defuss-shadcn keeps the answers of a sheet here, in the app and in the workbook alike. */
export const answersKey = (id: string, language?: Language) => stored(prefix + id, language)
/** What it stored, by sheet. */
export type Answers = Record<string, unknown>

/** Answers from a progress file. The component checks what is inside when it reads them. */
export const parseAnswers = (stored: unknown): Answers =>
  typeof stored === "object" && stored ? Object.fromEntries(Object.entries(stored).filter(([id, value]) => /^[a-z\d]+-\d+$/.test(id) && typeof value === "object" && value)) : {}
export function readAnswers(language?: Language): Answers {
  const answers: Answers = {}
  const start = stored(prefix, language)
  for (const key of Object.keys(localStorage)) {
    if (!key.startsWith(start)) continue
    try {
      answers[key.slice(start.length)] = JSON.parse(localStorage.getItem(key)!)
    } catch {
      // Not written by the component.
    }
  }
  return answers
}
/** Sheets with answers in this browser keep them. */
export function storeAnswers(answers: Answers, language?: Language) {
  const own = readAnswers(language)
  for (const [id, value] of Object.entries(answers)) if (!own[id]) localStorage.setItem(answersKey(id, language), JSON.stringify(value))
}
