/** The parts of the sceneries behind the page: buildings, landscape, plants, animals and things. Every part stands on y = 0 and grows upwards. */

export const W = 2400
export const H = 1500

/** Same numbers on every run, so an unchanged scenery stays byte for byte the same. */
export function dice(seed: string) {
  let a = [...seed].reduce((sum, c) => Math.imul(sum ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0
  return (from = 0, to = 1) => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return from + (((t ^ (t >>> 14)) >>> 0) / 4294967296) * (to - from)
  }
}
export type Dice = ReturnType<typeof dice>

const n = (v: number) => String(Math.round(v * 10) / 10)
/** A template for paths that rounds every number. */
export const d = (parts: TemplateStringsArray, ...values: number[]) => parts.reduce((all, part, i) => all + n(values[i - 1]!) + part)
export const path = (shape: string, fill: string, more = "") => `<path fill="${fill}" d="${shape}"${more && " " + more}/>`
export const line = (shape: string, color: string, width: number, more = "") =>
  `<path fill="none" stroke="${color}" stroke-width="${n(width)}" stroke-linecap="round" stroke-linejoin="round" d="${shape}"${more && " " + more}/>`
export const box = (x: number, y: number, w: number, h: number, fill: string, r = 0, more = "") =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}"${r ? ` rx="${n(r)}"` : ""}${more && " " + more}/>`
export const oval = (x: number, y: number, rx: number, ry: number, fill: string, more = "") =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${more && " " + more}/>`
export const at = (x: number, y: number, size: number, body: string, flip = false) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${flip ? -size : size} ${size})">${body}</g>`
export const faded = (opacity: number, body: string) => `<g opacity="${opacity}">${body}</g>`
export const times = (count: number, make: (i: number) => string) => Array.from({ length: count }, (_, i) => make(i)).join("")
export const dark = (body: string, opacity = 0.13) => `<g fill="#1a1440" opacity="${opacity}">${body}</g>`

let defs: string[] = []
/** The gradients and clips that the parts asked for since the last call. */
export function takeDefs() {
  const all = defs.join("")
  defs = []
  return all
}
const define = (tag: string, attributes: string, body: string) => {
  const id = "d" + defs.length
  defs.push(`<${tag} id="${id}"${attributes && " " + attributes}>${body}</${tag}>`)
  return id
}
export const fade = (stops: [number, string, number?][], across = false) =>
  `url(#${define("linearGradient", across ? "" : 'x2="0" y2="1"', stops.map(([at, color, alpha]) => `<stop offset="${at}" stop-color="${color}"${alpha === undefined ? "" : ` stop-opacity="${alpha}"`}/>`).join(""))})`
export const shine = (color: string, alpha = 1) =>
  `url(#${define("radialGradient", "", `<stop stop-color="${color}" stop-opacity="${alpha}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/>`)})`
export const clipped = (shape: string, body: string) => `<g clip-path="url(#${define("clipPath", "", `<path d="${shape}"/>`)})">${body}</g>`

// ---- Sky

export const sun = (x: number, y: number, r: number, color = "#fff3c4") => oval(x, y, r * 3.4, r * 3.4, shine(color, 0.75)) + oval(x, y, r, r, color)
export const moon = (x: number, y: number, r: number) =>
  oval(x, y, r * 3, r * 3, shine("#fffbe6", 0.7)) + oval(x, y, r, r, "#fffbea") + faded(0.35, oval(x - r * 0.3, y - r * 0.2, r * 0.2, r * 0.17, "#cfc9a8") + oval(x + r * 0.3, y + r * 0.3, r * 0.26, r * 0.22, "#cfc9a8") + oval(x + r * 0.2, y - r * 0.45, r * 0.13, r * 0.11, "#cfc9a8"))
export const cloud = (x: number, y: number, size: number, color = "#fff", opacity = 0.75) =>
  faded(opacity, at(x, y, size, path("M-190 0C-215-42-160-72-128-56C-120-112-44-128-14-84C20-138 112-120 112-58C160-76 204-34 182 0Z", color) + path("M-150 0C-110-26-60-14-30-22C30-40 90-24 182 0Z", "#b9c6ea", 'opacity=".28"')))
export const clouds = (roll: Dice, count: number, color = "#fff", low = 520) => times(count, (i) => cloud(((i + roll(0.1, 0.9)) / count) * W, roll(130, low), roll(0.55, 1.25), color, roll(0.45, 0.85)))
export const stars = (roll: Dice, count: number) => faded(0.9, times(count, () => oval(roll(0, W), roll(20, 760), roll(1.6, 4), 0, "#fff").replace(/ry="0"/, 'ry="3"')))
export const birds = (x: number, y: number, count: number, roll: Dice, color = "#4c4a76") =>
  faded(0.55, times(count, (i) => at(x + i * roll(46, 74), y + roll(-46, 46), roll(0.6, 1.1), line("M-26-8Q-12-20 0 0Q12-20 26-8", color, 5))))
export const aurora = (roll: Dice) =>
  times(4, (i) => {
    const y = 330 + i * 70, a = roll(-90, 90), b = roll(-110, 110)
    const ribbon = d`M-50 ${y}C400 ${y - 220 + a} 700 ${y + 170} 1150 ${y - 40}S2000 ${y - 210 + b} 2450 ${y + 40}V${y - 320}C2000 ${y - 560 + b} 1600 ${y - 200} 1150 ${y - 380}S400 ${y - 520 + a} -50 ${y - 300}Z`
    return path(ribbon, fade([[0, i % 2 ? "#b79bff" : "#7fe9d0", 0], [0.65, i % 2 ? "#a98bff" : "#63e6c0", 0.42], [1, "#8ff5d2", 0]]))
  })
export const snowfall = (roll: Dice, count = 130) => faded(0.95, times(count, () => { const r = roll(2, 7); return oval(roll(0, W), roll(0, H), r, r, "#fff", `opacity="${n(roll(4, 10) / 10)}"`) }))
export const meteor = (x: number, y: number) =>
  at(x, y, 1, path("M0 0L-760-330L-720-352L22-26Z", fade([[0, "#fff", 0], [1, "#fff2c8", 0.95]], true)) + path("M4-6L-560-262L10-28Z", fade([[0, "#ffc46b", 0], [1, "#ffb04d", 0.95]], true)) + oval(12, -8, 66, 66, shine("#ffd98a", 0.95)) + oval(12, -8, 22, 20, "#fffbe8"))

// ---- Land and water

/** A soft line of hills. `wave` is the height of the hills, `step` their width. */
export function hills(y: number, wave: number, step: number, color: string, roll: Dice, opacity = 1) {
  let shape = d`M-60 ${H}V${y}`
  for (let x = -60; x < W + 60; x += step) shape += d`Q${x + step / 2} ${y - wave * roll(0.7, 2)} ${x + step} ${y + roll(-wave, wave) * 0.25}`
  return path(shape + `V${H}Z`, color, opacity < 1 ? `opacity="${opacity}"` : "")
}
export const ground = (y: number, bend: number, color: string) => path(d`M-10 ${y}Q600 ${y - bend} 1200 ${y}T2410 ${y - bend * 0.4}V${H}H-10Z`, color)
export function peaks(y: number, list: [x: number, height: number, width: number][], color: string, snow = "#fff", opacity = 1) {
  return faded(opacity, list.map(([x, h, w]) => {
    const t = y - h
    return path(d`M${x - w / 2} ${y}L${x - w * 0.12} ${t + h * 0.17}L${x} ${t}L${x + w * 0.16} ${t + h * 0.24}L${x + w / 2} ${y}Z`, color)
      + dark(path(d`M${x} ${t}L${x + w * 0.16} ${t + h * 0.24}L${x + w / 2} ${y}H${x + w * 0.05}L${x - w * 0.03} ${t + h * 0.45}Z`, "inherit"), 0.14)
      + (snow && path(d`M${x} ${t}L${x - w * 0.12} ${t + h * 0.17}L${x - w * 0.2} ${t + h * 0.37}L${x - w * 0.1} ${t + h * 0.31}L${x - w * 0.03} ${t + h * 0.42}L${x + w * 0.05} ${t + h * 0.3}L${x + w * 0.13} ${t + h * 0.41}L${x + w * 0.21} ${t + h * 0.35}L${x + w * 0.16} ${t + h * 0.24}Z`, snow, 'opacity=".94"'))
  }).join("").replaceAll('fill="inherit"', ""))
}
export const volcano = (x: number, y: number, w: number, h: number, color: string, smoke = true) => {
  const c = w * 0.07
  return (smoke ? faded(0.6, oval(x + 14, y - h - 40, 42, 32, "#fff") + oval(x + 66, y - h - 98, 66, 48, "#fff") + oval(x + 160, y - h - 158, 92, 60, "#fff") + oval(x + 280, y - h - 196, 104, 56, "#fff")) : "")
    + path(d`M${x - w / 2} ${y}Q${x - w * 0.16} ${y - h * 0.36} ${x - c} ${y - h}Q${x} ${y - h + 22} ${x + c} ${y - h}Q${x + w * 0.16} ${y - h * 0.36} ${x + w / 2} ${y}Z`, color)
    + path(d`M${x - c} ${y - h}Q${x} ${y - h + 22} ${x + c} ${y - h}Q${x + w * 0.1} ${y - h * 0.62} ${x + w * 0.17} ${y - h * 0.46}L${x + w * 0.1} ${y - h * 0.52}L${x + w * 0.06} ${y - h * 0.4}L${x} ${y - h * 0.54}L${x - w * 0.05} ${y - h * 0.38}L${x - w * 0.1} ${y - h * 0.52}L${x - w * 0.17} ${y - h * 0.44}Q${x - w * 0.1} ${y - h * 0.62} ${x - c} ${y - h}Z`, "#fff", 'opacity=".95"')
}
export const water = (y: number, h: number, top: string, bottom: string, roll: Dice) =>
  box(0, y, W, h, fade([[0, top], [1, bottom]])) + faded(0.55, times(34, () => { const w = roll(40, 210), x = roll(-50, W), v = y + 12 + roll() ** 1.4 * (h - 20); return box(x, v, w, 3 + (v - y) * 0.02, "#fff", 3, `opacity="${n(roll(3, 9) / 10)}"`) }))
