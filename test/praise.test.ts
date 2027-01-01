import { expect, test } from "bun:test"
import { loadTexts, meaning } from "../src/i18n"
import { praiseClip, praises, pickPraise, variety } from "../src/learning/praise"

await loadTexts("de")
test("both teachers have a recording of every praise", async () => {
  expect(new Set(praises.map((line) => line.id)).size).toBe(praises.length)
  expect(new Set(praises.map((line) => line.text)).size).toBe(praises.length)
  const names = praises.flatMap((line) => [praiseClip(line, "f"), praiseClip(line, "m")])
  expect(new Set(names).size).toBe(2 * praises.length)
  for (const name of names) expect([name, Bun.file("public/" + name).size > 2000]).toEqual([name, true])
  for (const line of praises) expect([meaning(line, "en"), meaning(line, "de"), line.text].every((text) => text.endsWith("!") && !text.includes("\u0301"))).toBe(true)
})

test("praise fits the exercise and does not repeat soon", () => {
  for (const skill of ["say", "write", undefined] as const) {
    let recent: string[] = []
    for (let i = 0; i < 300; i++) {
      const line = pickPraise(skill, recent)
      expect(line.skill === undefined || line.skill === skill).toBe(true)
      expect(recent.slice(0, variety)).not.toContain(line.id)
      recent = [line.id, ...recent]
    }
    const fitting = praises.filter((line) => !line.skill || line.skill === skill)
    expect(new Set(recent).size).toBe(fitting.length)
  }
})
