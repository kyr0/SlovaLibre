import { beforeAll, expect, test } from "bun:test"
import { lessons, picture } from "../src/learning/content"
import { loadDictionary } from "../src/learning/dictionary"
import { pictured, picturesFor } from "../src/learning/pictured"

// The page loads the dictionary from its own address. Here a small file server stands in for the site.
beforeAll(async () => {
  const site = Bun.serve({ port: 0, fetch: () => new Response(Bun.file("public/dictionary/words.dict")) })
  Object.assign(globalThis, { document: { baseURI: site.url.href } })
  await loadDictionary()
  // The other test files run in the same process, and some modules look for a page.
  Reflect.deleteProperty(globalThis, "document")
  await site.stop()
})
const shown = async (text: string) => (await picturesFor(text)).map(({ text }) => text)

test("every card is found by its own word", async () => {
  expect(pictured.length).toBeGreaterThan(1200)
  for (const card of pictured) expect((await picturesFor(card.text)).map(picture)).toEqual([picture(card)])
})

test("pictures stand in the order of the words, each one once, without small words", async () => {
  expect(await shown("Мама и собака идут в парк, а мама не хочет.")).toEqual(["мама", "собаки", "идём", "парк", "хочет"])
  expect(await shown("И я не с ним.")).toEqual([])
  expect(await shown("Сегодня хорошо!")).toEqual(["сегодня", "хорошо"])
  expect(await shown("")).toEqual([])
})

test("other forms of a word show its picture", async () => {
  for (const [form, card] of [["собаку", "собака"], ["окон", "окно"], ["школами", "школы"], ["семью", "семья"], ["книгами", "книга"]]) {
    const [found] = await picturesFor(form)
    expect([form, found && picture(found)]).toEqual([form, (await picturesFor(card)).map(picture)[0]])
  }
})

test("a word of the same stem counts if it means the same", async () => {
  expect(await shown("Плохой, интересная.")).toEqual(["плохо", "интересно"])
})

test("a word of the dictionary without a card gets no picture of a similar word", async () => {
  // They share their stem with ценят, справа and пустой.
  expect(await shown("Цена, справиться, пусть.")).toEqual([])
  // A name is in no dictionary, so there the stem may guess.
  expect(await shown("Рейсы Ане")).toEqual(["рейс", "анна"])
})

test("no line of a dialogue brings more pictures than fit", async () => {
  const counts = await Promise.all(lessons.flatMap(({ lines }) => lines).map(async ({ text }) => (await picturesFor(text)).length))
  expect(Math.max(...counts)).toBeLessThanOrEqual(7)
  expect(counts.filter(Boolean).length / counts.length).toBeGreaterThan(0.9)
})
