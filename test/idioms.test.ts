import { expect, test } from "bun:test"
import { chat as german } from "../src/courses/de/chat"
import { target } from "../src/courses/de/target"
import { chat as russian } from "../src/courses/ru/chat"
import { spoken, tidy } from "../src/learning/idioms"

const parts = (text: string, { friendly } = german) => spoken(text, friendly!.idioms).map((part) => ("own" in part ? "=" + part.own : part.text))

test("idioms do not reach the translator", () => {
  expect(parts("I’m good, thanks. How about you?")).toEqual(["I’m doing well, thanks.", "=Und dir?"])
  expect(parts("I’m good, thanks. How about you?", russian)).toEqual(["I’m doing well, thanks.", "=А у тебя?"])
  expect(parts("Hi! I'm doing well, thanks for asking. What about you?")).toEqual(["Hi! I'm doing well, thanks.", "=Und dir?"])
  expect(parts("I’m also good.")).toEqual(["I’m also doing well."])
  expect(parts("I’m pretty good.")).toEqual(["I’m doing pretty well."])
  expect(parts("I’m a good cook. How about you?")).toEqual(["I’m a good cook.", "=Und du?"])
  expect(parts("I live in Berlin. And you?")).toEqual(["I live in Berlin.", "=Und du?"])
  expect(parts("Good morning! How about you?")).toEqual(["Good morning!", "=Wie geht es dir?"])
  expect(parts("My day was good. How about you? I want to know.")).toEqual(["My day was good.", "=Und bei dir?", "I want to know."])
  expect(parts("You’re welcome! That’s great to hear.")).toEqual(["=Gern geschehen!", "=Das freut mich!"])
  expect(parts("You know, I’m new here. What’s on your mind?")).toEqual(["I’m new here.", "=Woran denkst du gerade?"])
})
test("everything else stays as the model wrote it", () => {
  for (const text of ["Berlin has 3.7 million people. I like it.", "How about we grab coffee sometime?", "I’m good at math.", "What’s on your mind today?", "You know that.", "Hello"]) expect(parts(text)).toEqual([text])
})
test("a translation keeps its last sign and its capital letters", () => {
  expect(tidy("gut! Über was denkst du nach", "Good! What are you thinking about?")).toBe("Gut! Über was denkst du nach?")
  expect(tidy("Я живу в Берлине. а ты?", "I live in Berlin. And you?")).toBe("Я живу в Берлине. А ты?")
})
test("German friends say du at the end of a clause as well", () => {
  const { informal } = german.friendly!
  expect(informal("Ich möchte wissen, was Sie wissen wollen.")).toBe("Ich möchte wissen, was du wissen willst.")
  expect(informal("Danke, dass Sie gefragt haben.")).toBe("Danke, dass du gefragt hast.")
  expect(informal("Ich weiß, was Sie denken. Haben Sie Zeit?")).toBe("Ich weiß, was du denkst. Hast du Zeit?")
  expect(informal("Wenn Sie Zeit haben, komm vorbei.")).toBe("Wenn du Zeit hast, komm vorbei.")
  expect(informal("Möchten Sie Kaffee haben?")).toBe("Möchtest du Kaffee haben?")
  expect(informal("Wollen Sie Lehrer werden?")).toBe("Willst du Lehrer werden?")
  expect(informal("Guten Morgen! Wie gehts?")).toBe("Guten Morgen! Wie geht’s?")
  expect(informal("Ich kann Sie verstehen.")).toBe("Ich kann dich verstehen.")
})
test("Marie is a Lehrerin", () => {
  expect(target.byWoman("Ich bin Lehrer in Berlin. Du bist Lehrer.")).toBe("Ich bin Lehrerin in Berlin. Du bist Lehrer.")
})
test("everything has its dots and everybody has none", () => {
  const { informal } = russian.friendly!
  expect(informal("Все хорошо.", "It's all good.")).toBe("Всё хорошо.")
  expect(informal("Я все понимаю.", "I understand everything.")).toBe("Я всё понимаю.")
  expect(informal("Я работаю все время.", "I work all the time.")).toBe("Я работаю всё время.")
  expect(informal("Все мои друзья здесь.", "All my friends are here.")).toBe("Все мои друзья здесь.")
  expect(informal("Все люди здесь.", "All people are here.")).toBe("Все люди здесь.")
  expect(informal("Все это хорошо.", "All of it is good.")).toBe("Всё это хорошо.")
  expect(informal("Все любят пиццу.", "Everyone likes pizza.")).toBe("Все любят пиццу.")
  expect(informal("Мы все любим музыку. Все равно.", "We all love music. All the same.")).toBe("Мы все любим музыку. Всё равно.")
  expect(informal("Весь день все спали.", "They're all asleep.")).toBe("Весь день все спали.")
})