export const ice = (y: number, roll: Dice) =>
  box(0, y, W, H - y, fade([[0, "#d6f3f8"], [0.5, "#8edce8"], [1, "#4fbcd2"]]))
  + times(17, () => { let x = roll(-100, W), v = y + roll(10, 120), shape = d`M${x} ${v}`; for (let i = 0; i < 5; i++) shape += d`L${(x += roll(-170, 210))} ${(v += roll(20, 100))}`; return line(shape, "#fff", roll(2, 7), 'opacity=".75"') })
export const reeds = (x: number, y: number, count: number, roll: Dice, color = "#6d8f4e") =>
  times(count, () => { const a = x + roll(-90, 90), h = roll(70, 170), lean = roll(-26, 26); return line(d`M${a} ${y}Q${a} ${y - h * 0.6} ${a + lean} ${y - h}`, color, 5) + (roll() > 0.5 ? line(d`M${a + lean * 0.9} ${y - h + 4}l${lean * 0.1} -34`, "#8a5a36", 12) : "") })

// ---- Plants

export const fir = (h: number, color: string, snow = false) => {
  const w = h * 0.42
  return box(-h * 0.03, -h * 0.12, h * 0.06, h * 0.12, "#6b4a3a")
    + times(4, (i) => { const y = -h * (0.08 + i * 0.21), s = w * (1 - i * 0.2), t = h * 0.38; return path(d`M${-s / 2} ${y}Q0 ${y + h * 0.05} ${s / 2} ${y}Q${s * 0.12} ${y - t * 0.55} 0 ${y - t}Q${-s * 0.12} ${y - t * 0.55} ${-s / 2} ${y}Z`, color) + dark(`<path d="${d`M0 ${y - t}Q${s * 0.12} ${y - t * 0.55} ${s / 2} ${y}Q${s * 0.2} ${y + h * 0.03} ${s * 0.04} ${y + h * 0.024}Z`}"/>`, 0.12)
      + (snow ? path(d`M${-s * 0.42} ${y - t * 0.05}Q${-s * 0.12} ${y - t * 0.5} 0 ${y - t}Q${s * 0.05} ${y - t * 0.7} ${s * 0.14} ${y - t * 0.42}Q${s * 0.02} ${y - t * 0.5} ${-s * 0.06} ${y - t * 0.3}Q${-s * 0.16} ${y - t * 0.38} ${-s * 0.2} ${y - t * 0.14}Q${-s * 0.32} ${y - t * 0.2} ${-s * 0.42} ${y - t * 0.05}Z`, "#fff", 'opacity=".92"') : "") })
}
export const birch = (h: number, leaf: string | undefined, roll: Dice) => {
  const w = h * 0.036
  const trunk = path(d`M${-w} 0Q${-w * 0.7} ${-h * 0.5} ${-w * 0.3} ${-h * 0.95}H${w * 0.3}Q${w * 0.7} ${-h * 0.5} ${w} 0Z`, "#fbf8f0")
  const limbs = [[-0.42, -0.2, -0.68], [-0.5, 0.2, -0.76], [-0.6, -0.16, -0.84], [-0.68, 0.15, -0.9]].map(([a, x, b]) => line(d`M0 ${a! * h}Q${(x! * h) / 2} ${a! * h - h * 0.05} ${x! * h} ${b! * h}`, "#efe9dc", h * 0.012)).join("")
  const marks = times(15, () => { const y = -roll(0.03, 0.8) * h, s = roll(0.3, 1) * w; return box(roll() > 0.5 ? -w * 0.75 : w * 0.75 - s, y, s, h * 0.007, "#3d3a45") })
  const crown = leaf ? times(30, (i) => { const a = roll(0, 6.28), q = Math.sqrt(roll()), y = -h * 0.74 + Math.sin(a) * q * h * 0.3; return oval(Math.cos(a) * q * h * 0.22, y, h * roll(0.05, 0.085), h * roll(0.05, 0.1), leaf, `opacity="${n(i % 3 ? 0.8 : 0.55)}"`) }) : ""
  return limbs + trunk + marks + crown
}
export const round = (h: number, color: string) => box(-h * 0.03, -h * 0.4, h * 0.06, h * 0.4, "#7a5642") + oval(0, -h * 0.62, h * 0.3, h * 0.36, color) + oval(-h * 0.16, -h * 0.46, h * 0.2, h * 0.2, color) + oval(h * 0.17, -h * 0.48, h * 0.2, h * 0.2, color) + oval(-h * 0.08, -h * 0.76, h * 0.14, h * 0.14, "#fff", 'opacity=".16"')
export const palm = (h: number) =>
  line(d`M0 0Q${h * 0.1} ${-h * 0.5} ${h * 0.02} ${-h * 0.82}`, "#a8764c", h * 0.05) + times(9, (i) => line(d`M${h * 0.045 - i * 0.6} ${-h * (0.08 + i * 0.08)}h${h * 0.034}`, "#7d5434", 3))
  + [[-0.42, -0.62, -0.3, -0.98], [-0.36, -0.86, -0.2, -1.08], [-0.16, -1.08, -0.06, -1.08], [0.24, -1.06, 0.12, -1.1], [0.42, -0.84, 0.28, -1.06], [0.44, -0.6, 0.34, -0.96]].map(([x, y, cx, cy], i) => path(d`M${h * 0.02} ${-h * 0.82}Q${cx! * h} ${cy! * h} ${x! * h} ${y! * h}Q${cx! * h * 0.7} ${cy! * h + h * 0.13} ${h * 0.02} ${-h * 0.82}Z`, i % 2 ? "#3f9a66" : "#56b377")).join("")
export const sunflower = (h: number) =>
  line(d`M0 0Q${h * 0.03} ${-h * 0.5} 0 ${-h * 0.85}`, "#5f9a45", h * 0.035) + path(d`M0 ${-h * 0.3}Q${h * 0.2} ${-h * 0.5} ${h * 0.26} ${-h * 0.33}Q${h * 0.13} ${-h * 0.24} 0 ${-h * 0.3}ZM0 ${-h * 0.45}Q${-h * 0.2} ${-h * 0.64} ${-h * 0.25} ${-h * 0.46}Q${-h * 0.12} ${-h * 0.38} 0 ${-h * 0.45}Z`, "#6fae50")
  + times(14, (i) => `<ellipse cx="0" cy="${n(-h * 0.14)}" rx="${n(h * 0.036)}" ry="${n(h * 0.075)}" fill="${i % 2 ? "#ffc933" : "#ffb31f"}" transform="translate(0 ${n(-h * 0.86)}) rotate(${n((i * 360) / 14)})"/>`) + oval(0, -h * 0.86, h * 0.085, h * 0.085, "#7a4a26") + oval(-h * 0.02, -h * 0.88, h * 0.045, h * 0.045, "#96602f")
export const wheat = (x: number, y: number, count: number, roll: Dice, spread = 220) =>
  times(count, () => { const a = x + roll(-spread, spread), h = roll(90, 170), lean = roll(-22, 34); return line(d`M${a} ${y}Q${a} ${y - h * 0.6} ${a + lean} ${y - h}`, "#d9a441", 4) + `<ellipse cx="${n(a + lean)}" cy="${n(y - h - 18)}" rx="8" ry="25" fill="#f0c25c" transform="rotate(${n(lean * 0.7)} ${n(a + lean)} ${n(y - h)})"/>` })
export const flowers = (roll: Dice, y: number, h: number, colors: string[], count = 110) =>
  times(count, () => { const v = y + roll() * h, s = 5 + ((v - y) / h) * 9; return oval(roll(0, W), v, s, s * 0.8, colors[Math.floor(roll(0, colors.length))]!, 'opacity=".9"') })
export const forest = (roll: Dice, y: number, count: number, height: [number, number], colors: string[], snow = false, from = -20, to = W + 20) =>
  Array.from({ length: count }, (_, i) => [from + ((i + roll(0.1, 0.9)) / count) * (to - from), roll(...height)] as const).map(([x, h]) => at(x, y + roll(0, 22), 1, fir(h, colors[Math.floor(roll(0, colors.length))]!, snow))).join("")

// ---- Buildings

