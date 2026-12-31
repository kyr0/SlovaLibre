import { morph } from "defuss-morph"

/** Make the content of an area equal to `html`, changing only what differs. Whatever `html` leaves out disappears. */
export const draw = (area: Element, html: string) => void morph(area, html)

/**
 * Change parts of an area by their key or id. Everything else stays, also the attributes that a UI component notes on its
 * own element. draw() would remove them, and the component would start a second time and jump to its first position.
 * An element without content changes only its attributes.
 */
export const patch = (area: Element, html: string) => void morph(area, html, { diff: true })

const views = new Map<string, HTMLElement>()
/**
 * Bring a view to its place. The view before it leaves the page but keeps its elements, so a return changes only what is
 * new. Two views never share elements: buttons would otherwise fade from one meaning to another.
 */
export function place(at: string, name: string) {
  const area = document.getElementById(at)!
  const key = at + " " + name
  let view = views.get(key)
  if (!view) {
    view = document.createElement("div")
    view.className = "view"
    views.set(key, view)
  }
  const opened = view.parentNode !== area
  if (opened) area.replaceChildren(view)
  return { view, opened }
}
