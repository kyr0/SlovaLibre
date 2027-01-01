import { test, expect } from "bun:test"
import { lessons, cardsFor } from "../src/learning/content"
import { Dialogue, version } from "../src/learning/dialogue"

test("all dialogues alternate one teacher turn and one reply until complete", () => {
  for (const lesson of lessons) {
    const d = new Dialogue(lesson)
    for (let n = 0; n < 6; n += 2) {
      expect(d.turn).toBe(n)
      expect(d.lastVisible).toBe(n + 1)
      expect(d.expected).toBe(lesson.lines[n + 1])
      expect(d.answer(" ")).toBeFalse()
      expect(d.answer(lesson.lines[n + 1].text.toUpperCase())).toBeTrue()
      expect(d.accept()).toBeFalse()
    }
    expect(d.finished).toBeTrue()
    expect(d.answer("ещё")).toBeFalse()
    expect(d.replies.length).toBe(3)
  }
})
test("a reply keeps its text and recording, and a wrong one can be accepted", () => {
  const d = new Dialogue(lessons.find((l) => l.id === "cafe")!)
  const audio = [new Int16Array([27, 330, 510])]
  expect(d.answer("Нет, спасибо", audio)).toBeFalse()
  expect(d.turn).toBe(0)
  expect(d.retry).toBeTrue()
  expect(d.replies[0].text).toBe("Нет, спасибо")
  expect(d.answer("Можно меню пожалуйста")).toBeTrue()
  expect(d.replies[0].audio).toBe(audio)
  expect(d.answer("", audio)).toBeFalse()
  expect(d.replies).toHaveLength(2)
  expect(d.answer("Не знаю")).toBeFalse()
  expect(d.accept()).toBeTrue()
  expect(d.accept()).toBeFalse()
  expect(d.turn).toBe(4)
})
test("a dialogue succeeds when every line was right in the end, not with a skipped one", () => {
  const { lines } = lessons[0]
  const play = (skip: boolean) => {
    const d = new Dialogue(lessons[0])
    for (let i = 1; i < lines.length; i += 2) {
      expect(d.succeeded).toBeFalse()
      if (i === 1) d.answer("Не знаю")
      if (i > 1 || !skip) d.answer(lines[i].text)
      else d.accept()
    }
    expect(d.finished).toBeTrue()
    return d.succeeded
  }
  expect(play(false)).toBeTrue()
  expect(play(true)).toBeFalse()
})
test("both teachers have separate, reviewable introductions", () => {
  for (const [id, line, text] of [
    ["hello", 0, "Привет, я Максим!"],
    ["basic-name", 4, "А меня зовут Максим!"],
  ] as const) {
    const lesson = lessons.find((l) => l.id === id)!
    const teacher = version(lesson.lines[line], "m")
    expect(teacher.text).toBe(text)
    expect(cardsFor("lesson", lesson, new Map([[teacher.id, 1]]))).toContainEqual(teacher)
    expect(version(lesson.lines[line], "f")).toBe(lesson.lines[line])
  }
})