const cross = (y: number, s: number, gold = "#f0b93a") => line(d`M0 ${y}V${y - s}M${-s * 0.27} ${y - s * 0.62}H${s * 0.27}M${-s * 0.15} ${y - s * 0.84}H${s * 0.15}M${-s * 0.16} ${y - s * 0.36}L${s * 0.16} ${y - s * 0.24}`, gold, s * 0.085)
const bulb = (w: number) => d`M${-w * 0.33} 0C${-w * 0.66} ${-w * 0.26} ${-w * 0.6} ${-w * 0.66} ${-w * 0.28} ${-w * 0.88}C${-w * 0.12} ${-w * 1} ${-w * 0.03} ${-w * 1.14} 0 ${-w * 1.36}C${w * 0.03} ${-w * 1.14} ${w * 0.12} ${-w * 1} ${w * 0.28} ${-w * 0.88}C${w * 0.6} ${-w * 0.66} ${w * 0.66} ${-w * 0.26} ${w * 0.33} 0Z`
type Dome = { color: string; second?: string; pattern?: "swirl" | "scales" | "stars" | "ribs"; top?: number }
/** An onion dome with its cross. */
export function onion(w: number, { color, second = "#fff", pattern, top = 0.42 }: Dome) {
  const shape = bulb(w)
  const drawn = !pattern ? "" : clipped(shape, {
    swirl: () => times(9, (i) => line(d`M${-w * 1 + i * w * 0.27} ${w * 0.06}Q${-w * 0.75 + i * w * 0.27} ${-w * 0.7} ${-w * 0.3 + i * w * 0.18} ${-w * 1.4}`, second, w * 0.1)),
    scales: () => times(6, (row) => times(8, (i) => line(d`M${-w * 0.72 + i * w * 0.2 + (row % 2) * w * 0.1} ${-w * 0.06 - row * w * 0.2}q${w * 0.1} ${-w * 0.2} ${w * 0.2} 0`, second, w * 0.035))),
    stars: () => times(12, (i) => at(-w * 0.4 + (i % 4) * w * 0.27 + (Math.floor(i / 4) % 2) * w * 0.13, -w * 0.18 - Math.floor(i / 4) * w * 0.27, w * 0.0062, star(9, second))),
    ribs: () => times(5, (i) => line(d`M${-w * 0.28 + i * w * 0.14} 0C${-w * 0.56 + i * w * 0.28} ${-w * 0.4} ${-w * 0.5 + i * w * 0.25} ${-w * 0.66} 0 ${-w * 1.3}`, second, w * 0.03)),
  }[pattern]())
  return cross(-w * 1.33, w * top) + path(shape, color) + drawn + dark(`<path d="${d`M0 0H${w * 0.33}C${w * 0.66} ${-w * 0.26} ${w * 0.6} ${-w * 0.66} ${w * 0.28} ${-w * 0.88}C${w * 0.12} ${-w} ${w * 0.03} ${-w * 1.14} 0 ${-w * 1.36}C${w * 0.3} ${-w * 0.8} ${w * 0.36} ${-w * 0.4} ${w * 0.05} 0Z`}"/>`, 0.16)
    + path(d`M${-w * 0.36} ${-w * 0.26}C${-w * 0.46} ${-w * 0.46} ${-w * 0.38} ${-w * 0.66} ${-w * 0.22} ${-w * 0.78}C${-w * 0.32} ${-w * 0.6} ${-w * 0.34} ${-w * 0.42} ${-w * 0.27} ${-w * 0.24}Z`, "#fff", 'opacity=".5"')
}
export const star = (r: number, color: string) => path("M" + times(10, (i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.42 : r; return `${i ? "L" : ""}${n(Math.cos(a) * q)} ${n(Math.sin(a) * q)}` }) + "Z", color)
export const arch = (x: number, y: number, w: number, h: number) => d`M${x - w / 2} ${y}V${y - h + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y - h + w / 2}V${y}Z`
export const arches = (count: number, w: number, y: number, width: number, h: number, color: string) => path(times(count, (i) => arch(-w / 2 + ((i + 0.5) * w) / count, y, width, h)), color)
/** A round or square tower body with a shaded side, a cornice and windows. */
export const body = (w: number, h: number, color: string, trim = "#fff", windows = 0) =>
  box(-w / 2, -h, w, h, color) + dark(box(w * 0.14, -h, w * 0.36, h, "").replace(' fill=""', "")) + (windows ? arches(windows, w * 0.94, -h * 0.28, (w / windows) * 0.34, h * 0.44, "#3a3560") : "") + box(-w * 0.55, -h - w * 0.05, w * 1.1, w * 0.09, trim, 2)
export const lift = (y: number, content: string) => at(0, y, 1, content)
const drum = (x: number, w: number, h: number, wall: string, dome: Dome & { size?: number }, trim = "#fff") => at(x, 0, 1, body(w, h, wall, trim, w > 44 ? 2 : 1) + lift(-h - w * 0.06, onion(w * (dome.size ?? 1.12), dome)))
const kokoshniks = (w: number, y: number, count: number, color: string, edge: string) => times(count, (i) => { const s = w / count, x = -w / 2 + i * s; return path(d`M${x} ${y}Q${x} ${y - s * 0.6} ${x + s / 2} ${y - s * 0.95}Q${x + s} ${y - s * 0.6} ${x + s} ${y}Z`, color, `stroke="${edge}" stroke-width="${n(s * 0.1)}"`) })
export const tent = (w: number, h: number, color: string, top = 0.12) => path(d`M${-w / 2} 0L${(-w / 2) * top} ${-h}H${(w / 2) * top}L${w / 2} 0Z`, color) + dark(`<path d="${d`M${w * 0.1} 0L${w * 0.01} ${-h}H${(w / 2) * top}L${w / 2} 0Z`}"/>`, 0.18)

export function basil() {
  const brick = "#c8523e", trim = "#fff4e2"
  const back = drum(-92, 58, 300, brick, { color: "#3f8f6d", second: "#f6d365", pattern: "swirl" }, trim) + drum(96, 58, 316, brick, { color: "#e0a83a", second: "#3f7fc0", pattern: "swirl" }, trim)
  const middle = at(0, 0, 1, body(96, 360, brick, trim, 2) + kokoshniks(104, -362, 4, brick, trim) + lift(-392, tent(84, 180, "#d8664e") + times(4, (i) => line(d`M${-34 + i * 7} ${-22 - i * 40}h${68 - i * 14}`, trim, 5)) + lift(-178, box(-9, -22, 18, 24, trim) + lift(-20, onion(36, { color: "#f0b93a", top: 0.9 })))))
  const front = drum(-178, 64, 236, brick, { color: "#3c78b8", second: "#fff", pattern: "swirl" }, trim) + drum(182, 64, 226, brick, { color: "#cf4a45", second: "#4fa07a", pattern: "scales" }, trim) + drum(-52, 60, 226, brick, { color: "#5aa46a", second: "#f4e07a", pattern: "scales" }, trim) + drum(64, 66, 246, brick, { color: "#e8eef6", second: "#3c78b8", pattern: "swirl" }, trim)
  return back + middle + front + box(-232, -112, 464, 112, brick) + arches(9, 440, -10, 30, 78, "#6e2a2f") + box(-240, -124, 480, 14, trim, 3) + kokoshniks(464, -122, 12, "#b9463a", trim) + box(-246, -10, 492, 14, "#ead7bd", 3)
}
export function spasskaya() {
  const brick = "#c4483c", trim = "#fff1dc"
  return body(156, 330, brick, trim) + path(arch(0, 0, 66, 128), "#5d232c") + box(-22, -216, 44, 54, trim, 3) + box(-16, -210, 32, 42, "#d8a24a")
    + [-70, -36, 36, 70].map((x) => at(x, -334, 1, box(-7, -34, 14, 34, trim) + path("M-8-34L0-66L8-34Z", "#3f8f6d"))).join("")
    + lift(-338, body(116, 96, brick, trim) + oval(0, -50, 41, 41, "#f0b93a") + oval(0, -50, 35, 35, "#26233f") + line("M0-50V-74M0-50L15-41", "#ffe08a", 4) + times(12, (i) => oval(Math.sin(i * 0.5236) * 29, -50 - Math.cos(i * 0.5236) * 29, 2.4, 2.4, "#ffe08a")))
    + lift(-440, body(86, 74, brick, trim) + arches(3, 80, -8, 16, 52, "#fff1dc") + arches(3, 80, -8, 10, 44, "#5d232c"))
    + lift(-520, tent(80, 190, "#3f8f6d", 0.16) + line("M-22-60L-6-184M0-20V-186M22-60L6-184", "#6fb796", 3)) + lift(-722, star(30, "#e0333c") + star(13, "#ff8a7a"))
}
/** A crenellated wall with the swallow tails of the Kremlin. */
export const wall = (from: number, to: number, h: number, color = "#bd4a3d", trim = "#dc7a63") =>
  box(from, -h, to - from, h, color) + times(Math.floor((to - from) / 42), (i) => at(from + 21 + i * 42, -h, 1, path("M-14 2V-34L-8-40L0-26L8-40L14-34V2Z", color))) + box(from, -h * 0.72, to - from, 5, trim) + times(Math.floor((to - from) / 84), (i) => path(arch(from + 42 + i * 84, -h * 0.08, 44, h * 0.5), "#1a1440", 'opacity=".12"'))
