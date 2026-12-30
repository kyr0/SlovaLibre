import type { Locator } from "playwright-core"

/** What the learner said, without the translations under the words. */
export const saidText = (target: Locator) =>
  target.evaluate((e) => {
    const copy = e.cloneNode(true) as HTMLElement
    for (const note of copy.querySelectorAll("rt")) note.remove()
    return copy.textContent
  })
