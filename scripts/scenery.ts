/**
 * Draw the sceneries behind the page: `bun scripts/scenery.ts` writes public/scenery/ and the list of their names.
 * Each course has its own places, one file each in scripts/scenery/.
 */
import "./bun-version"
import { readdirSync } from "node:fs"
import { mkdir, rm } from "node:fs/promises"
import * as a from "./scenery-art"
import { box, H, W, type Scenes, type Sky } from "./scenery-art"
import { scenes as de } from "./scenery/de"
import { scenes as en } from "./scenery/en"
import { scenes as ru } from "./scenery/ru"

const out = Bun.argv[2] ?? "public/scenery"
const skies: Record<Sky, [string, string, string]> = {
  day: ["#a9d4fa", "#d3ebff", "#fff4dc"],
  dawn: ["#bdb6f5", "#ffcfd6", "#ffeec2"],
  sunset: ["#b7a6f0", "#ffb9a8", "#ffe0a0"],
  white: ["#b4bdf5", "#ecccea", "#ffe4c2"],
  winter: ["#b7d6f8", "#dcecfc", "#fdeef0"],
  autumn: ["#bcd8f6", "#fde6bd", "#ffd385"],
  polar: ["#9aa6ee", "#b3cff5", "#d3f3ea"],
}
const courses: Record<string, Scenes> = { de, en, ru }
const names = Object.values(courses).flatMap(Object.keys)

await mkdir(out, { recursive: true })
for (const file of readdirSync(out)) if (file.endsWith(".svg") && !names.includes(file.slice(0, -4))) await rm(out + "/" + file)
let bytes = 0
for (const [id, [title, sky, draw]] of Object.values(courses).flatMap(Object.entries<Scenes[string]>)) {
  const [top, middle, low] = skies[sky]
  const back = box(0, 0, W, H, a.fade([[0, top, 0.35], [0.4, middle, 0.75], [0.75, low, 0.95]]))
  const art = back + draw(a.dice(id))
  const credit = /translate\(-18 -34\.5\)/.test(art) ? "<desc>Animals adapted from Twemoji by Twitter and contributors, https://github.com/jdecked/twemoji, CC BY 4.0 https://creativecommons.org/licenses/by/4.0/</desc>" : ""
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><title>${title}</title>${credit}<defs>${a.takeDefs()}</defs>${art}</svg>\n`
  bytes += await Bun.write(`${out}/${id}.svg`, svg)
}
const list = Object.entries(courses).map(([language, scenes]) => `  ${language}: [\n${Object.keys(scenes).map((name) => `    "${name}",\n`).join("")}  ],\n`).join("")
await Bun.write(Bun.argv[3] ?? "src/sceneries.ts", `/** The files in public/scenery/ for each course, written by scripts/scenery.ts. */\nexport const sceneries: Record<string, string[]> = {\n${list}}\n`)
console.log(new Date().toISOString(), "INFO scenery", `files=${names.length} MB=${(bytes / 1e6).toFixed(2)}`)