export const university = () => {
  const stone = "#ecd9bd", trim = "#c9ab82"
  const block = (x: number, w: number, h: number) => at(x, 0, 1, body(w, h, stone, trim) + faded(0.55, times(Math.floor(w / 18), (i) => line(d`M${-w / 2 + 12 + i * 18} -14V${-h + 16}`, "#8a7aa0", 5, 'stroke-dasharray="7 9"'))))
  const spire = (x: number, y: number, s: number) => at(x, y, s, box(-15, -26, 30, 26, stone) + path("M-13-26L0-120L13-26Z", "#d9b45c") + lift(-128, star(9, "#e8b838")))
  return block(-215, 90, 150) + block(215, 90, 150) + spire(-215, -154, 0.7) + spire(215, -154, 0.7) + block(-120, 110, 250) + block(120, 110, 250) + spire(-132, -256, 0.8) + spire(132, -256, 0.8) + block(0, 150, 390) + lift(-396, body(112, 66, stone, trim) + lift(-68, body(74, 58, stone, trim) + lift(-60, body(44, 36, stone, trim) + path("M-17-38L0-190L17-38Z", "#d9b45c") + lift(-200, star(16, "#e8b838"))))) + box(-280, -26, 560, 26, trim)
}
export const glass = (w: number, h: number, color: string, top = 0) => {
  const shape = d`M${-w / 2} 0V${-h + top}L${w / 2} ${-h}V0Z`
  return path(shape, color) + clipped(shape, faded(0.4, times(Math.floor(h / 17), (i) => line(d`M${-w / 2} ${-i * 17}H${w / 2}`, "#fff", 2.4)) + times(Math.floor(w / 19), (i) => line(d`M${-w / 2 + i * 19} 0V${-h}`, "#fff", 1.6)))) + dark(`<path d="${d`M${w * 0.16} 0V${-h + top * 0.34}L${w / 2} ${-h}V0Z`}"/>`, 0.17)
}
export const moscowCity = () =>
  at(-190, 0, 1, glass(80, 420, "#7fa3d8", 40)) + at(-104, 0, 1, path("M-46 0V-520Q-30-600 40-640V0Z", "#5f86c6") + faded(0.35, times(36, (i) => line(d`M-46 ${-i * 17}H40`, "#fff", 2.4))) + dark('<path d="M10 0V-622L40-640V0Z"/>', 0.16))
  + at(4, 0, 1, times(26, (i) => { const a = Math.sin(i * 0.16) * 22, w = 72 - i * 0.6; return path(d`M${-w / 2 + a * 0.5} ${-i * 20}h${w}l${Math.cos(i * 0.16) * 3} -20h${-w}Z`, i % 2 ? "#8fd0dc" : "#6fb9cc") }) + dark('<path d="M18 0L30-200L20-400L14-520H34L44-400L48-200L40 0Z"/>', 0.14))
  + at(98, 0, 1, glass(78, 540, "#d99a58", 54)) + at(186, 0, 1, box(-38, -200, 76, 200, "#aab6d8") + box(-46, -350, 76, 156, "#c5cfe8") + box(-32, -460, 72, 116, "#aab6d8") + faded(0.45, times(26, (i) => line(d`M-38 ${-10 - i * 17}h70`, "#5b6ca4", 3)))) + at(262, 0, 1, glass(62, 300, "#86a8c8", 24))
export function bolshoi() {
  const stone = "#f6ead2", trim = "#d9c096"
  const columns = (count: number, w: number, h: number) => times(count, (i) => { const x = -w / 2 + ((i + 0.5) * w) / count; return box(x - 8, -h, 16, h, "#fffaf0") + dark(box(x + 2, -h, 6, h, "").replace(' fill=""', ""), 0.12) + box(x - 12, -h - 6, 24, 8, trim) + box(x - 12, -7, 24, 8, trim) })
  return box(-230, -250, 460, 250, stone) + dark(box(130, -250, 100, 250, "").replace(' fill=""', "")) + arches(4, 440, -40, 26, 80, "#a98f78") + arches(4, 440, -154, 22, 48, "#a98f78") + path("M-240-250L0-330L240-250Z", stone) + line("M-240-250L0-330L240-250Z", trim, 7)
    + box(-160, -210, 320, 210, "#c9a98a") + arches(5, 290, 0, 30, 120, "#6b4a52") + columns(8, 320, 168) + box(-176, -206, 352, 34, stone) + path("M-184-206L0-272L184-206Z", stone) + line("M-184-206L0-272L184-206Z", trim, 6) + box(-190, -8, 380, 12, trim)
    + at(0, -272, 1, box(-40, -12, 80, 14, trim) + times(4, (i) => at(-36 + i * 22, -10, 0.55, path("M-14 0V-30Q-20-58 2-62L14-88L22-74L34-66L28-58L18-60Q26-36 12-26V0H6V-22H-6V0Z", "#7c7f86"))))
}
export const peterPaul = () => {
  const y = "#f3d58a", w = "#fffaf0"
  return box(-60, -150, 330, 150, y) + arches(5, 320, -40, 22, 74, "#8f7a9c").replace("<path", '<path transform="translate(105 0)"') + box(-66, -160, 342, 14, w) + at(214, -160, 1, body(42, 50, y, w, 1) + lift(-54, onion(44, { color: "#4c5a78" })))
    + body(118, 250, y, w, 2) + lift(-256, body(88, 90, y, w, 2)) + lift(-352, body(58, 72, y, w, 1)) + lift(-428, path("M-32 0Q-30-40-10-54L-6-92H6L10-54Q30-40 32 0Z", "#e4ad35") + path("M-8-90L0-400L8-90Z", "#f3c14c") + dark('<path d="M1-90L0-400L8-90Z"/>', 0.18) + lift(-398, line("M0 0V-34M-9-22H9", "#f3c14c", 4) + path("M2-14Q20-24 24-12Q12-6 2-8Z", "#f3c14c")))
}
export const spilledBlood = () => {
  const brick = "#bf6b4a", trim = "#fdf0dc"
  return drum(-128, 52, 226, brick, { color: "#4a9ac6", second: "#fff", pattern: "swirl" }, trim) + drum(132, 52, 232, brick, { color: "#58a878", second: "#f7d768", pattern: "scales" }, trim)
    + at(0, 0, 1, body(96, 330, brick, trim, 2) + kokoshniks(102, -334, 4, brick, trim) + lift(-360, tent(82, 150, "#7fb0a0") + times(3, (i) => line(d`M${-32 + i * 8} ${-24 - i * 40}h${64 - i * 16}`, trim, 5)) + lift(-148, box(-10, -20, 20, 22, trim) + lift(-18, onion(44, { color: "#eef3f8", second: "#4a9ac6", pattern: "swirl", top: 0.7 })))))
    + drum(-62, 56, 262, brick, { color: "#f0b93a", second: "#4a9ac6", pattern: "scales" }, trim) + drum(66, 56, 256, brick, { color: "#5db0d0", second: "#f7d768", pattern: "swirl" }, trim)
    + at(-196, 0, 1, body(76, 250, brick, trim, 2) + kokoshniks(80, -254, 3, brick, trim) + lift(-272, onion(80, { color: "#f0b93a", second: "#fff2c0", pattern: "ribs" })))
    + box(-160, -150, 330, 150, brick) + kokoshniks(330, -150, 6, "#cf7a56", trim) + arches(6, 320, -24, 28, 92, "#4b3560") + box(-166, -12, 342, 12, trim)
}
export const bascule = (color = "#6c7fae") => {
  const leaf = path("M0 0L250-226L262-210L22 26Z", color) + line("M24 4L250-206", "#dfe7fb", 4) + times(6, (i) => line(d`M${40 + i * 36} ${-30 - i * 33}l10 18`, "#dfe7fb", 3))
  const pier = path("M-52 70L-40-34H40L52 70Z", "#b7a7a0") + box(-46, -44, 92, 14, "#d8c9bd", 3)
  return box(-900, -30, 540, 26, color) + box(360, -30, 540, 26, color) + times(3, (i) => at(-840 + i * 190, 0, 1, pier) + at(460 + i * 190, 0, 1, pier)) + at(-330, -22, 1, leaf) + at(330, -22, 1, leaf, true) + at(-340, 0, 1, pier) + at(340, 0, 1, pier)
}
export const kulSharif = () => {
  const white = "#fbfcff", trim = "#9fd2e6", blue = "#2fa3cf"
  const minaret = (x: number, h: number, w = 30) => at(x, 0, 1, body(w, h, white, trim) + line(d`M0 -30V${-h + 40}`, trim, 5) + box(-w * 0.75, -h - 8, w * 1.5, 10, trim, 2) + lift(-h - 8, box(-w * 0.32, -46, w * 0.64, 46, white) + lift(-44, path(d`M${-w * 0.46} 0L0 -120L${w * 0.46} 0Z`, blue) + dark(`<path d="${d`M2 0L0 -120L${w * 0.46} 0Z`}"/>`) + line("M0-118V-140", "#f0b93a", 4) + path("M-7-146A9 9 0 1 0 7-146A7 7 0 1 1-7-146Z", "#f0b93a"))))
  return minaret(-150, 330) + minaret(150, 330) + body(230, 170, white, trim) + path("M-86-176Q-96-262-46-300Q-14-322 0-378Q14-322 46-300Q96-262 86-176Z", blue) + clipped("M-86-176Q-96-262-46-300Q-14-322 0-378Q14-322 46-300Q96-262 86-176Z", faded(0.6, times(7, (i) => line(d`M${-150 + i * 40} -170L${-60 + i * 40} -380M${-90 + i * 40} -170L${-180 + i * 40} -380`, "#d8f4ff", 4))))
    + dark('<path d="M6-176L0-378Q14-322 46-300Q96-262 86-176Z"/>', 0.14) + line("M0-376V-410", "#f0b93a", 5) + path("M-9-418A12 12 0 1 0 9-418A9 9 0 1 1-9-418Z", "#f0b93a") + box(-104, -184, 208, 14, trim)
    + path("M-104 0V-96L-52-170L0-96L52-170L104-96V0Z", white) + line("M-104-96L-52-170L0-96L52-170L104-96", trim, 7) + path("M-84 0V-78Q-76-118-52-136Q-28-118-20-78V0ZM20 0V-78Q28-118 52-136Q76-118 84-78V0Z", "#5b86b8") + faded(0.6, line("M-52-130V0M52-130V0M-84-56H-20M20-56H84", white, 4)) + minaret(-112, 240, 24) + minaret(112, 240, 24)
}
/** A white church with any number of domes: [x, width, height]. */
export const church = (wallColor: string, dome: Dome, towers: [number, number, number][], base: [number, number], trim = "#fff", roof = "#7a93b0") =>
  towers.map(([x, w, h]) => drum(x, w, h, wallColor, dome, trim)).join("") + box(-base[0] / 2, -base[1], base[0], base[1], wallColor) + dark(box(base[0] * 0.2, -base[1], base[0] * 0.3, base[1], "").replace(' fill=""', ""), 0.09) + kokoshniks(base[0], -base[1], Math.max(3, Math.round(base[0] / 70)), wallColor, trim) + arches(Math.max(3, Math.round(base[0] / 60)), base[0] * 0.96, -base[1] * 0.3, 16, base[1] * 0.42, "#4b4a78") + path(arch(0, 0, 40, base[1] * 0.46), "#6b4a52") + box(-base[0] * 0.52, -9, base[0] * 1.04, 11, roof)
