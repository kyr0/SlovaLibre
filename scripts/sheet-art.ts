// Pictures for the tables of numbers, times and prices. They show the amount, the clock and the money themselves.
import type { Sheet, SheetWord } from "../src/learning/sheets"

type Draw = (cue: string, x: number, y: number, size: number) => string
/** What is counted from 0 to 20. */
const things = "🍽️ 🌞 🍒 🍋 🍀 🍓 🐞 🌈 🐙 🎈 🍎 🥕 🥚 🌷 🍪 🐠 🍇 🦋 🍄 ⚽ 🍬".split(" ")
/** Rows without an amount of their own. */
const objects: Record<string, string> = { "Сколько стоит?": "🏷️", "С вас триста пятьдесят рублей.": "🧾", дорого: "💎", дёшево: "🍭", "Можно картой?": "💳" }
export const sheetCues = [...things, ...Object.values(objects)]

/** Digits are paths, because a picture cannot use the fonts of the page. Each fills 20 × 30. */
const glyphs: Record<string, string> = {
  0: "M10 1C3 1 1 8 1 15S3 29 10 29 19 22 19 15 17 1 10 1Z",
  1: "M4 7 12 1V29",
  2: "M2 9C2 4 6 1 10 1S18 4 18 9C18 16 5 21 2 29H19",
  3: "M2 4C4 2 7 1 10 1 15 1 18 4 18 8S15 14 9 14C15 14 19 17 19 21.500S15 29 10 29C6 29 3 28 1 25",
  4: "M14 29V1L1 20H19",
  7: "M2 1H18L7 29",
  8: "M10 14C5 14 2 11.500 2 7.500S5 1 10 1 18 3.500 18 7.500 15 14 10 14C4.500 14 1 17 1 21.500S4.500 29 10 29 19 26 19 21.500 15.500 14 10 14",
  5: "M17 1H4L3 13C5 11.500 7 11 10 11 15 11 19 14.500 19 20S15 29 10 29C6 29 3 28 1 25",
  6: "M16 2C8 3 1 10 1 19 1 25 5 29 10 29S19 25 19 20 15 12 10 12 2 15 1 20",
  9: "M4 28C12 27 19 20 19 11 19 5 15 1 10 1S1 5 1 10 5 18 10 18 18 15 19 10",
  "₽": "M6 29V1H12C17 1 19 4.500 19 8.500S17 16 12 16H1M1 22H13",
  "€": "M18 5C16 2 14 1 12 1 6 1 4 8 4 15S6 29 12 29C14 29 16 28 18 25M0 11.500H13M0 18.500H13",
  $: "M17 7C16 4 13 3 10 3 5 3 2 5.500 2 9 2 17 18 13 18 21 18 25 15 27 10 27 6 27 3 26 2 22M10 -1V31",
  "¢": "M17 10C15 7 13 6 10 6 5 6 2 10 2 15S5 24 10 24C13 24 15 23 17 20M10 1V29",
  ",": "M11 27 8 34",
  ".": "M10 28.500V28.600",
  "?": "M2 9C2 4 6 1 10 1S18 4 18 9C18 15 10 14 10 20M10 28.500V28.600",
}
/** Text in digits, centred at x and y. */
function digits(text: string, x: number, y: number, height: number, color: string, weight = 5) {
  const scale = height / 30
  const step = 27
  const left = x - ((text.length * step - 7) * scale) / 2
  return Array.from(text, (char, i) => `<path transform="translate(${(left + i * step * scale).toFixed(1)} ${(y - height / 2).toFixed(1)}) scale(${scale.toFixed(3)})" d="${glyphs[char]}" fill="none" stroke="${color}" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"/>`).join("")
}
const sheetOf = (width: number, height: number, fill = "#fff", opacity = 0.86) =>
  `<rect x="${120 - width / 2}" y="${80 - height / 2}" width="${width}" height="${height}" rx="17" fill="${fill}" opacity="${opacity}"/>`

