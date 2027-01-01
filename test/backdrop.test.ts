import { expect, test } from "bun:test"
import { readdirSync } from "node:fs"
import { another } from "../src/backdrop"
import { sceneries } from "../src/sceneries"

const russian = sceneries.ru!
test("the next scenery is never the one before", () => {
  for (const before of russian) for (const random of [0, 0.5, 0.999]) expect(another(russian, before, () => random)).not.toBe(before)
  const drawn = new Set(russian.map((_, i) => another(russian, null, () => i / russian.length)))
  expect(drawn.size).toBe(russian.length)
})

test("every scenery has a file without text that fills any window without stretching", async () => {
  const all = Object.values(sceneries).flat()
  expect(readdirSync("public/scenery").sort()).toEqual(all.map((name) => name + ".svg").sort())
  for (const name of all) {
    const svg = await Bun.file(`public/scenery/${name}.svg`).text()
    expect(svg).toStartWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2400 1500" preserveAspectRatio="xMidYMid slice"><title>')
    expect(svg).not.toMatch(/undefined|NaN|<script|<image|<text/)
  }
})

test("the sceneries show every Russian city with more than a million people", () => {
  const cities = "moscow petersburg novosibirsk yekaterinburg kazan krasnoyarsk nizhny-novgorod chelyabinsk ufa samara rostov-on-don omsk krasnodar voronezh perm volgograd"
  for (const city of cities.split(" ")) expect(russian.filter((name) => name.startsWith(city))).not.toBeEmpty()
})

test("each course has places of its own", () => {
  for (const names of Object.values(sceneries)) expect(names.length).toBeGreaterThan(20)
  const all = Object.values(sceneries).flat()
  expect(new Set(all).size).toBe(all.length)
})