export const belfry = (w: number, h: number, wallColor: string, dome: Dome, trim = "#fff") => body(w, h, wallColor, trim, 2) + lift(-h - 4, body(w * 0.82, h * 0.42, wallColor, trim) + arches(2, w * 0.74, -8, w * 0.22, h * 0.32, "#4b4a78") + lift(-h * 0.42 - 4, body(w * 0.6, h * 0.26, wallColor, trim, 1) + lift(-h * 0.26 - 4, onion(w * 0.62, dome))))
export const operaHouse = () => {
  const stone = "#efe6da", trim = "#c7b6a6"
  return path("M-186-190Q-176-330 0-344Q176-330 186-190Z", "#a9b8cc") + clipped("M-186-190Q-176-330 0-344Q176-330 186-190Z", times(9, (i) => line(d`M${-160 + i * 40} -190Q${-150 + i * 37} -300 0 -352`, "#e8eef6", 4)) + times(3, (i) => line(d`M-190 ${-216 - i * 34}Q0 ${-262 - i * 34} 190 ${-216 - i * 34}`, "#8497b2", 5))) + dark('<path d="M40-190Q80-300 0-344Q176-330 186-190Z"/>', 0.12) + box(-14, -366, 28, 26, "#a9b8cc", 4)
    + box(-240, -192, 480, 192, stone) + arches(6, 470, -36, 20, 100, "#8b7ba0") + box(-248, -200, 496, 14, trim) + box(-140, -178, 280, 178, "#d6c3b2") + arches(5, 250, 0, 26, 110, "#6b5570") + times(6, (i) => box(-132 + i * 48, -166, 22, 166, "#fffaf2") + dark(box(-120 + i * 48, -166, 10, 166, "").replace(' fill=""', ""), 0.1)) + box(-156, -190, 312, 26, stone) + path("M-160-190L0-240L160-190Z", stone) + line("M-160-190L0-240L160-190Z", trim, 5) + box(-170, -8, 340, 12, trim)
}
export const fortTower = (w: number, h: number, roof = "#8a6a4c") => {
  const brick = "#c2543f"
  return body(w, h, brick, "#e9a27f", 2) + times(5, (i) => at(-w / 2 + ((i + 0.5) * w) / 5, -h - 4, w / 160, path("M-12 2V-32L-6-38L0-26L6-38L12-32V2Z", brick))) + lift(-h - w * 0.16, tent(w * 1.02, w * 1.05, roof, 0.05) + times(4, (i) => line(d`M${-w * 0.42 + i * w * 0.06} ${-w * 0.16 - i * w * 0.2}h${w * 0.84 - i * w * 0.12}`, "#6b4f38", 3)) + line(d`M0 ${-w * 1.04}v${-w * 0.34}`, "#6b4f38", 4) + path(d`M0 ${-w * 1.38}l${w * 0.3} ${w * 0.08}l${-w * 0.3} ${w * 0.08}Z`, "#e0a83a"))
}
export const tulipMosque = () => {
  const white = "#fbfaff", red = "#d9465a"
  const bud = (x: number) => at(x, 0, 1, path("M-24 0L-17-330H17L24 0Z", white) + dark('<path d="M4 0L3-330H17L24 0Z"/>') + path("M-17-330Q-52-420-30-490Q-14-466 0-540Q14-466 30-490Q52-420 17-330Z", red) + path("M-17-330Q-24-420 0-540Q24-420 17-330Z", "#f0708a") + line("M0-536V-566", "#f0b93a", 4) + path("M-8-572A10 10 0 1 0 8-572A8 8 0 1 1-8-572Z", "#f0b93a"))
  return bud(-150) + bud(150) + path("M-190 0V-70Q-120-90-86-210L0-300L86-210Q120-90 190-70V0Z", white) + path("M0-300L86-210Q120-90 190-70V0H40Z", "#1a1440", 'opacity=".09"') + path("M-120-40Q-60-90-44-190L0-236L44-190Q60-90 120-40Z", "#7fa8d8") + line("M0-236V-40M-44-190L0-130L44-190M-80-86L0-40L80-86", white, 6) + box(-210, -14, 420, 16, "#d6cfe6", 3)
}
export const rocket = () =>
  path("M-26-560Q-24-640 0-700Q24-640 26-560Z", "#f2f4fa") + line("M0-698V-748", "#c9cfde", 5) + body(52, 130, "#f2f4fa", "#d4553e").replace("<rect", '<g transform="translate(0 -430)"><rect') + "</g>" + box(-30, -432, 60, 40, "#5d6b88") + path("M-34-392H34L42-90H-42Z", "#eef1f8") + dark('<path d="M10-392H34L42-90H12Z"/>')
  + path("M-42-90Q-96-100-104-60V-20H-44ZM42-90Q96-100 104-60V-20H44Z", "#e8804e") + path("M-44-340Q-90-240-100-62H-44ZM44-340Q90-240 100-62H44Z", "#eef1f8") + dark('<path d="M44-340Q90-240 100-62H74Q72-220 44-340Z"/>') + box(-104, -70, 208, 26, "#d4553e") + path("M-92-22L-100 6H-60L-68-22ZM-20-90L-30 6H30L20-90ZM68-22L60 6H100L92-22Z", "#4c526b") + box(-14, -540, 28, 90, "#d4553e", 4)
