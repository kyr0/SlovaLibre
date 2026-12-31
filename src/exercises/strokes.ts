/**
 * Cyrillic print letters as pen strokes, to draw over. A line per letter: its width and its path with absolute M, L and C.
 * The capital line is at 0, small letters start at 36, both stand on 100. Small letters that look like their capital are
 * scaled down from it.
 */
const table = `
А 70 M0 100L35 0L70 100M14 62L56 62
Б 58 M54 0L0 0L0 100L28 100C66 100 66 44 28 44L0 44
В 58 M0 0L0 100L28 100C66 100 66 47 28 47L0 47M0 0L26 0C56 0 56 47 26 47
Г 50 M50 0L0 0L0 100
Д 84 M0 120L0 94L84 94L84 120M14 94C28 62 28 30 28 0L68 0L68 94
Е 54 M54 0L0 0L0 100L54 100M0 48L46 48
Ё 54 M54 0L0 0L0 100L54 100M0 48L46 48M16 -20L18 -18M36 -20L38 -18
Ж 88 M4 0L42 50L2 100M84 0L46 50L86 100M44 0L44 100
З 56 M2 16C12 -6 54 -4 54 24C54 40 40 47 22 47C44 47 58 56 58 74C58 108 8 108 0 84
И 62 M0 0L0 100L62 0L62 100
Й 62 M0 0L0 100L62 0L62 100M18 -26C22 -10 40 -10 44 -26
К 58 M0 0L0 100M54 0L2 52L58 100
Л 66 M0 100C18 96 22 60 22 0L66 0L66 100
М 78 M0 100L0 0L39 64L78 0L78 100
Н 62 M0 0L0 100M62 0L62 100M0 48L62 48
О 84 M42 0C18 0 0 22 0 50C0 78 18 100 42 100C66 100 84 78 84 50C84 22 66 0 42 0
П 62 M0 100L0 0L62 0L62 100
Р 56 M0 100L0 0L26 0C64 0 64 54 26 54L0 54
С 74 M74 18C64 6 54 0 42 0C18 0 0 22 0 50C0 78 18 100 42 100C54 100 66 94 74 82
Т 68 M0 0L68 0M34 0L34 100
У 66 M0 0L34 64M66 0L30 80C24 96 16 102 4 98
Ф 88 M44 -6L44 106M44 14C-14 14 -14 80 44 80C102 80 102 14 44 14
Х 64 M0 0L64 100M64 0L0 100
Ц 76 M0 0L0 94L76 94L76 120M62 0L62 94
Ч 58 M0 0L0 30C0 58 32 60 58 48M58 0L58 100
Ш 92 M0 0L0 100L92 100L92 0M46 0L46 100
Щ 104 M0 0L0 94L104 94L104 120M46 0L46 94M90 0L90 94
Ъ 76 M0 0L20 0L20 100L46 100C86 100 86 44 46 44L20 44
Ы 80 M0 0L0 100L24 100C60 100 60 44 24 44L0 44M80 0L80 100
Ь 58 M0 0L0 100L28 100C66 100 66 44 28 44L0 44
Э 76 M2 18C12 6 22 0 34 0C58 0 76 22 76 50C76 78 58 100 34 100C22 100 10 94 2 82M26 50L76 50
Ю 112 M0 0L0 100M0 50L30 50M71 0C47 0 30 22 30 50C30 78 47 100 71 100C95 100 112 78 112 50C112 22 95 0 71 0
Я 60 M60 100L60 0L30 0C-10 0 -10 54 30 54L60 54M30 54L0 100
а 52 M52 58C46 42 38 36 26 36C10 36 0 50 0 68C0 86 10 100 26 100C40 100 50 88 52 70M52 36L52 100
б 54 M50 -4C22 4 0 14 0 66C0 88 12 100 28 100C44 100 54 86 54 68C54 50 44 38 28 38C14 38 4 48 0 62
е 54 M2 68L54 68C54 48 44 36 28 36C11 36 0 50 0 68C0 86 12 100 29 100C40 100 48 95 53 87
ё 54 M2 68L54 68C54 48 44 36 28 36C11 36 0 50 0 68C0 86 12 100 29 100C40 100 48 95 53 87M18 14L20 16M38 14L40 16
р 54 M0 36L0 134M0 56C6 42 15 36 27 36C44 36 54 50 54 68C54 86 44 100 27 100C15 100 6 94 0 80
у 56 M0 36L29 96M56 36L26 112C20 128 12 134 0 130
ф 86 M43 0L43 134M43 46C36 38 28 36 22 38C-8 44 -8 92 22 98C28 100 36 98 43 90M43 46C50 38 58 36 64 38C94 44 94 92 64 98C58 100 50 98 43 90
`
const letters = new Map(
  table
    .trim()
    .split("\n")
    .map((row) => {
      const [letter, width, path] = row.split(/ (.+?) (.+)/)
      return [letter, { width: Number(width), path }] as const
    }),
)
const small = 0.64
/** Move and scale a path. Every command has absolute points only. */
const moved = (path: string, dx: number, scale: number) => {
  let across = false
  return path.replace(/-?\d+(?:\.\d+)?/g, (n) => {
    across = !across
    return String(Math.round((across ? dx + Number(n) * scale : 100 + (Number(n) - 100) * scale) * 10) / 10)
  })
}
/** The strokes of a text in one drawing, with a number where each stroke begins. */
export function strokes(text: string) {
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
