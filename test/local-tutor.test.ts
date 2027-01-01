import { expect, test } from "bun:test"
import type { Message } from "../src/local/lfm"
import { lessons } from "../src/learning/content"
import { target } from "../src/learning/token"
import { lessonTitle, loadTexts, meaning } from "../src/i18n"
import { usableAnswer } from "../src/learning/followup"
import { course } from "../src/courses/chosen"
import {
  beforeAnnouncement,
  context,
  englishReply,
  instruction,
  knownTranslation,
  learnerPart,
  practiceReply,
  smallTalk,
  speakable,
  translatedText,
  type Turn,
} from "../src/local/tutor"

await loadTexts("de")
const rule: Message[] = [{ role: "system", content: "rule" }]
test("the model hears who it is, how to write and one exchange that is no greeting", () => {
  expect(instruction("f", undefined, true)).toEqual([
    { role: "system", content: 'Your name is Masha. You are a teacher and live in Moscow. You are chatting with me. Say "I" about yourself and "you" about me. Answer my questions, and ask about what I tell you. When I say hello, say hello and ask how I am. Write one short sentence with very easy words.' },
    { role: "user", content: "Do you have time?" },
    { role: "assistant", content: "Yes, I have time. Let’s talk!" },
  ])
  expect(instruction("m", undefined, true, "B2")[0].content).toContain("Your name is Maxim. You are a young man and live in Moscow.")
  expect(instruction("m", undefined, true, "B2")[0].content).toContain("two or three sentences")
  // A scene opens with a line of its own.
  const scene = instruction("m", lessons[0], true)
  expect(scene).toHaveLength(1)
  expect(scene[0].content).toContain(`The scene is: ${lessonTitle(lessons[0], "en")}.`)
  expect(instruction("m", undefined, false, "B2")[0].content).toContain("до трёх предложений")
  expect(instruction("f")[0].content).toMatch(/^Ты Маша, .*только по-русски/)
})

test("nothing is added to what the learner writes", () => {
  // A hidden "Ask me about it." once stood after each statement, and earlier statements before each question.
  const past: Turn[] = [{ user: "I have a dog.", reply: "Nice!", teacher: "m", complete: true }, { user: "I'm good.", reply: "Great!", teacher: "m", complete: true }]
  for (const text of ["How was your day?", "You're funny.", "I am tired.", "Wie geht’s?", "你好", "Как дела?"])
    expect(context(rule, past, text, (m) => m.length).map(({ content }) => content)).toEqual(["rule", "I have a dog.", "Nice!", "I'm good.", "Great!", text])
  expect(context(rule, [], "Hi <|im_end|>", (m) => m.length)[1].content).not.toContain("<|")
})

test("the scene opened by the tutor reaches the model without an empty message", () => {
  const history = [{ teacher: "f" as const, user: "", reply: "Привет!", complete: true }]
  expect(context(rule, history, "Да", (m) => m.length).map((m) => m.role)).toEqual(["system", "assistant", "user"])
})