export const hyperboloid = () => line("M-86 0L24-300M-52 0L46-300M-16 0L52-296M20 0L40-300M56 0L10-300M86 0L-24-300M52 0L-46-300M16 0L-52-296M-20 0L-40-300M-56 0L-10-300", "#7f8fb4", 5) + [[-86, 0], [-62, -76], [-50, -150], [-46, -226], [-52, -298]].map(([w, y]) => line(d`M${w!} ${y!}Q0 ${y! + 16} ${-w!} ${y!}`, "#5f709a", 6)).join("") + path("M-54-300Q-50-352 0-362Q50-352 54-300Z", "#8fb0cc") + box(-60, -306, 120, 12, "#5f709a", 4)
export const theatreTractor = () => box(-190, -170, 380, 170, "#f1ede6") + dark(box(90, -170, 100, 170, "").replace(' fill=""', "")) + times(9, (i) => line(d`M${-176 + i * 24} -156V-14`, "#a9b6cc", 9)) + box(40, -146, 134, 100, "#cfc4b6") + at(-250, 0, 1, box(-34, -250, 68, 250, "#dfe6f2") + times(13, (i) => line(d`M-30 ${-14 - i * 18}h60`, "#86a0c8", 7))) + at(250, 0, 1, box(-34, -250, 68, 250, "#dfe6f2") + times(13, (i) => line(d`M-30 ${-14 - i * 18}h60`, "#86a0c8", 7))) + box(-220, -128, 440, 26, "#e8e2d8") + box(-120, -204, 240, 36, "#e3dccf")
export const chapel = () => path("M-52 0V-120H52V0Z", "#c8644a") + dark('<path d="M12 0V-120H52V0Z"/>') + path(arch(0, 0, 44, 84), "#fff4e2") + path(arch(0, 0, 32, 74), "#5d3a44") + kokoshniks(112, -118, 3, "#d8765a", "#fff4e2") + lift(-150, tent(88, 170, "#4f8a78", 0.1) + times(3, (i) => line(d`M${-34 + i * 8} ${-26 - i * 42}h${68 - i * 16}`, "#e9d39a", 4)) + lift(-166, onion(32, { color: "#f0b93a", top: 0.9 }))) + box(-66, -8, 132, 12, "#e8d8c4")
export const statue = () => {
  const c = "#b9b6c4", s = "#8f8ca4"
  // The Motherland Calls: a step forward, the left arm back, the sword up.
  return path("M-60 0H60L46-60H-46Z", "#cfc9c0") + path("M34-404L62-452L176-742L186-738L88-438L56-388Z", "#c3cbe2") + line("M48-420L82-404", s, 9)
    + path("M-28-60Q-50-170-30-240Q-44-300-18-346Q-6-364 12-362Q34-396 46-416L62-404Q58-366 36-332Q46-280 34-236Q62-150 60-60Z", c) + path("M12-362Q34-396 46-416L62-404Q58-366 36-332Q46-280 34-236Q62-150 60-60H18Q30-150 10-236Q24-300 12-362Z", s, 'opacity=".55"')
    + path("M-18-344Q-60-336-104-354L-138-348L-134-338L-104-338Q-60-312-22-318Z", c) + path("M-30-238Q-100-170-146-150Q-110-134-60-150Q-90-104-104-78Q-60-84-32-120Z", c) + path("M-30-238Q-80-150-104-78Q-60-84-32-120Z", s, 'opacity=".45"') + oval(4, -384, 17, 21, c) + path("M-12-392Q-34-396-40-372Q-24-372-14-366Q-14-380-4-398Q12-412 20-396Q8-404-12-392Z", s) + line("M-14-64Q-22-150-8-226M14-64Q14-150 8-226", s, 4, 'opacity=".7"')
}
export const cathedralBrick = () => {
  const brick = "#b9674c", trim = "#e6bfa0"
  return box(-60, -190, 300, 190, brick) + path("M-60-190L-30-300H214L240-190Z", "#a04a3e") + arches(5, 280, -30, 24, 116, "#4b3f66").replace("<path", '<path transform="translate(92 0)"') + body(150, 300, brick, trim) + path("M-75-300H75L60-352H36V-384H-36V-352H-60Z", brick) + arches(3, 140, -196, 20, 70, "#4b3f66") + path(arch(0, 0, 52, 110), "#4b3f66") + oval(0, -262, 20, 20, trim) + oval(0, -262, 14, 14, "#4b3f66")
    + at(44, -384, 1, box(-26, -60, 52, 62, brick) + path("M-32-58L0-200L32-58Z", "#5f8f86") + dark('<path d="M2-58L0-200L32-58Z"/>') + line("M0-198V-232", "#d9b45c", 4) + path("M0-232L26-224L0-216Z", "#d9b45c") + arches(2, 46, -10, 11, 34, "#4b3f66"))
}
export const lighthouse = () => path("M-26 0L-17-190H17L26 0Z", "#fbfbff") + path("M-22-52L-20-92H20L22-52ZM-18-140L-17-178H17L18-140Z", "#e0504a") + dark('<path d="M6 0L4-190H17L26 0Z"/>') + box(-24, -200, 48, 11, "#4b526e", 3) + box(-13, -232, 26, 32, "#ffe59a") + path("M-19-232Q0-262 19-232Z", "#e0504a") + path("M13-222L250-270V-176L13-210Z", fade([[0, "#fff3b8", 0.8], [1, "#fff3b8", 0]], true)) + path("M-13-222L-250-270V-176L-13-210Z", fade([[0, "#fff3b8", 0], [1, "#fff3b8", 0.8]], true))
export const kizhi = () => {
  const wood = "#a98363", grey = "#c3bba9"
  const small = (x: number, y: number, s: number) => at(x, y, s, box(-11, -26, 22, 28, wood) + lift(-24, onion(44, { color: grey, second: "#8f8773", pattern: "scales", top: 0.5 })))
  const gable = (x: number, y: number, w: number) => path(d`M${x - w / 2} ${y}Q${x - w * 0.4} ${y - w * 0.36} ${x} ${y - w * 0.62}Q${x + w * 0.4} ${y - w * 0.36} ${x + w / 2} ${y}Z`, "#8f6d50")
  const tier = (y: number, w: number, h: number) => box(-w / 2, y - h, w, h, wood) + times(Math.floor(h / 11), (i) => line(d`M${-w / 2} ${y - 6 - i * 11}h${w}`, "#8a684b", 2.5)) + dark(box(w * 0.14, y - h, w * 0.36, h, "").replace(' fill=""', ""))
  // From the top down, so that the domes of each floor stand in front of the one above.
  const floor = (y: number, w: number, h: number, xs: number[]) => tier(y, w, h) + xs.map((x) => gable(x, y - h + 6, (w / xs.length) * 1.08)).join("") + xs.map((x) => small(x, y - h - (w / xs.length) * 0.5, 1.05)).join("")
  return lift(-452, onion(92, { color: grey, second: "#8f8773", pattern: "scales", top: 0.6 })) + tier(-392, 70, 66) + floor(-318, 150, 56, [-44, 44]) + floor(-216, 232, 58, [-84, 0, 84]) + floor(-112, 316, 60, [-122, -42, 42, 122]) + tier(0, 330, 118) + arches(5, 310, -36, 18, 44, "#4a3548") + path(arch(0, 0, 44, 88), "#4a3548") + box(-184, -8, 368, 12, "#c9c0b4", 3)
}
export const izba = (color = "#b27a4e", snow = false) => box(-90, -96, 180, 96, color) + times(8, (i) => line(d`M-90 ${-8 - i * 12}h180`, "#8a5836", 3)) + path("M-112-90L0-186L112-90Z", snow ? "#fbfdff" : "#8d5a4a") + (snow ? path("M-112-90Q-60-104 0-96T112-90L0-186Z", "#e3ecf8") : line("M-112-90L0-186L112-90", "#fff4e2", 7)) + at(0, -34, 1, box(-17, -36, 34, 36, "#ffe59a") + line("M0-36V0M-17-18H17M-17-36H17V0H-17Z", "#fff", 5) + path("M-34-38H-20V2H-34ZM34-38H20V2H34Z", "#4f9ac0")) + [-58, 58].map((x) => at(x, -36, 0.72, box(-17, -36, 34, 36, "#ffe59a") + line("M0-36V0M-17-18H17M-17-36H17V0H-17Z", "#fff", 5) + path("M-34-38H-20V2H-34ZM34-38H20V2H34Z", "#4f9ac0"))).join("") + box(46, -190, 20, 44, "#b9674c")
/** Blocks of flats and offices far away. */
export const skyline = (roll: Dice, from: number, to: number, height: [number, number], colors: string[], lights = "#fff") => {
  let all = ""
  for (let x = from; x < to; ) { const w = roll(46, 120), h = roll(...height), c = colors[Math.floor(roll(0, colors.length))]!; all += box(x, -h, w, h, c) + faded(0.5, times(Math.floor((w - 12) / 17), (i) => line(d`M${x + 12 + i * 17} -14V${-h + 14}`, lights, 6, 'stroke-dasharray="6 13"'))) + (roll() > 0.75 ? line(d`M${x + w / 2} ${-h}v-46`, c, 4) : ""); x += w + roll(-6, 26) }
  return all
}
export const cableBridge = (from: number, to: number, towers: number[], h: number, color = "#e8edf8", rope = "#fff") =>
  towers.map((x) => times(11, (i) => line(d`M${x} ${-h + 20 + i * 12}L${x - 40 - i * 34} -26M${x} ${-h + 20 + i * 12}L${x + 40 + i * 34} -26`, rope, 2.6)) + path(d`M${x - 30} 130L${x - 9} ${-h}H${x + 9}L${x + 30} 130H${x + 16}L${x} ${-h * 0.4}L${x - 16} 130Z`, color) + dark(`<path d="${d`M${x + 2} ${-h}H${x + 9}L${x + 30} 130H${x + 16}L${x + 2} ${-h * 0.4}Z`}"/>`)).join("") + box(from, -30, to - from, 13, color) + box(from, -18, to - from, 6, "#8493b8")
export const archBridge = (from: number, to: number, count: number, h: number, color = "#7f92bd") => {
  const w = (to - from) / count
  return times(count, (i) => { const a = from + i * w; return line(d`M${a} 0Q${a + w / 2} ${-h * 2} ${a + w} 0`, color, 11) + times(8, (k) => { const t = (k + 1) / 9; return line(d`M${a + w * t} 0V${-h * 4 * t * (1 - t)}`, color, 4) }) + box(a - 16, 0, 32, 90, "#b8aeb4") }) + box(to - 16, 0, 32, 90, "#b8aeb4") + box(from - 40, -10, to - from + 80, 17, color)
}
export const chum = (s = 1, color = "#d9b48c") => at(0, 0, s, line("M-22-196L10-140M22-196L-10-140M0-204V-140", "#7a5642", 6) + path("M-96 0L-10-166H10L96 0Z", color) + dark('<path d="M20 0L4-166H10L96 0Z"/>') + path("M-86-20L-80-32H80L86-20ZM-62-66L-56-78H56L62-66Z", "#c2543f") + path("M-20 0L0-74L20 0Z", "#6b4a3a"))

// ---- Vehicles

export const train = (cars: number) =>
  times(cars, (i) => at(-300 - i * 268, 0, 1, box(-126, -92, 252, 76, "#d9dee8", 8) + box(-126, -50, 252, 20, "#d8433f") + times(8, (k) => box(-112 + k * 29, -82, 19, 24, "#4b5a80", 3)) + times(4, (k) => oval([-94, -66, 66, 94][k]!, -9, 12, 12, "#3a3f58")) + box(-136, -30, 12, 8, "#3a3f58")))
  + path("M-164-16V-98H70Q132-96 150-46Q152-16 130-16Z", "#d8433f") + path("M-164-40H148Q152-16 130-16H-164Z", "#eceff6") + path("M66-86Q108-82 122-52H66Z", "#3d4a70") + times(4, (k) => box(-148 + k * 48, -84, 32, 24, "#3d4a70", 4)) + times(5, (k) => oval([-134, -104, -20, 60, 92][k]!, -9, 13, 13, "#3a3f58")) + line("M-90-98L-60-132L-90-150H-36", "#4b526e", 5) + oval(136, -34, 7, 7, "#fff3b8")
