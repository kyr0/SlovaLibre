import { expect, test } from "bun:test"
import { asked } from "../src/courses/ru/questions"
import { habits } from "../src/local/habits"

test("a question behind a call or an answer becomes a sentence of its own", () => {
  expect(asked("Пап, где мыло?")).toBe("Пап. Где мыло?")
  expect(asked("Привет, как день прошёл?")).toBe("Привет. Как день прошёл?")
  expect(asked("Доброе утро, как дела?")).toBe("Доброе утро. Как дела?")
  expect(asked("До пяти, а что?")).toBe("До пяти. А что?")
  expect(asked("Пап, что делать, когда холодно?")).toBe("Пап. Что делать, когда холодно?")
  expect(asked("Извините, который час?")).toBe("Извините. Который час?")
})
test("the word that a question is about gets a mark", () => {
  expect(asked("С какого пути поезд в Тулу?")).toBe("С ^какого пути поезд в Тулу?")
  expect(asked("А сейчас который час?")).toBe("А сейчас ^который час?")
  expect(asked("Я живу в Москве. А ты где живёшь?")).toBe("Я живу в Москве. А ты ^где живёшь?")
  expect(asked("С собой или здесь?")).toBe("С ^собой или здесь?")
  expect(habits.ru!.say!("Пешком или на велосипеде?")).toBe("^Пешком или на велосипеде?")
})
test("other questions and sentences stay as they are", () => {
  for (const text of ["Где мыло?", "А где мыло?", "Знаешь, где мыло?", "Вы знаете, где метро?", "Ты читал, что кофе полезен?", "Ты видел книгу, которая на столе?", "Это дом, в котором ты живёшь?", "Он такой же как ты?", "Устал, что ли?", "Ты любишь кофе?", "Я знаю, где мыло.", "Чай или кофе."]) expect(asked(text)).toBe(text)
})
