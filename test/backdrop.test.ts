import { expect, test } from "bun:test"
import { readdirSync } from "node:fs"
import { another } from "../src/backdrop"
import { sceneries } from "../src/sceneries"

test("the next scenery is never the one before", () => {
  for (const before of sceneries) for (const random of [0, 0.5, 0.999]) expect(another(sceneries, before, () => random)).not.toBe(before)
  const drawn = new Set(sceneries.map((_, i) => another(sceneries, null, () => i / sceneries.length)))
  expect(drawn.size).toBe(sceneries.length)
})

test("every scenery has a file without text that fills any window without stretching", async () => {
  expect(readdirSync("public/scenery").sort()).toEqual(sceneries.map((name) => name + ".svg").sort())
  for (const name of sceneries) {
    const svg = await Bun.file(`public/scenery/${name}.svg`).text()
    expect(svg).toStartWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2400 1500" preserveAspectRatio="xMidYMid slice"><title>')
    expect(svg).not.toMatch(/undefined|NaN|<script|<image|<text/)
  }
})

test("the sceneries show every Russian city with more than a million people", () => {
  const cities = "moscow petersburg novosibirsk yekaterinburg kazan krasnoyarsk nizhny-novgorod chelyabinsk ufa samara rostov-on-don omsk krasnodar voronezh perm volgograd"
  for (const city of cities.split(" ")) expect(sceneries.filter((name) => name.startsWith(city))).not.toBeEmpty()
})