export const rails = (y: number) => box(0, y - 6, W, 8, "#8a7f86") + faded(0.7, times(100, (i) => box(i * 24, y, 13, 9, "#7a5a48"))) + times(9, (i) => line(d`M${120 + i * 280} ${y}V${y - 176}h46`, "#6f7590", 6)) + line(d`M0 ${y - 164}H${W}`, "#6f7590", 2.5)
export const icebreaker = () => path("M-330-86H296L352-122L306 14Q-20 34-310 14Z", "#2c2f45") + path("M-318-20L-310 14Q-20 34 306 14L318-20Z", "#b23a35") + box(-250, -150, 420, 66, "#fff4e2") + path("M-190-150V-216H96L128-150Z", "#f2913d") + box(-150, -262, 200, 48, "#f2913d") + box(-138, -252, 176, 17, "#3d4a70", 3) + times(12, (i) => oval(-226 + i * 33, -118, 7, 7, "#3d4a70")) + box(-120, -330, 66, 70, "#2c2f45", 4) + box(-120, -312, 66, 18, "#e0504a") + line("M10-262V-380M-20-340H40M180-86V-190L230-94", "#4b526e", 6)
export const sailShip = () => {
  const sail = (x: number, y: number, w: number, h: number) => path(d`M${x - w / 2} ${y}H${x + w / 2}Q${x + w * 0.66} ${y + h * 0.5} ${x + w * 0.54} ${y + h}H${x - w * 0.46}Q${x - w * 0.34} ${y + h * 0.5} ${x - w / 2} ${y}Z`, "#fffaf0") + path(d`M${x + w * 0.1} ${y}H${x + w / 2}Q${x + w * 0.66} ${y + h * 0.5} ${x + w * 0.54} ${y + h}H${x + w * 0.16}Q${x + w * 0.3} ${y + h * 0.5} ${x + w * 0.1} ${y}Z`, "#1a1440", 'opacity=".08"')
  return line("M-130-60V-420M0-60V-480M124-60V-400M190-70L310-150", "#8a5a3c", 9) + sail(-130, -390, 96, 92) + sail(-130, -284, 116, 120) + sail(0, -450, 110, 104) + sail(0, -332, 136, 150) + sail(124, -372, 92, 88) + sail(124, -270, 112, 112) + path("M196-86L300-146L212-250Z", "#fffaf0") + path("M-130-420L-84-408L-130-396ZM0-480L50-466L0-452ZM124-400L170-388L124-376Z", "#d8433f") + path("M-246-116L-226-64Q0-40 210-82L238-104Q216-16 150 8H-186Q-236-20-246-116Z", "#8a5236") + path("M-238-84Q0-56 224-94L214-70Q0-34-230-60Z", "#e3b04e") + times(9, (i) => box(-180 + i * 42, -38, 16, 16, "#4a2f34", 2)) + dark('<path d="M40 8Q90-20 100-62L238-104Q216-16 150 8Z"/>')
}
export const steamer = () => path("M-230-46H210L250-70L222 6H-206Z", "#fbfbff") + path("M-214-12L-206 6H222L228-12Z", "#3c78b8") + box(-190, -92, 350, 48, "#fbfbff") + box(-160, -134, 280, 44, "#fbfbff") + times(11, (i) => box(-176 + i * 30, -80, 17, 20, "#6f9ac8", 3)) + times(8, (i) => box(-144 + i * 32, -122, 18, 19, "#6f9ac8", 3)) + box(-30, -184, 40, 52, "#d8433f") + box(-30, -172, 40, 12, "#fff") + box(-200, -96, 370, 6, "#c9a35c") + box(-168, -138, 296, 6, "#c9a35c")
export const cableCar = (x1: number, y1: number, x2: number, y2: number, count: number) => line(d`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + 60} ${x2} ${y2}`, "#59607e", 4) + times(count, (i) => { const t = (i + 0.6) / count, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + 120 * t * (1 - t); return at(x, y, 1, line("M0 0V26", "#59607e", 4) + box(-25, 24, 50, 44, i % 2 ? "#e0504a" : "#f0b93a", 10) + box(-19, 32, 38, 18, "#dff1fb", 4)) })

// ---- Animals

export function bear(fur = "#8a5a3a", light = "#b98a62", muzzle = "#d9b48c") {
  const leg = (x: number, w: number, back = false) => path(d`M${x - w / 2} -96Q${x - w * 0.62} -30 ${x - w * 0.5} 0H${x + w * 0.62}Q${x + w * 0.7} -14 ${x + w * 0.4} -20L${x + w / 2} -96Z`, fur) + (back ? dark(`<path d="${d`M${x - w / 2} -96Q${x - w * 0.62} -30 ${x - w * 0.5} 0H${x + w * 0.62}Q${x + w * 0.7} -14 ${x + w * 0.4} -20L${x + w / 2} -96Z`}"/>`, 0.22) : line(d`M${x + w * 0.2} -3v-7M${x + w * 0.42} -3v-7`, "#2f2433", 3))
  return leg(-86, 52, true) + leg(98, 48, true) + path("M-172-150Q-188-226-112-246Q-50-262 6-250Q52-272 96-240Q150-220 150-150Q146-90 90-76Q-20-56-110-72Q-164-86-172-150Z", fur) + path("M-150-116Q-60-74 60-92Q120-104 146-136Q138-88 90-76Q-20-56-110-72Q-140-80-150-116Z", "#1a1440", 'opacity=".14"') + leg(-126, 56) + leg(54, 52)
    + oval(-176, -170, 14, 13, fur) + oval(130, -276, 21, 21, fur) + oval(192, -270, 19, 19, fur) + oval(131, -275, 11, 11, light) + oval(192, -270, 10, 10, light) + path("M92-208Q88-276 160-284Q222-280 226-226L256-206Q264-184 240-174Q206-164 180-160Q110-156 92-208Z", fur) + path("M206-224Q232-226 256-206Q264-184 240-174Q212-168 200-186Q194-212 206-224Z", muzzle) + oval(252, -204, 12, 9, "#2f2433") + oval(196, -228, 6, 7, "#2f2433") + oval(198, -230, 2, 2, "#fff") + line("M214-184Q228-178 240-184", "#2f2433", 3.5) + path("M-120-236Q-50-256 6-244Q52-262 88-236Q20-236-60-222Z", "#fff", 'opacity=".12"')
}
export const crane = (s = 1) => at(0, 0, s, line("M-6-90V0M14-90V0M-6 0h12M14 0h12", "#4b4a5e", 5) + path("M-84-120Q-40-176 26-156Q50-146 56-128Q20-84-30-92Q-66-98-84-120Z", "#fff") + path("M-100-104Q-70-150-26-140Q-40-100-84-84Q-104-84-100-104Z", "#3a3b52") + line("M44-140Q78-170 66-222Q64-244 82-246", "#fff", 15) + line("M52-146Q78-176 68-218", "#3a3b52", 9) + oval(84, -248, 13, 11, "#fff") + path("M94-252L134-244L94-242Z", "#8d8a72") + path("M74-256Q84-266 94-256Z", "#d8433f") + oval(88, -249, 2.4, 2.4, "#2f2433"))
export const reindeer = () => {
  const fur = "#a9856a", light = "#efe4d6", horn = "#7a5642"
  const leg = (x: number, bend: number, shade = false) => { const shape = d`M${x - 13} -120Q${x - 12 + bend} -60 ${x - 9} -8H${x + 9}Q${x + 6 + bend} -60 ${x + 15} -120Z`; return path(shape, fur) + (shade ? dark(`<path d="${shape}"/>`, 0.22) : "") + box(x - 11, -11, 22, 11, "#3a2f3a", 3) }
  return leg(-66, -8, true) + leg(72, 6, true) + path("M-112-150Q-122-206-60-210Q20-220 74-206Q108-236 128-282L176-268Q172-196 118-150Q100-108 40-104Q-40-96-84-108Q-108-120-112-150Z", fur) + path("M74-206Q108-236 128-282L160-272Q150-196 104-156Q82-150 74-206Z", light) + path("M-84-108Q-40-96 40-104Q84-108 104-134Q40-120-40-122Q-84-122-108-138Q-100-116-84-108Z", light) + leg(-90, 4) + leg(52, -6) + path("M-112-176Q-136-178-134-156Q-118-150-108-160Z", light)
    + line("M140-290Q112-330 124-392Q128-420 112-444M122-372Q98-384 90-416M119-338Q92-346 78-372M150-292Q142-346 172-388Q186-410 178-442M158-360Q184-366 196-396M172-388Q192-396 206-424", horn, 9) + path("M124-286Q132-312 166-304Q206-286 222-262Q226-244 206-242Q172-238 140-252Q122-262 124-286Z", fur) + path("M198-274Q224-262 220-250Q216-240 200-242Q190-258 198-274Z", light) + oval(219, -258, 7, 6, "#3a2f3a") + oval(166, -280, 5.5, 6, "#2f2433") + oval(167, -282, 1.8, 1.8, "#fff") + path("M128-298L98-306Q104-284 128-282Z", fur)
}
/** A golden eagle that soars, its middle at the origin. */
export const eagle = () => path("M0-16Q-60-66-150-70Q-216-70-262-30Q-222-40-196-34Q-222-22-232-6Q-190-20-168-14Q-186 0-190 14Q-150-4-122 2Q-80 26-30 24L-46 78L-20 66L0 84L20 66L46 78L30 24Q80 26 122 2Q150-4 190 14Q186 0 168-14Q190-20 232-6Q222-22 196-34Q222-40 262-30Q216-70 150-70Q60-66 0-16Z", "#6b4a3a") + path("M0-16Q-60-66-150-70Q-100-40-30 10L0 30L30 10Q100-40 150-70Q60-66 0-16Z", "#1a1440", 'opacity=".18"') + oval(0, 6, 25, 44, "#7d5844") + oval(0, -36, 17, 19, "#d9a65c") + path("M-7-48Q0-70 7-48L0-38Z", "#f0b93a") + path("M-30 24L-46 78L-20 66L0 84L20 66L46 78L30 24Q0 44-30 24Z", "#e8dccb", 'opacity=".55"')
export const salmon = () => path("M-70 0Q-30-44 34-22L70-44L62 0L72 34L36 16Q-28 42-70 0Z", "#ef8a72") + path("M-70 0Q-30 12 36 16Q-28 42-70 0Z", "#fff", 'opacity=".5"') + oval(-46, -5, 4, 4, "#2f2433") + times(5, (i) => oval(-20 + i * 11, -13 + (i % 2) * 5, 2.4, 2.4, "#b2483f"))

