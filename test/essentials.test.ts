import { expect, test } from "bun:test"
import { course } from "../src/courses/chosen"
import { loadTexts, meaning } from "../src/i18n"
import { cardsFor, exampleFor, firstWords, glossary, lessons, sentenceOf, words } from "../src/learning/content"
import { annotate } from "../src/learning/notes"
import { speechMatches, tokens } from "../src/learning/token"

await loadTexts("de")
const [hello] = lessons
const basic = cardsFor("a0", hello, new Map())

test("the words of level A0 are about 250 and come first", () => {
  expect(basic).toEqual(firstWords)
  expect(basic.length).toBeGreaterThanOrEqual(250)
  expect(basic.length).toBeLessThan(300)
  expect(cardsFor("", hello, new Map()).slice(0, basic.length)).toEqual(basic)
  expect(cardsFor("", hello, new Map(), true).slice(0, basic.length)).toEqual(basic)
  // They are the same cards as in the dialogues, so a word is learned once.
  expect(basic.every((p) => words.includes(p))).toBeTrue()
})

test("every word of level A0 has one short sentence made of words the learner has met", () => {
  const met = new Set<string>()
  for (const [group, rows] of course.firstWords) {
    const forms = rows.trim().split("\n").map((row) => row.split("|")[0])
    for (const form of forms) met.add(form)
    for (const form of forms) {
      const card = basic.find((p) => p.text.toLowerCase() === form)!
      const { line, blank } = exampleFor(card, "", hello)!
      expect(line).toBe(sentenceOf(card)!)
      const said = tokens(line.text)
      expect(said).toContain(form)
      expect(tokens(blank)).not.toContain(form)
      expect([form, said.length >= 2 && said.length <= 6]).toEqual([form, true])
      expect([group, form, said.filter((word) => !met.has(word))]).toEqual([group, form, []])
      expect(meaning(line, "en") + meaning(line, "de")).not.toMatch(/[а-яё]/i)
    }
  }
})

test("a dialogue keeps its own sentence for a word of level A0", () => {
  const [cafe] = lessons.filter((lesson) => lesson.id === "cafe")
  const please = basic.find((p) => p.text === "пожалуйста")!
  expect(exampleFor(please, "lesson", cafe)?.line.id).toStartWith("cafe-")
  expect(exampleFor(please, "", cafe)?.line).toBe(sentenceOf(please)!)
})

test("every word in the sentences of level A0 shows exactly one meaning", () => {
  for (const p of basic) {
    const line = sentenceOf(p)!
    for (const lang of ["de", "en"] as const)
      for (const { text, note } of annotate(line.text, lang, { line: line.id, sentence: meaning(line, lang) }))
        if (/[а-яё]/iu.test(text)) {
          expect([line.id, text, note]).not.toContain(undefined)
          expect(note).not.toMatch(/,|;|\|| oder | or /)
        }
  }
  const german = (text: string) => {
    const line = basic.map((p) => sentenceOf(p)!).find((line) => line.text === text)!
    return annotate(line.text, "de", { line: line.id, sentence: meaning(line, "de") }).flatMap((part) => part.note ?? [])
  }
  // The same word means something else in the dialogues.
  expect(german("Всё, пока!")).toEqual(["das war’s", "tschüss"])
  expect(german("Здесь нельзя есть.")).toEqual(["hier", "man darf nicht", "essen"])
  expect(german("Он хотел бы чай.")).toEqual(["er", "möchte gern", "Tee"])
  expect(glossary("Он хотел бы чай.").filter((part) => part.word && !part.card)).toEqual([])
})

test("numbers count also when the recognizer writes digits", () => {
  const numbers = "один два три четыре пять шесть семь восемь девять десять одиннадцать двенадцать".split(" ")
  numbers.forEach((word, i) => expect([word, speechMatches(String(i + 1), word)]).toEqual([word, true]))
  expect(speechMatches("Сейчас 5:15.", "Сейчас пять пятнадцать.")).toBeTrue()
  expect(speechMatches("3, 2, 1!", "Три, два, один!")).toBeTrue()
  expect(speechMatches("2000 рублей", "две тысячи рублей")).toBeTrue()
  expect(speechMatches("21", "двадцать один")).toBeTrue()
  expect(speechMatches("6", "Три, два, один!")).toBeFalse()
})
