import { expect, test } from "bun:test"
import { quickReply, usableAnswer } from "../src/learning/followup"
import { target } from "../src/learning/token"

test("the next line answers the last message of the tutor", () => {
  const answer = (reply: string) => quickReply(reply, 0)?.text
  expect(answer("Хорошо, спасибо! А у тебя?")).toBe("У меня тоже всё хорошо.")
  expect(answer("Привет! Как дела?")).toBe("Хорошо, спасибо! А у тебя?")
  expect(answer("Как ты себя чувствуешь?")).toBe("Хорошо, спасибо! А у тебя?")
  expect(answer("Хорошо. Увидимся завтра!")).toBe("До встречи!")
  expect(answer("До свидания! Удачной поездки!")).toBe("До встречи!")
  expect(answer("Конечно, я могу тебе помочь.")).toBe("Большое спасибо!")
  expect(answer("Хорошо, пока!")).toBe("До встречи!")
  expect(answer("Пока-пока!")).toBe("До встречи!")
  expect(answer("Пока нет.")).toBe("Интересно! Расскажи ещё.")
  expect(answer("Нет, я не могу помочь.")).toBe("Интересно! Расскажи ещё.")
  expect(answer("Я пью чай.")).toBe("Интересно! Расскажи ещё.")
  expect(quickReply("Я пью чай.", 1)).not.toEqual(quickReply("Я пью чай.", 0))
  // Every other question is for the chat model.
  for (const question of ["Я люблю чай. А ты?", "Отлично! Я люблю джаз. А ты?", "Я хорошо готовлю. А ты?", "Как зовут твою собаку?", "Тебе нужна помощь?", "Где ты живёшь?"]) expect(answer(question)).toBeUndefined()
})

test("answers of the model are short, new and in the learner's name", () => {
  expect(usableAnswer("I love jazz. It is great. Yes.", "What music do you like?")).toBe("I love jazz.")
  expect(usableAnswer("Alex: Yes, please! With milk.", "Do you want coffee?")).toBe("Yes, please! With milk.")
  expect(usableAnswer("I am drinking tea.", "I am drinking tea. And you?")).toBeUndefined()
  expect(usableAnswer("The capital is Moscow.", "I live in Moscow. What is the capital of Russia?")).toBe("The capital is Moscow.")
  expect(usableAnswer("Your dog is small.", "Nice! What does your dog look like?")).toBe("My dog is small.")
  expect(usableAnswer("Masha is nice.", "Who is nice?")).toBeUndefined()
  expect(usableAnswer("", "Who is nice?")).toBeUndefined()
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
  ]) expect(target.byWoman(text)).toBe(expected)
})