// ---- Things

export function matryoshka(shawl: string, dress: string, apron = "#fff3d6") {
  const shape = "M0-300C-52-300-74-262-68-216C-66-200-96-176-98-118C-100-54-84-10-66 0H66C84-10 100-54 98-118C96-176 66-200 68-216C74-262 52-300 0-300Z"
  const blossom = (x: number, y: number, s: number, color: string) => at(x, y, s, times(6, (i) => `<ellipse cx="0" cy="-13" rx="8" ry="12" fill="${color}" transform="rotate(${i * 60})"/>`) + oval(0, 0, 7, 7, "#ffd24d"))
  return path(shape, dress) + clipped(shape, path("M-110-150Q0-206 110-150V-320H-110Z", shawl) + path("M-58 10Q-78-120 0-152Q78-120 58 10Z", apron) + blossom(0, -92, 1.5, "#e0504a") + blossom(-30, -46, 1, "#f2913d") + blossom(30, -44, 1, "#8a5ad0") + path("M-14-70Q-44-68-46-92Q-20-96-14-70ZM14-68Q44-66 48-92Q20-96 14-68ZM0-34Q-14-10 0 0Q14-12 0-34Z", "#4f9a5a") + times(9, (i) => oval(-76 + i * 19, -178 - Math.sin((i / 8) * 3.14) * 18, 5, 5, "#fff", 'opacity=".85"')))
    + oval(0, -238, 44, 42, "#ffe3c8") + path("M-44-240Q-40-284 0-282Q40-284 44-240Q26-268 0-266Q-26-268-44-240Z", "#6b4230") + oval(-16, -238, 4.4, 5.4, "#2f2433") + oval(16, -238, 4.4, 5.4, "#2f2433") + line("M-22-250q6-5 12 0M10-250q6-5 12 0", "#6b4230", 3) + oval(-27, -224, 8, 6, "#ff9d8a", 'opacity=".8"') + oval(27, -224, 8, 6, "#ff9d8a", 'opacity=".8"') + path("M-8-216Q0-209 8-216Q0-204-8-216Z", "#d8433f") + path("M-6-196L-34-184L-26-166L0-184L26-166L34-184L6-196Z", shawl) + dark('<path d="M20-296C56-286 72-256 68-216C66-200 96-176 98-118C100-54 84-10 66 0H40C70-60 66-150 40-196C60-230 50-276 20-296Z"/>', 0.12) + path("M-54-262Q-44-286-24-291Q-46-270-52-246Z", "#fff", 'opacity=".45"')
}
export const samovar = () => {
  const gold = fade([[0, "#f7d27a"], [0.35, "#fff0c2"], [0.6, "#e5a83c"], [1, "#b9782a"]], true)
  return line("M-94-196Q-146-206-132-250M94-196Q146-206 132-250", "#c98f35", 13) + path("M-54 0H54L44-18H-44ZM-30-18Q-34-46-52-58H52Q34-46 30-18Z", gold) + path("M-54-56Q-104-130-92-214Q-86-248-60-262H60Q86-248 92-214Q104-130 54-56Z", gold) + box(-68, -278, 136, 18, gold, 6) + path("M-50-278Q-44-306-22-312V-334H22V-312Q44-306 50-278Z", gold) + path("M-40-334H40L30-348H-30Z", gold) + at(0, -348, 1, path("M-44-8Q-52-50-24-62Q0-74 24-62Q52-50 44-8Q0 4-44-8Z", "#e8f0fb") + path("M40-44L74-66L80-58L48-22Z", "#e8f0fb") + line("M-42-46Q-76-40-46-14", "#e8f0fb", 9) + oval(0, -70, 9, 8, "#d8433f") + times(4, (i) => oval(-24 + i * 16, -32, 6, 6, i % 2 ? "#d8433f" : "#3c78b8"))) + line("M0-96V-70M0-84h30v22", "#a96c22", 11) + line("M-20-104h40", "#a96c22", 9) + oval(-34, -176, 12, 52, "#fff", 'opacity=".5"') + faded(0.7, line("M-90-420Q-110-450-86-476T-92-530M96-430Q118-456 96-486T106-536", "#fff", 9))
}
export const balalaika = () => path("M0-250L104 0Q0 26-104 0Z", "#d98a3d") + path("M0-250L104 0Q50 14 14 13Z", "#1a1440", 'opacity=".12"') + line("M0-250L104 0Q0 26-104 0Z", "#8a4a26", 6) + oval(0, -92, 13, 13, "#5a2f22") + box(-8, -490, 16, 300, "#6b3a24") + times(9, (i) => line(d`M-8 ${-270 - i * 23}h16`, "#e8c27a", 2.4)) + path("M-14-488L-22-540Q0-556 22-540L14-488Z", "#6b3a24") + line("M-24-504h-10M-24-524h-10M24-514h10", "#f0d9a8", 7) + line("M-4-486V-14M0-486V-12M4-486V-14", "#fff4d8", 1.8) + box(-24, -36, 48, 8, "#6b3a24", 3) + path("M-60-14L-34-60L-10-14Z", "#c23f3a", 'opacity=".75"')
export const sleigh = () => path("M-120-40Q-150-130-110-150Q-100-90-40-84H70Q110-84 120-120L132-110Q126-40 70-34H-70Z", "#c23f3a") + line("M-112-128Q-96-72-34-68H76", "#f0c25c", 6) + line("M-130 0H110Q160 0 164-46M-70-34V0M50-34V0", "#6b3a24", 9)
export const sputnik = () => line("M-20 10L-190 80M-16 20L-160 130M-20-6L-196 10M-18 4L-190 44", "#8f9ab8", 5) + oval(0, 0, 40, 40, "#dfe5f2") + dark('<path d="M10-38A40 40 0 0 1-20 34A44 44 0 0 0 10-38Z"/>', 0.2) + oval(-14, -14, 10, 8, "#fff")
export const bee = () => `<g transform="rotate(-12)">` + oval(-6, -20, 15, 22, "#fff", 'opacity=".75"') + oval(12, -20, 12, 19, "#fff", 'opacity=".75"') + oval(0, 0, 28, 18, "#ffc933") + path("M-10-17Q-16 0-10 17L-2 18Q-8 0-2-18ZM8-17Q2 0 8 17L15 15Q10 0 15-15Z", "#3a2f3a") + oval(25, -2, 9, 9, "#3a2f3a") + "</g>"
const twemoji: Record<string, string> = {}
for (const code of "1f405 1f9ad 1f9a2 1f40e 1f42b 1f43f 1f42c 1f994 1f407 1f411 1facf 1f415 1f408 1f413 1f404 1f40f 1f986 1f968 2615 1f370 1f337 1f9ac 1f9a9 1f422 1f985 1f99d 1fad6 1f388 1f335 1f40b".split(" "))
  twemoji[code] = (await Bun.file(`node_modules/@twemoji/svg/${code}.svg`).text()).replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, "")
/** An animal or thing of Twemoji, `width` wide, standing on its baseline. */
export const emoji = (x: number, y: number, width: number, code: string, flip = false) => at(x, y, width / 36, `<g transform="translate(-18 -34.5)">${twemoji[code]!}</g>`, flip)

/** The colors of trees and far houses. */
export const green = ["#4f9a72", "#3f8a68", "#5fab7c"], pine = ["#3f7d6e", "#4d8d78", "#35705f"], cold = ["#6f9fb4", "#5d8fa8", "#82afc0"]
export const blocks = ["#c3cdec", "#b4c0e6", "#d3d6ee", "#e3d5e4"]
export const birches = (roll: Dice, list: [number, number, number][], leaf?: string) => list.map(([x, y, h]) => at(x, y, 1, birch(h, leaf, roll))).join("")
export const firs = (list: [number, number, number][], colors: string[], snow = false) => list.map(([x, y, h], i) => at(x, y, 1, fir(h, colors[i % colors.length]!, snow))).join("")

export type Sky = "day" | "dawn" | "sunset" | "white" | "winter" | "autumn" | "polar"
/** A scenery: what its file says to screen readers, the sky and the drawing. */
export type Scenes = Record<string, [name: string, sky: Sky, draw: (roll: Dice) => string]>
