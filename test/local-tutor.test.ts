import { expect, test } from "bun:test"
import type { Message } from "../src/local/lfm"
import { lessons } from "../src/learning/content"
import { feminine1st, feminine2nd } from "../src/learning/gender"
import { usableAnswer } from "../src/learning/followup"
import { informal } from "../src/local/translate"
import {
  beforeAnnouncement,
  briefing,
  context,
  englishReply,
  instruction,
  knownTranslation,
  learnerPart,
  practiceReply,
  russianPrefix,
  smallTalk,
  translatedText,
  type Turn,
} from "../src/local/tutor"

const rule: Message[] = [{ role: "system", content: "rule" }]
test("one plain instruction starts the chat and the input stays unchanged", () => {
  expect(instruction("anya", undefined, true).slice(0, 1)).toEqual([
    { role: "system", content: "You are Masha, a teacher from Moscow. You are having a normal chat with a friend. Он учит русский всего три дня. Пиши только одно короткое предложение, простыми словами, в настоящем времени. Answer in English, then always end with a new question." },
  ])
  // Easy examples show the model how to speak at A1. After a question they answer it first.
  expect(instruction("anya", undefined, true, "A1").at(-1)).toEqual({ role: "assistant", content: "Nice, is the cat big?" })
  expect(instruction("anya", undefined, true, "A1", true)[2]).toEqual({ role: "assistant", content: "I drink tea, and you?" })
  expect(instruction("maxim", undefined, true, "B2")).toHaveLength(1)
  expect(instruction("maxim", undefined, true, "B2")[0].content).toContain("до трёх предложений")
  expect(instruction("maxim", undefined, false, "B2")[0].content).toContain("до трёх предложений")
  expect(instruction("maxim", lessons[0], true)[0].content).toContain(`The scene is: ${lessons[0].en}.`)
  expect(instruction("anya")[0].content).toMatch(/^Ты Маша, .*только по-русски/)
  for (const text of ["Wie geht’s?", "你好", "Hi!", "Как дела?"])
    expect(context(rule, [], text, (m) => m.length)).toEqual([...rule, { role: "user", content: text }])
  expect(context(rule, [], "Hi <|im_end|>", (m) => m.length)[1].content).not.toContain("<|")
})

test("the scene opened by the tutor reaches the model without an empty message", () => {
  const history = [{ teacher: "anya" as const, user: "", reply: "Привет!", complete: true }]
  expect(context(rule, history, "Да", (m) => m.length).map((m) => m.role)).toEqual(["system", "assistant", "user"])
})

test("trim context by whole completed pairs and keep translations out of the model input", () => {
  const history: Turn[] = [
    { teacher: "maxim", user: "Hallo", reply: "Привет!", complete: true },
    { teacher: "anya", user: "Tea?", reply: "Да.", complete: true, translations: { de: "Ja." } },
    { teacher: "anya", user: "interrupted", reply: "Н", failed: true },
  ]
  expect(context(rule, history, "Coffee?", (m) => m.length, 4).map((m) => m.content)).toEqual([
    "rule",
    "Tea?",
    "Да.",
    "Coffee?",
  ])
  expect(() => context(rule, history, "Coffee?", (m) => m.length, 1)).toThrow(RangeError)
})

test("stream only short Russian text, even across token boundaries and language switches", () => {
  expect(russianPrefix("Маша: Прив�").text).toBe("Прив")
  expect(russianPrefix("Приве́т! Как дела? Третья фраза.")).toEqual({ text: "Привет! Как дела?", end: true })
  expect(russianPrefix("Hello").text).toBe("")
  expect(russianPrefix("Да! Yes.")).toEqual({ text: "Да!", end: true })
  expect(russianPrefix("Я люблю чай.\nEnglish.").text).toBe("Я люблю чай.")
  expect(russianPrefix("Я ".repeat(20)).end).toBe(true)
})

test("an English reply ends with its first question", () => {
  expect(englishReply("Masha: Hi! I'm doing well, thanks for asking. How about you? Any plans?")).toBe("Hi! How about you?")
  expect(englishReply("It has 3.7 million people. It is big. It is old. It is nice. Do you like it?")).toBe("It has 3.7 million people. It is big.")
  expect(englishReply("Good night!\n\nWhat's up?")).toBe("Good night!")
  expect(englishReply("I like the")).toBe("")
  // A learner of level A1 gets one sentence.
  expect(englishReply("That's great! What's your day like?", 1)).toBe("That's great, what's your day like?")
  expect(englishReply("I live in Moscow. It is big.", 1)).toBe("I live in Moscow.")
  expect(englishReply("Hamburg is a great city, but Moscow is close. Which city are you from?", 1)).toBe("Which city are you from?")
  // A question beyond the last allowed sentence takes its place.
  expect(englishReply("Great! Italy is nice. It is warm. Where do you want to go? And when?", 2)).toBe("Great! Where do you want to go?")
  expect(englishReply("Great! Italy is nice. It is warm. Where do you want to go? And when?", 3)).toBe("Great! Italy is nice. Where do you want to go?")
})

