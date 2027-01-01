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

type Practice = HTMLElement & { api: { getState(): { name: string; config: { answers: Record<string, string> } }; setState(name: string, config: object): void } }
/**
 * The same sheet can be open in two windows, such as the app and the workbook. Each one stores all of its answers, so an old copy
 * would overwrite what the learner wrote in the other window. New answers therefore go to every open copy at once.
 */
export function followAnswers() {
  window.addEventListener("storage", ({ key, newValue }) => {
    const sheet = key && newValue && document.querySelector<Practice>(`.ws-practice[data-persist-key="${CSS.escape(key)}"]`)
    if (!sheet) return
    const { answers } = JSON.parse(newValue).value.config
    const { name, config } = sheet.api.getState()
    // Both windows store what they show. Without this line they would answer each other forever.
    if (JSON.stringify(Object.entries(answers).sort()) === JSON.stringify(Object.entries(config.answers).sort())) return
    sheet.api.setState(name === "solution" ? name : "default", { answers })
    sheet.dispatchEvent(new CustomEvent("ws-practice-change", { bubbles: true }))
  })
}
/** Whether the browser still has room for an answer. The component keeps quiet if not. */
export const isKept = (sheet: HTMLElement, answer: string) => !answer || !!localStorage.getItem(sheet.dataset.persistKey!)?.includes(JSON.stringify(answer))