function counted(n: number, draw: Draw) {
  const columns = n <= 3 ? n : n === 4 ? 2 : n <= 6 ? 3 : n <= 8 ? 4 : n === 9 ? 3 : 5
  const rows = Math.ceil(n / columns)
  const size = Math.min(76, 196 / columns, 130 / rows)
  const items = Array.from({ length: n }, (_, i) => {
    const row = Math.floor(i / columns)
    const inRow = Math.min(columns, n - row * columns)
    const x = 120 + ((i % columns) - inRow / 2) * size
    const y = 80 + (row - rows / 2) * size
    return draw(things[n], x + size * 0.07, y + size * 0.07, size * 0.86)
  })
  return sheetOf(Math.max(100, columns * size + 18), rows * size + 14) + items.join("")
}
const colors = ["#ff7a6b", "#ffb038", "#58b86c", "#3fa9d8", "#8b72f2", "#ec6fa8", "#2fb3a2", "#f0883a", "#5a86e8", "#b868d6"]
/** A rod of ten beads for every ten, and single beads for the rest. */
function rods(n: number) {
  const bead = (x: number, y: number, color: string) =>
    `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.600" fill="${color}"/><circle cx="${(x - 1.7).toFixed(1)}" cy="${(y - 1.9).toFixed(1)}" r="1.500" fill="#fff" opacity=".75"/>`
  const tens = Math.floor(n / 10)
  const columns = tens + (n % 10 ? 1 : 0)
  const x = (column: number) => 120 + (column - (columns - 1) / 2) * 19
  const all = Array.from({ length: columns }, (_, column) =>
    Array.from({ length: column < tens ? 10 : n % 10 }, (_, i) => bead(x(column), 134 - i * 12, colors[column])).join(""),
  )
  return sheetOf(Math.max(70, columns * 19 + 20), 138) + all.join("")
}
/** Ten by ten by ten. */
function cube() {
  const lines = (from: number, to: number, line: (at: number) => string) =>
    Array.from({ length: 11 }, (_, i) => line(from + ((to - from) * i) / 10)).join("")
  return `${sheetOf(152, 138)}<path fill="#5a86e8" d="M66 54H146V134H66Z"/><path fill="#8fb1ff" d="M66 54 94 28H174L146 54Z"/><path fill="#3e63bd" d="M146 54 174 28V108L146 134Z"/>
  <path fill="none" stroke="#fff" stroke-width="1" opacity=".7" d="${lines(66, 146, (x) => `M${x} 54V134M${x} 54l28-26`)}${lines(54, 134, (y) => `M66 ${y}H146l28-26`)}${lines(0, 28, (d) => `M${66 + d} ${(54 - (d * 26) / 28).toFixed(1)}h80M${146 + d} ${(54 - (d * 26) / 28).toFixed(1)}v80`)}"/>`
}
/** A clock face. Without a time it asks for one. */
function dial(word: SheetWord) {
  const [hours, minutes] = word.sign.split(":").map(Number)
  const night = word.sign === "20:00" || word.sign === "0:00"
  const morning = word.sign === "8:00"
  const hand = (turn: number, length: number, width: number, color: string) =>
    `<path transform="rotate(${turn} 120 82)" d="M120 ${82 + 9}V${82 - length}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`
  const ticks = Array.from({ length: 12 }, (_, i) =>
    `<path transform="rotate(${i * 30} 120 82)" d="M120 37v${i % 3 ? 4 : 9}" stroke="#5b4a86" stroke-width="${i % 3 ? 2.5 : 4}" stroke-linecap="round"/>`,
  ).join("")
  const alarm = word.text.startsWith("в ") || word.id.startsWith("clock-at-")
    ? `<path d="M88 127 80 140M152 127l8 13" stroke="#5b4a86" stroke-width="7" stroke-linecap="round"/><circle cx="82" cy="37" r="15" fill="#ffb038"/><circle cx="158" cy="37" r="15" fill="#ffb038"/>`
    : ""
  const sky = night
    ? `<path fill="#ffe69c" d="M207 22a19 19 0 1 0 13 31 23 23 0 0 1-13-31Z"/><path fill="#fff" d="m28 34 2 6 6 2-6 2-2 6-2-6-6-2 6-2ZM48 76l1.500 4 4 1.500-4 1.500-1.500 4-1.500-4-4-1.500 4-1.500ZM214 88l1.500 4 4 1.500-4 1.500-1.500 4-1.500-4-4-1.500 4-1.500Z"/>`
    : morning || word.sign === "12:00"
      ? `<circle cx="206" cy="36" r="15" fill="#ffc83d"/><path stroke="#ffc83d" stroke-width="4" stroke-linecap="round" d="M206 13V9M206 63v-4M183 36h-4M233 36h-4M190 20l-3-3M225 55l-3-3M222 20l3-3M187 55l3-3"/>`
      : ""
  return `${night ? '<rect width="240" height="160" fill="#27305e" opacity=".88"/>' : ""}${sky}${alarm}<circle cx="120" cy="82" r="57" fill="${night ? "#8b72f2" : "#ff7a6b"}"/><circle cx="120" cy="82" r="49" fill="#fffdf6"/>${ticks}${
    word.sign === "?"
      ? digits("?", 120, 82, 44, "#6246ea")
      : hand((hours % 12) * 30 + minutes / 2, 24, 7, "#33305a") + hand(minutes * 6, 37, 4.5, "#6246ea") + '<circle cx="120" cy="82" r="4.500" fill="#ff7a6b"/>'
  }`
}
const notes: Record<string, [string, string]> = {
  50: ["#6f9fd2", "#dcebfa"], 100: ["#c98a5a", "#fbe9d6"], 200: ["#58a877", "#dcf3e2"], 500: ["#9a76c4", "#eee3fa"],
  1000: ["#3f9f97", "#d8f2ee"], 2000: ["#4f78c8", "#dbe6fb"], 5000: ["#d9694f", "#fde2d9"],
}
const abroad: Record<string, Record<string, [string, string]>> = {
  "₽": notes,
  "€": { 5: ["#7d8797", "#e9edf2"], 10: ["#c8574f", "#fbe0dc"], 20: ["#4f78c8", "#dbe6fb"], 50: ["#dd8a35", "#fdebd3"], 100: ["#4c9d63", "#dcf3e2"], 200: ["#b79a2c", "#f8f0cd"], 500: ["#9a76c4", "#eee3fa"] },
  $: { 1: ["#5d8f6b", "#e6f1e4"], 5: ["#8776b4", "#ebe6f5"], 10: ["#d08a45", "#fbecd8"], 20: ["#4f9a72", "#def2e4"], 50: ["#bb6678", "#f9e2e6"], 100: ["#3f8f9c", "#daf0f2"] },
}
/** A coin or a bank note in the colour of the real one, freely drawn. An uneven sum stands on a price tag. */
function money(sign: string) {
  const symbol = sign.match(/[₽€$¢]/)![0]
  const amount = sign.replace(/[^\d.,]/g, "")
  if (/[.,]/.test(amount))
    return `<g transform="rotate(-5 120 80)"><path fill="#f0883a" d="M${amount.length > 4 ? 22 : 34} 80 58 42H212q8 0 8 8v60q0 8-8 8H58Z"/><path fill="#fff6e6" d="M${amount.length > 4 ? 32 : 44} 80 62 49H206q7 0 7 7v48q0 7-7 7H62Z"/><circle cx="62" cy="80" r="6.500" fill="#f0883a"/>${digits(symbol === "$" ? symbol + amount : amount + symbol, 141, 80, 33, "#7a3c10", 5.5)}</g>`
  const coin = symbol === "₽" ? Number(amount) <= 10 : symbol === "€" ? Number(amount) <= 2 : symbol === "¢"
  if (coin) {
    const gold = symbol === "₽" ? amount === "10" : symbol === "€" ? amount === "2" : /^[125]0?$/.test(amount) && amount !== "25"
    const [rim, face, ink] = gold ? ["#d59a25", "#ffd76a", "#8a5a0c"] : ["#9aa3b5", "#e6eaf2", "#59617a"]
    return `<circle cx="120" cy="82" r="57" fill="${rim}"/><circle cx="120" cy="79" r="55" fill="${face}"/><circle cx="120" cy="79" r="47" fill="none" stroke="${rim}" stroke-width="2.500" stroke-dasharray="1 5.200" stroke-linecap="round"/>${amount.length > 1 ? digits(amount, 109, 79, 36, ink, 6) + digits(symbol, 147, 85, 21, ink, 5) : digits(amount, 108, 79, 44, ink, 6) + digits(symbol, 138, 86, 24, ink, 5)}`
  }
  const [ink, paper] = abroad[symbol][amount]
  const wave = (y: number) => `M30 ${y}q15-9 30 0t30 0 30 0 30 0 30 0 30 0`
  return `<g transform="rotate(-5 120 80)"><rect x="25" y="36" width="190" height="92" rx="9" fill="${ink}"/><rect x="31" y="42" width="178" height="80" rx="5" fill="${paper}"/>
  <path fill="none" stroke="${ink}" stroke-width="1.500" opacity=".28" d="${[54, 64, 74, 84, 94, 104, 114].map(wave).join("")}"/><circle cx="182" cy="82" r="23" fill="${ink}" opacity=".9"/>${digits(symbol, 182, 82, 26, paper, 5)}<rect x="37" y="58" width="${amount.length * 27 + 12}" height="48" rx="9" fill="${paper}"/>${digits(amount, 43 + (amount.length * 27) / 2, 82, amount.length > 3 ? 30 : 33, ink, 5.500)}</g>`
}
/** The middle of a card, and whether it is drawn without Twemoji. */
function art(sheet: string, word: SheetWord, draw: Draw): [string, boolean] {
  if (sheet === "clock") return [dial(word), true]
  const object = objects[word.text]
  if (object) return [draw(object, 65, 21, 110), false]
  if (sheet === "prices") return [money(word.sign), true]
  const n = Number(word.sign)
  if (!n) return [draw(things[0], 65, 21, 110), false]
  if (n <= 20) return [counted(n, draw), false]
  return [n === 1000 ? cube() : rods(n), true]
}
export const sheetArt = (sheets: Sheet[], draw: Draw) => sheets.flatMap(({ id, words }) => words.map((word) => [word.id, ...art(id, word, draw)] as const))
