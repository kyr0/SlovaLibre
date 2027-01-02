import { expect, test } from "bun:test"
import { loadTexts, meaning, t, type Key } from "../src/i18n"
import { linesIn } from "../src/dialogues/script"
import { glossary, lessons, type Phrase } from "../src/learning/content"
import { cast, genderOf, personalize, readerOf, roleName, type Gender } from "../src/learning/gender"

await loadTexts("de")
const find = (id: string) => lessons.find((l) => l.id === id)!
const written = (p: Phrase) => [p.text, meaning(p, "en"), meaning(p, "de")]

test("the original cast reproduces every written line, in every language", () => {
  for (const lesson of lessons) {
    const same = personalize(lesson, genderOf(lesson.speakers[0]))
    expect(same.speakers).toEqual(lesson.speakers)
    expect(same.lines.map((p) => p.text)).toEqual(lesson.lines.map((p) => p.text))
    for (const lang of ["en", "de"] as const) expect(same.lines.map((p) => meaning(p, lang))).toEqual(lesson.lines.map((p) => meaning(p, lang)))
  }
})

test("each listed form stands once in its line", async () => {
  for (const lang of ["ru", "en", "de"] as const) {
    const { texts, forms } = await linesIn(lang)
    for (const [id, [, m, f]] of Object.entries(forms)) {
      const line = texts.get(id) ?? ""
      const hits = [...new Set([m, f])].reduce((n, v) => n + (line.match(new RegExp(`(?<!\\p{L})${v}(?!\\p{L})`, "gu"))?.length ?? 0), 0)
      expect([lang, id, hits]).toEqual([lang, id, 1])
    }
  }
})

test("teacher and learner play their own gender in label, grammar and address", () => {
  for (const lesson of lessons) {
    const all = personalize(lesson, "f", "f").speakers
    expect(all.some((role) => ["man", "boy", "dad", "teenBoy", "partnerM"].includes(role))).toBeFalse()
  }
  expect(cast("man", "f")).toBe("woman")
  expect(t(roleName("waiter", "f") as Key, undefined, "de")).toBe("Kellnerin")
  const fall = personalize(find("kid-fall"), "f", "m")
  expect(fall.speakers).toEqual(["girl", "dad"])
  expect(written(fall.lines[0])).toEqual(["Пап, я упала!", "Dad, I fell!", "Papa, ich bin hingefallen!"])
  expect(fall.lines[5].text).toBe("Хорошо, я буду осторожен.")
  expect(written(personalize(find("care-clinic"), "f", "m").lines[2]).slice(0, 2)).toEqual(["Иванова. Я у вас впервые.", "Ivanova. It’s my first time here."])
  expect(written(personalize(find("trip-hotel"), "m").lines[2])).toEqual(["Иван Белов, на две ночи.", "Ivan Belov, for two nights.", "Iwan Below, für zwei Nächte."])
  expect(written(personalize(find("trip-hotel"), "f").lines[2])).toEqual(["Анна Белова, на две ночи.", "Anna Belova, for two nights.", "Anna Belowa, für zwei Nächte."])
  // The German names of jobs differ, even where the Russian word is the same.
  const job = (teacher: Gender, learner: Gender) => personalize(find("basic-job"), teacher, learner).lines.slice(1, 3).map((p) => [p.text, meaning(p, "de")])
  expect(job("f", "m")).toEqual([["Я врач. А ты?", "Ich bin Arzt. Und du?"], ["Я учительница.", "Ich bin Lehrerin."]])
  expect(job("m", "f")).toEqual([["Я врач. А ты?", "Ich bin Ärztin. Und du?"], ["Я учитель.", "Ich bin Lehrer."]])
  const packing = personalize(find("trip-packing"), "m", "f")
  expect(packing.lines.map((p) => p.text)).toContain("Ты уже собрала чемодан?")
  expect(packing.lines[3].text).toBe("А ты взял паспорта?")
  expect(packing.lines[4].text).toBe("Ой, чуть не забыл!")
})

test("every word a learner can say from the dialogues has a translation, in any role and without ё", () => {
  for (const lesson of [...lessons.map((l) => personalize(l, "f", "f")), ...lessons.map((l) => personalize(l, "m", "m"))])
    for (const part of lesson.lines.flatMap((p) => [...glossary(p.text), ...glossary(p.text.replaceAll("ё", "е"))]))
      if (part.word) expect(part.card).toBeDefined()
  expect(glossary("Привет, абракадабра!").map((p) => [p.text, !!p.card])).toEqual([
    ["Привет", true],
    [", ", false],
    ["абракадабра", false],
    ["!", false],
  ])
})

test("Masha reads the learner's lines for a woman and Maxim for a man, whoever teaches", () => {
  const lesson = find("cafe")
  for (const teacher of ["f", "m"] as const) {
    expect(readerOf(lesson, lesson.lines[0].id, teacher, "m")).toBe(teacher)
    expect(readerOf(lesson, lesson.lines[1].id, teacher, "m")).toBe("m")
    expect(readerOf(lesson, lesson.lines[1].id, teacher, "f")).toBe("f")
    expect(readerOf(lesson, "word-elsewhere", teacher, "f")).toBe(teacher)
  }
})
