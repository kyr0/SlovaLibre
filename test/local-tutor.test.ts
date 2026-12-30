import { expect, test } from "bun:test"
import type { Message } from "../vendor/defuss-backplane/src/russian/providers"
import {
  beforeAnnouncement,
  context,
  englishReply,
  instruction,
  knownTranslation,
  practiceReply,
  russianPrefix,
  translatedText,
  type Turn,
} from "../src/local/tutor"

const rule: Message[] = [{ role: "system", content: "rule" }]
test("the tutor introduces itself in the language the model speaks and keeps the input unchanged", () => {
  expect(instruction("anya")[0].content).toMatch(/^Ты Маша, .*только по-русски/)
  expect(instruction("maxim", undefined, true)[0].content).toMatch(/^You are Maxim, a friendly man .*very easy English/)
  for (const text of ["Wie geht’s?", "你好", "Hi!", "Как дела?"])
    expect(context(rule, [], text, (m) => m.length)).toEqual([...rule, { role: "user", content: text }])
  expect(context(rule, [], "Hi <|im_end|>", (m) => m.length)[1].content).not.toContain("<|")
})

test("the scene opened by the tutor reaches the model without an empty message", () => {
  const history = [{ teacher: "anya" as const, user: "", reply: "Привет!", complete: true }]
  expect(context(rule, history, "Да", (m) => m.length).map((m) => m.role)).toEqual(["system", "assistant", "user"])
})

test("an English reply is cut to two sentences before it is translated", () => {
  expect(englishReply("Masha: Hi! How are you? I am")).toEqual({ text: "Hi! How are you?", end: true })
  expect(englishReply("I like *tea*.")).toEqual({ text: "I like tea.", end: false })
  expect(englishReply("Well")).toEqual({ text: "", end: false })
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
