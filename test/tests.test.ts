import { expect, test } from "bun:test"
import { course } from "../src/courses/chosen"
import { loadTexts, told } from "../src/i18n"
import { asked, fits, inWriting, questionsOf, type Question } from "../src/tests/questions"
import { evaluate, isPassed, levelIds, mergeResults, needed, nextLevel, parseResults, parseRun, reached, type Run } from "../src/tests/results"

await loadTexts("de")
const seeds = Array.from({ length: 60 }, (_, i) => i * 7919)
const all = levelIds.flatMap((level) => seeds.flatMap((seed) => questionsOf(level, seed)))
const unique = [...new Map(all.map((question) => [question.id, question])).values()]
/** What a learner who knows everything answers. */
const solved = (question: Question) => (question.input === "choice" ? "0" : typeof question.solution === "string" ? question.solution : "")
const run = (more: Partial<Run>): Run => ({ level: "A1", seed: 1, answers: [], written: [], ...more })

test("each test has 20 questions of all kinds, and the same seed gives the same test", () => {
  for (const level of levelIds) {
    const [first, second] = [questionsOf(level, 5), questionsOf(level, 5)]
    expect(first.length).toBe(20)
    expect(first.map(({ id, places, tiles }) => ({ id, places, tiles }))).toEqual(second.map(({ id, places, tiles }) => ({ id, places, tiles })))
    expect(new Set(first.map(({ id }) => id)).size).toBe(20)
    expect(new Set(first.map(({ input }) => input))).toEqual(new Set(["choice", "type", "speak", "order"]))
    expect(new Set(first.map(({ area }) => area))).toEqual(new Set(["words", "dialogue", "exercise"]))
    expect(questionsOf(level, 6).map(({ id }) => id)).not.toEqual(first.map(({ id }) => id))
  }
})

test("the shown solution of every question counts as right, spoken and written", () => {
  for (const question of unique) {
    expect([question.id, question.accepts(solved(question), false)]).toEqual([question.id, true])
    if (question.input === "speak") {
      expect([question.id, question.accepts(solved(question), true)]).toEqual([question.id, true])
      expect(inWriting(question).accepts(solved(question), false)).toBe(true)
    }
    expect([question.id, question.accepts(question.input === "choice" ? "1" : "неправильно", false)]).toEqual([question.id, false])
  }
})

test("options differ in both languages, and tiles make up the answer", () => {
  for (const { id, options, places, tiles, solution } of unique) {
    if (options) {
      expect(places!.toSorted()).toEqual(options.map((_, i) => i))
      for (const lang of ["en", "de"] as const) expect([id, new Set(options.map((option) => ("text" in option ? option.text : told(option.say, lang)))).size]).toEqual([id, options.length])
    }
    if (tiles) expect(tiles.join("").length).toBe((solution as string).replace(/[ .,!?]/g, "").length)
  }
})

test("every row of the bank is complete, and its word stands in its sentence", () => {
  const fields = { words: 3, listen: 4, reply: 4, say: 4, gap: 2, form: 3, order: 2, text: 5 }
  for (const [level, kinds] of Object.entries(course.bank.levels))
    for (const [kind, text] of Object.entries(kinds))
      for (const row of text.trim().split("\n")) {
        const parts = row.split("|")
        expect([level, row, parts.length, parts.every(Boolean)]).toEqual([level, row, fields[kind as keyof typeof fields], true])
        if (kind === "words") expect(parts[2].toLowerCase().match(/[а-яё-]+/g)).toContain(parts[0])
        if (kind === "gap" || kind === "form") expect(parts[0].match(/\{[^{}]+\}/g)?.length).toBe(1)
      }
})

test("a spoken reply may change the word order and leave out what is not needed, but not turn into its opposite", () => {
  const pattern = "(Я) смотрел~смотрела дома фильм~кино"
  for (const right of ["Я смотрел дома фильм.", "Дома смотрела кино", "да, я дома смотрел фильм"]) expect([right, fits(pattern, right)]).toEqual([right, true])
  for (const wrong of ["", "Я смотрел фильм", "Я не смотрел дома фильм", "Я смотрел дома фильм и спал"]) expect([wrong, fits(pattern, wrong)]).toEqual([wrong, false])
  // Recognizers write numbers as digits.
  expect(fits("Мне двадцать (лет)", "мне 20 лет")).toBe(true)
})

test("a test counts by area, and what the learner did not know is wrong", () => {
  const questions = questionsOf("A2", 11)
  const answers = questions.map(solved)
  expect(evaluate(questions, run({ answers }))).toMatchObject({ right: 20, total: 20, wrong: [], areas: { words: { right: 8, total: 8 }, dialogue: { right: 5, total: 5 }, exercise: { right: 7, total: 7 } } })
  answers[0] = ""
  answers[19] = "2"
  expect(evaluate(questions, run({ answers }))).toMatchObject({ right: 18, wrong: [0, 19] })
  const aloud = questionsOf("A0", 3).findIndex(({ input }) => input === "speak")
  expect(asked(questionsOf("A0", 3), run({ written: [aloud] }), aloud)).toMatchObject({ input: "type", hidden: true, text: undefined })
})

test("14 of 20 pass, and the highest passed level counts", () => {
  const day = "2026-12-31"
  expect(needed(20)).toBe(14)
  expect([isPassed({ right: 14, total: 20 }), isPassed({ right: 13, total: 20 }), isPassed(undefined)]).toEqual([true, false, false])
  expect([reached({}), nextLevel({})]).toEqual([undefined, "A0"])
  const some = { A0: { right: 4, total: 20, day }, A2: { right: 15, total: 20, day }, B1: { right: 9, total: 20, day } }
  expect([reached(some), nextLevel(some)]).toEqual(["A2", "B1"])
  expect(nextLevel({ B2: { right: 20, total: 20, day } })).toBeUndefined()
  expect(mergeResults(some, { A2: { right: 3, total: 20, day }, B1: { right: 10, total: 20, day } })).toEqual({ ...some, B1: { right: 10, total: 20, day } })
})

test("damaged stored tests are left out", () => {
  const day = "2026-12-31"
  expect(parseResults({ A0: { right: 2, total: 1, day }, A1: { right: 1, total: 2, day: "x" }, A2: null, B1: { right: 1, total: 2, day, more: 1 } })).toEqual({ B1: { right: 1, total: 2, day } })
  for (const value of [null, 7, [], "x"]) expect(parseResults(value)).toEqual({})
  expect(parseRun(run({ answers: ["0"] }))).toEqual(run({ answers: ["0"] }))
  for (const value of [undefined, {}, run({ level: "C1" as "A1" }), run({ answers: [1] as unknown as string[] }), run({ seed: 0.5 })]) expect(parseRun(value)).toBeUndefined()
})
