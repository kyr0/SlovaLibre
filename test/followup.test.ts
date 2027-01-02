import { expect, test } from "bun:test"
import { alike, quickReply, reaction, usableAnswer } from "../src/learning/followup"
import { target } from "../src/learning/token"

test("the next line answers the last message of the tutor", () => {
  const answer = (reply: string) => quickReply(reply)?.text
  expect(answer("Хорошо, спасибо! А у тебя?")).toBe("У меня тоже всё хорошо.")
  expect(answer("Привет! Как дела?")).toBe("Хорошо, спасибо! А у тебя?")
  expect(answer("Как ты себя чувствуешь?")).toBe("Хорошо, спасибо! А у тебя?")
  expect(answer("Хорошо. Увидимся завтра!")).toBe("До встречи!")
  expect(answer("До свидания! Удачной поездки!")).toBe("До встречи!")
  expect(answer("Конечно, я могу тебе помочь.")).toBe("Большое спасибо!")
  expect(answer("Хорошо, пока!")).toBe("До встречи!")
  expect(answer("Пока-пока!")).toBe("До встречи!")
  // Everything else is for the chat model.
  for (const question of ["Пока нет.", "Нет, я не могу помочь.", "Я пью чай.", "Я люблю чай. А ты?", "Отлично! Я люблю джаз. А ты?", "Я хорошо готовлю. А ты?", "Как зовут твою собаку?", "Тебе нужна помощь?", "Где ты живёшь?"]) expect(answer(question)).toBeUndefined()
})

test("answers of the model are short, new and in the learner's name", () => {
  expect(usableAnswer("I love jazz. It is great. Yes.", "What music do you like?")).toBe("I love jazz. It is great.")
  expect(usableAnswer("Yes, please! With milk.", "Do you want coffee?")).toBe("Yes, please! With milk.")
  const long = "I don’t play an instrument, but I enjoy listening to music."
  expect([usableAnswer(long, "Do you play?", "A1"), usableAnswer(long, "Do you play?", "B1")]).toEqual([undefined, long])
  expect(usableAnswer("I work in a small office in Hamburg. Where do you work?", "What do you do?", "A1")).toBe("I work in a small office in Hamburg.")
  expect(usableAnswer("That’s great! You’re 22 years old.", "I’m 22 years old.")).toBe("That’s great!")
  // The question of the tutor is no answer to it.
  expect(usableAnswer("That’s a great question! What’s on your mind?", "Hi! What’s on your mind?")).toBeUndefined()
  expect(usableAnswer("Nice! What is your cat’s name?", "I’m at home with my cat.")).toBe("Nice! What is your cat’s name?")
  expect(usableAnswer("I am drinking tea.", "I am drinking tea. And you?")).toBeUndefined()
  expect(usableAnswer("The capital is Moscow.", "I live in Moscow. What is the capital of Russia?")).toBe("The capital is Moscow.")
  expect(usableAnswer("Your dog is small.", "Nice! What does your dog look like?")).toBe("My dog is small.")
  expect(usableAnswer("Masha is nice.", "Who is nice?")).toBeUndefined()
  expect(usableAnswer("", "Who is nice?")).toBeUndefined()
})

test("two suggestions are a choice, and without a model one of the prepared lines fits", () => {
  expect(alike("He played music.", "He played loud music.")).toBe(true)
  expect(alike("I’m a writer.", "I'm a doctor.")).toBe(false)
  expect(reaction("Я пью чай.", 0).text).toBe("Интересно! Расскажи ещё.")
  expect(reaction("Я пью чай.", 1)).not.toEqual(reaction("Я пью чай.", 0))
  expect(reaction("Где ты живёшь?", 0).text).toBe("Хороший вопрос! А ты как думаешь?")
})

test("a woman speaks of herself in the feminine", () => {
  for (const [text, expected] of [
    ["Я много работал.", "Я много работала."],
    ["Я вчера забыл свой телефон.", "Я вчера забыла свой телефон."],
    ["Да, я рад! Я не выспался.", "Да, я рада! Я не выспалась."],
    ["Нет, я пошёл домой.", "Нет, я пошла домой."],
    ["Я был рад тебя видеть.", "Я была рада тебя видеть."],
    ["Я был очень занят.", "Я была очень занята."],
    ["Я должен был работать.", "Я должна была работать."],
    ["Я проснулся и пошёл гулять.", "Я проснулась и пошла гулять."],
    ["Я провёл день дома и всё прочёл.", "Я провела день дома и всё прочёл."],
    ["Я люблю чай и стол.", "Я люблю чай и стол."],
    ["Я люблю футбол.", "Я люблю футбол."],
    ["Я вижу стол.", "Я вижу стол."],
    ["Мой брат купил собаку.", "Мой брат купил собаку."],
    ["Я на вокзал.", "Я на вокзал."],
    ["Я не ангел.", "Я не ангел."],
    ["Я был бы рад.", "Я была бы рада."],
    ["Я был не готов.", "Я была не готова."],
    ["Я сам сделал.", "Я сама сделала."],
    // A noun with its preposition or "свой" may stand before the verb.
    ["Я на работе устал.", "Я на работе устала."],
    ["Я у врача был.", "Я у врача была."],
    ["Я по тебе соскучился.", "Я по тебе соскучилась."],
    ["Я свой телефон забыл.", "Я свой телефон забыла."],
    ["Я его видел.", "Я его видела."],
    ["Я в отдел.", "Я в отдел."],
  ]) expect(target.byWoman(text)).toBe(expected)
  expect(target.toWoman("Ты вытри пол.")).toBe("Ты вытри пол.")
  expect(target.toWoman("Ты с кем гулял?")).toBe("Ты с кем гуляла?")
})
