const wait = 200
const length = 700
/** The number between two scores after so many milliseconds: fast at first, slow at the end. */
export function climb(from: number, to: number, ms: number) {
  const part = Math.min(1, Math.max(0, (ms - wait) / length))
  return from + Math.round((to - from) * (1 - (1 - part) ** 2))
}

/** What each counter shows at the moment. */
const shown = new Map<string, number>()
let running: { key: string; to: number } | undefined
let glows = 0
let since = -Infinity
const aura = 1500
/** Let the counter glow for a moment. The number changes each time, because a style only starts again with another value. */
export function shine() {
  if (performance.now() - since < 100) return
  glows++
  since = performance.now()
}
export const glow = () => (performance.now() - since < aura ? `data-glow="${glows % 2}"` : "")

/** For the praise, while the header still shows the old number: it rolls to the new one. On a phone the header is often out of sight. */
export function rolling(key: string, points: number, show: (value: number) => string) {
  const before = shown.get(key) ?? points
  return before < points ? `<b class="roll"><i>${show(before)}</i><i>${show(points)}</i></b>` : `<b>${show(points)}</b>`
}

/**
 * The goal counter in the page header as the learner sees it. New points wait for the end of the praise, which covers the panel
 * and takes the eye. Then the number counts up and glows. `key` names the counter, for example a view at one level.
 */
export function goal(key: string, points: number, praising: boolean, show: (value: number) => string) {
  const before = shown.get(key)
  if (before === undefined || points < before || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (running?.key === key) running = undefined
    shown.set(key, points)
  } else if (points > before && !praising && !(running?.key === key && running.to === points)) {
    const mine = (running = { key, to: points })
    const start = performance.now()
    shine()
    const step = () => {
      if (running !== mine) return
      const value = climb(before, points, performance.now() - start)
      shown.set(key, value)
      const number = document.querySelector(`.highscore[data-goal="${key}"] strong`)
      if (number) number.textContent = show(value)
      if (value < points) requestAnimationFrame(step)
      else running = undefined
    }
    requestAnimationFrame(step)
  }
  return show(shown.get(key)!)
}
