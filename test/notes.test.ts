import { expect, test } from "bun:test"
import { loadTexts, notes as written } from "../src/i18n"
import { firstWords, glossary, lessons, meaningIn, plain, sentenceOf } from "../src/learning/content"
import { personalize } from "../src/learning/gender"
import { annotate } from "../src/learning/notes"

await loadTexts("de")
const notes = (text: string, hint = {}, lang: "de" | "en" = "de") =>
  annotate(text, lang, hint).flatMap(({ text, note }) => (note ? [text + "=" + note] : []))
const genders = ["f", "m"] as const
const scenes = lessons.flatMap((l) => genders.flatMap((a) => genders.map((b) => personalize(l, a, b))))

test("every word of every lesson shows exactly one meaning", () => {
  for (const lang of ["de", "en"] as const)
    for (const line of scenes.flatMap((l) => l.lines))
      for (const { text, note } of annotate(line.text, lang, { line: line.id }))
        if (/[а-яё]/iu.test(text)) {
          expect([line.id, text, note]).not.toContain(undefined)
          expect(note).not.toMatch(/,|;|\|| oder | or /)
        }
})

test("written meanings belong to lines that contain the word", () => {
  for (const [word, [, lines = {}]] of (["en", "de"] as const).flatMap((lang) => Object.entries(written(lang).senses)))
    for (const id of Object.values(lines).flatMap((ids) => ids.split(" "))) {
      // "a0" stands for every sentence of the first words.
      const found = [...scenes.flatMap((l) => l.lines), ...firstWords.map((p) => sentenceOf(p)!)].filter((line) => line.id === id || line.id.startsWith(id + "-"))
      expect([word, id, found.some((line) => glossary(line.text).some((p) => p.word && plain(p.text) === word))]).toEqual([word, id, true])
    }
})

test("an ambiguous word follows its sentence", () => {
  expect(notes("До пяти, а что?", { line: "teen-plans-l1" })).toEqual(["До=bis", "пяти,=fünf", "а=und", "что?=was"])
  expect(notes("На следующей, на красную линию.", { line: "trip-metro-l3" }).filter((n) => n.toLowerCase().startsWith("на="))).toEqual(["На=an", "на=auf"])
  // In chat the translated sentence decides, otherwise the usual meaning.
  expect(notes("Билет на завтра.", { sentence: "Ein Ticket für morgen." })).toContain("на=für")
  expect(notes("Поезд в три часа.", { sentence: "Der Zug fährt um drei Uhr." })).toContain("в=um")
  expect(notes("Я иду в парк.", { sentence: "I walk to the park." }, "en")).toContain("в=to")
  expect(notes("Письмо на столе.")).toContain("на=auf")
  expect(notes("Что такое? Ты плачешь?")).toContain("Что такое?=was ist los")
  expect(notes("Что такое борщ?")).toContain("Что такое=was ist")
  expect(notes("Привет! Как дела?")).toEqual(["Привет!=hallo", "Как дела?=wie geht’s"])
  // A translated form beats the base form in the dictionary, but never a card.
  const words = new Map([["живёте", "Sie wohnen"], ["где", "falsch"]])
  expect(notes("Где вы живёте?", { words })).toEqual(["Где=wo", "вы=Sie", "живёте?=Sie wohnen"])
  expect(annotate("Да, «Как раз»!", "en").map((p) => p.text).join("")).toBe("Да, «Как раз»!")
})

test("a sentence picks a meaning only if it is clear", () => {
  expect(meaningIn("Ich bin zu Hause.", ["Haus", "zu Hause"])).toBe("zu Hause")
  expect(meaningIn("Wie viel kostet das?", ["wie", "wie viel"])).toBe("wie viel")
  expect(meaningIn("Auf dem Tisch ist etwas für dich.", ["auf", "für"])).toBeUndefined()
  // Whole words only: "an" is not part of "Bank".
  expect(meaningIn("Die Bank", ["an", "hinter"])).toBeUndefined()
})
