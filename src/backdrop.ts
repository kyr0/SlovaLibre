import { course } from "./courses/chosen"
import { sceneries } from "./sceneries"

/** Any other name than the one shown before. */
export function another(names: string[], before: string | null, random = Math.random) {
  const rest = names.filter((name) => name !== before)
  return rest[Math.floor(random() * rest.length)]!
}
/** Show a scenery behind the page and fade to another one twice a minute. It remembers the last one, so a reload brings a new one too. */
export function startBackdrop(area: HTMLElement) {
  const still = matchMedia("(prefers-reduced-motion: reduce)")
  const change = async () => {
    const name = another(sceneries[course.language], localStorage.getItem("volna:scenery"))
    const next = new Image()
    next.src = `scenery/${name}.svg`
    // Without a connection the scenery before stays.
    if (!(await next.decode().then(() => true, () => false))) return
    localStorage.setItem("volna:scenery", name)
    const before = [...area.children]
    area.append(next)
    if (!before.length) return
    // The pictures are partly transparent, so the old one would shine through until it is gone.
    const fade = { duration: 2500, easing: "ease-in-out", fill: "both" } as const
    next.animate({ opacity: 0, offset: 0 }, fade)
    for (const old of before) void old.animate({ opacity: 0 }, fade).finished.then(() => old.remove())
  }
  void change()
  // Nobody sees a change in a hidden tab, and whoever wants less motion keeps one scenery until the next visit.
  setInterval(() => !document.hidden && !still.matches && void change(), 30_000)
}