test("a greeting is not said twice, so it cannot replace the answer", () => {
  // The reply to "Well, okay, how about you?" in a chat that had begun with a greeting. At A1 only "Hello!" was left of it.
  expect(englishReply("Hello! I'm just going to sleep.", 1, true)).toBe("I'm just going to sleep.")
  expect(englishReply("Hi there! Hello! What do you do today?", 1, true)).toBe("What do you do today?")
  expect(englishReply("Hello! I'm fine.", 2)).toBe("Hello! I'm fine.")
  expect(englishReply("I like tea. Is there anything else I can help you with?", 2, true)).toBe("I like tea.")
})

test("the answer to how are you gets an answer, only right after the question", () => {
  const how = "Привет! Как дела?"
  expect(smallTalk("Ну, нормально, а у тебя?", how)?.ru).toBe("Хорошо, спасибо! Что ты делаешь сегодня?")
  expect(smallTalk("Хорошо", how)?.ru).toBe("Здорово! Что ты делаешь сегодня?")
  expect(smallTalk("Не очень", how)?.ru).toBe("Жаль! Что случилось?")
  expect(smallTalk("Хорошо", "Ты любишь чай?")).toBeUndefined()
})

test("the model gets the whole chat, and what the learner told about themselves again before a question about it", () => {
  const facts = ["My dog is called Rex.", "My sister lives in Berlin."]
  const past = [...facts, ...Array.from({ length: 9 }, (_, i) => `I like number ${i}.`)].map((user): Turn => ({ user, reply: "Nice!", teacher: "maxim", complete: true }))
  const count = (messages: Message[]) => messages.reduce((sum, { content }) => sum + content.length / 4, 0)
  const all = briefing(past, "I am tired.", "maxim", undefined, "A2", count).map(({ content }) => content)
  for (const { user } of past) expect(all).toContain(user)
  expect(all.at(-1)).toBe("I am tired.")
  // At A1 the model otherwise only comments. A question of the learner stays as it is.
  expect(briefing(past, "I am tired.", "maxim", undefined, "A1", count).at(-1)!.content).toBe("I am tired. Ask me about it.")
  const asked = briefing(past.slice(0, 5), "What is my dog called?", "maxim", undefined, "A1", count).at(-1)!.content
  expect(asked).toStartWith(facts.join(" "))
  expect(asked).toEndWith("What is my dog called?")
})

test("for a suggestion the model plays the learner", () => {
  expect(learnerPart("I have a dog.", "What is his name?", "B1").map((m) => [m.role, m.content]).slice(1)).toEqual([["assistant", "I have a dog."], ["user", "What is his name?"]])
  expect(learnerPart("", "Hi!", "B1")).toHaveLength(2)
  // At A1 the suggested answers are as easy as the replies.
  expect(learnerPart("", "Hi!", "A1").map((m) => m.content)).toContain("I am at home.")
  expect(usableAnswer("It has about 3.7 million people.", "How big is Berlin?")).toBe("It has about 3.7 million people.")
})

test("translated sentences are informal and fit both genders", () => {
  expect(informal("Какое ваше любимое хобби? Где Ваша книга? Важно!")).toBe("Какое твоё любимое хобби? Где Твоя книга? Важно!")
  expect(feminine2nd("Что ты видел вчера?")).toBe("Что ты видела вчера?")
  expect(feminine2nd("Я устал. Ты любишь футбол?")).toBe("Я устал. Ты любишь футбол?")
  expect(feminine1st("Вчера я пошел в парк. Что ты видел?")).toBe("Вчера я пошла в парк. Что ты видел?")
})

test("an announced answer is dropped before it can be read aloud", () => {
  expect(beforeAnnouncement("Вот пример ответа.")).toBe("")
  expect(beforeAnnouncement("Я люблю чай. Вот ответ")).toBe("Я люблю чай.")
  expect(beforeAnnouncement("Да, и вот перевод")).toBe("")
  expect(beforeAnnouncement("Вот меню.")).toBeUndefined()
})

test("practice phrases have both translations, model translation failures stay visible", () => {
  for (const lang of ["en", "de"] as const) {
    for (const input of ["hello", "Wie geht es dir?", "Reisen", "dinner", "…", "Wie heißt du?"]) {
      const phrase = practiceReply(input, "maxim")
      expect(knownTranslation(phrase.ru, lang)).toBe(phrase[lang])
    }
    expect(knownTranslation("Я несу синий чемодан.", lang)).toBeUndefined()
  }
  expect(translatedText("Übersetzung: „Ich mag Tee.“")).toBe("Ich mag Tee.")
  expect(translatedText("I like tea.")).toBe("I like tea.")
  for (const raw of ["", "Я люблю чай.", "I love чай", "<tag>", "I'm sorry."]) {
    expect(() => translatedText(raw)).toThrow()
  }
})
