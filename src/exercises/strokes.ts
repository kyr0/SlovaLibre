/** Print letters as pen strokes, to draw over. The course of each script has a table with them. */
export type Strokes = { path: string; box: number[] }
const small = 0.64
/** Move and scale a path. Every command has absolute points only. */
const moved = (path: string, dx: number, scale: number) => {
  let across = false
  return path.replace(/-?\d+(?:\.\d+)?/g, (n) => {
    across = !across
    return String(Math.round((across ? dx + Number(n) * scale : 100 + (Number(n) - 100) * scale) * 10) / 10)
  })
}
/**
 * A line per letter in the table: its width and its path with absolute M, L and C. The capital line is at 0, small letters start at 36,
 * both stand on 100. A small letter without a line of its own is scaled down from its capital.
 */
export function pen(table: string) {
  const letters = new Map(
    table
      .trim()
      .split("\n")
      .map((row) => {
        const [letter, width, path] = row.split(/ (.+?) (.+)/)
        return [letter, { width: Number(width), path }] as const
      }),
  )
  /** The strokes of a text in one drawing, with a number where each stroke begins. */
  return (text: string): Strokes => {
    const gap = 20
    let x = 0
    let path = ""
    for (const char of text) {
      if (char === " ") {
        x += 44
        continue
      }
      const own = letters.get(char)
      const { width, path: shape } = own ?? letters.get(char.toUpperCase())!
      const scale = own ? 1 : small
      path += moved(shape, x, scale)
      x += width * scale + gap
    }
    return { path, box: [-14, -34, x - gap + 28, 176] }
  }
}