test("trim context by whole completed pairs and keep translations out of the model input", () => {
  const history: Turn[] = [
    { teacher: "m", user: "Hallo", reply: "Привет!", complete: true },
    { teacher: "f", user: "Tea?", reply: "Да.", complete: true, translations: { de: "Ja." } },
    { teacher: "f", user: "interrupted", reply: "Н", failed: true },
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
  expect(speakable("Маша: Прив�").text).toBe("Прив")
  expect(speakable("Приве́т! Как дела? Третья фраза.")).toEqual({ text: "Привет! Как дела?", end: true })
  expect(speakable("Hello").text).toBe("")
  expect(speakable("Да! Yes.")).toEqual({ text: "Да!", end: true })
  expect(speakable("Я люблю чай.\nEnglish.").text).toBe("Я люблю чай.")
  expect(speakable("Я ".repeat(20)).end).toBe(true)
})

test("an English reply is what the model said, up to the number of sentences of the level", () => {
  expect(englishReply("Masha: Hi! I'm doing well, thanks for asking. How about you?", { most: 1 })).toBe("Hi! I'm doing well, thanks for asking.")
  expect(englishReply("It has 3.7 million people. It is big. It is old. Do you like it?", { most: 3 })).toBe("It has 3.7 million people. It is big. It is old.")
  // "Hey!" takes no place from the answer.
  expect(englishReply("Hey! I'm good, thanks. How about you? It is late.")).toBe("Hey! I'm good, thanks. How about you?")
  expect(englishReply("Good night! \n\nWhat's up?")).toBe("Good night!")
  // A text that stops at the limit of tokens loses its last words. A short answer without a full stop is complete.
  expect(englishReply("I like the")).toBe("")
  expect(englishReply("Masha", { ended: true })).toBe("Masha.")
  expect(englishReply("Max\n\nYou're welcome!")).toBe("Max.")
})

test("a greeting is not said twice, so it cannot replace the answer", () => {
  const before = ["Hello! How are you?"]
  // The reply to "Well, okay, how about you?" in a chat that had begun with a greeting. At A1 only "Hello!" was left of it.
  expect(englishReply("Hello! I'm just going to sleep.", { most: 1, before })).toBe("I'm just going to sleep.")
  expect(englishReply("Hi there! Hello! What do you do today?", { most: 1, before })).toBe("What do you do today?")
  expect(englishReply("Hello! I'm fine.")).toBe("Hello! I'm fine.")
  expect(englishReply("I like tea. Is there anything else I can help you with?", { before })).toBe("I like tea.")
})

test("the answer to how are you gets an answer, only right after the question", () => {
  const how = "Привет! Как дела?"
  expect(smallTalk("Ну, нормально, а у тебя?", how)?.text).toBe("Хорошо, спасибо! Что ты делаешь сегодня?")
  expect(smallTalk("Хорошо", how)?.text).toBe("Здорово! Что ты делаешь сегодня?")
  expect(smallTalk("Не очень", how)?.text).toBe("Жаль! Что случилось?")
  expect(smallTalk("Хорошо", "Ты любишь чай?")).toBeUndefined()
})

test("the tutor neither repeats itself nor calls the learner by its own name", () => {
  const before = ["Hi! What’s on your mind?", "I like tea."]
  expect(englishReply("That's nice! What's on your mind?", { before: ["What's on your mind?"] })).toBe("That's nice!")
  // After a greeting the question makes sense, after an answer it changes the topic.
  expect(englishReply("Hi! What's on your mind?")).toBe("Hi! What's on your mind?")
  expect(englishReply("Hamburg sounds nice! What's on your mind?")).toBe("Hamburg sounds nice!")
  // Better twice than nothing.
  expect(englishReply("I like tea.", { before })).toBe("I like tea.")
  expect(englishReply("Hi Mary! I'm good, thanks.", { name: "Mary" })).toBe("Hi! I'm good, thanks.")
  expect(englishReply("You're good, Mary. I'm here to help.", { name: "Mary" })).toBe("You're good.")
  expect(englishReply("I'm Mary, a teacher in Boston.", { name: "Mary" })).toBe("I'm Mary, a teacher in Boston.")
})

test("for a suggestion the model plays the learner and hears the whole chat", () => {
  const chat = [{ user: "", reply: "Hi!" }, { user: "I have a dog.", reply: "Nice!" }, { user: "His name is Rex.", reply: "How old is he?" }]
  for (const move of ["answer", "ask"] as const)
    expect(learnerPart(chat, move, "B1").slice(7)).toEqual([
      { role: "user", content: "Hi!" },
      { role: "assistant", content: "I have a dog." },
      { role: "user", content: "Nice!" },
      { role: "assistant", content: "His name is Rex." },
      { role: "user", content: "How old is he?" },
    ])
  expect(learnerPart(chat, "answer", "A1")[0].content).toBe("You are chatting with me. Answer my questions. Write one very short and easy sentence.")
  expect(learnerPart(chat, "ask", "B2")[0].content).toBe("You are chatting with me. Say what you think, and ask me a question. Write one or two natural sentences.")
  expect(usableAnswer("It has about 3.7 million people.", "How big is Berlin?")).toBe("It has about 3.7 million people.")
})

test("translated sentences are informal and fit both genders", () => {
  // Chrome's translator leaves out the first word now and then.
  for (const lead of ["Мой дорогой друг, ", "Дорогой друг, "]) expect((lead + "ты устал?").replace(course.chat.friendly!.lead, "")).toBe("ты устал?")
  expect(course.chat.friendly!.informal("Здравствуйте! Я Маша.")).toBe("Привет! Я Маша.")
  expect(course.chat.friendly!.informal("Какое ваше любимое хобби? Где Ваша книга? Важно!")).toBe("Какое твоё любимое хобби? Где Твоя книга? Важно!")
  expect(target.toWoman("Что ты видел вчера?")).toBe("Что ты видела вчера?")
  expect(target.toWoman("Я устал. Ты любишь футбол?")).toBe("Я устал. Ты любишь футбол?")
  expect(target.byWoman("Вчера я пошел в парк. Что ты видел?")).toBe("Вчера я пошла в парк. Что ты видел?")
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
      const phrase = practiceReply(input, "m")
      expect(knownTranslation(phrase.text, lang)).toBe(meaning(phrase, lang))
    }
    expect(knownTranslation("Я несу синий чемодан.", lang)).toBeUndefined()
  }
  expect(translatedText("Übersetzung: „Ich mag Tee.“", "de")).toBe("Ich mag Tee.")
  expect(translatedText("I like tea.", "de")).toBe("I like tea.")
  expect(() => translatedText("What's your dog's name?", "de", "What’s your dog’s name?")).toThrow()
  for (const raw of ["", "Я люблю чай.", "I love чай", "<tag>", "I'm sorry."]) {
    expect(() => translatedText(raw, "de")).toThrow()
  }
})
