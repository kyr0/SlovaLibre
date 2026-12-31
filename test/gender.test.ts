import { expect, test } from "bun:test"
import { glossary, lessons } from "../src/learning/content"
import { cast, forms, genderOf, personalize, readerOf, roleName, type Gender } from "../src/learning/gender"

const find = (id: string) => lessons.find((l) => l.id === id)!

test("the original cast reproduces every written line, so each listed form is the one in the text", () => {
  for (const lesson of lessons) {
    const same = personalize(lesson, genderOf(lesson.speakers[0]))
    expect(same.speakers).toEqual(lesson.speakers)
    expect(same.lines).toEqual(lesson.lines)
  }
  const ids = new Map(lessons.flatMap((l) => l.lines.map((p) => [p.id, p.ru] as const)))
  for (const [id, [, m, f]] of Object.entries(forms))
    expect(ids.get(id)?.match(/[а-яё]+/giu)?.filter((word) => word === m || word === f)).toHaveLength(1)
})

test("teacher and learner play their own gender in label, grammar and address", () => {
  for (const lesson of lessons) {
    const all = personalize(lesson, "f", "f").speakers
    expect(all.some((role) => ["man", "boy", "dad", "teenBoy", "partnerM"].includes(role))).toBeFalse()
  }
  expect(cast("man", "f")).toBe("woman")
  expect(roleName("waiter", "f")[1]).toBe("Kellnerin")
  const fall = personalize(find("kid-fall"), "f", "m")
  expect(fall.speakers).toEqual(["girl", "dad"])
  expect(fall.lines[0]).toMatchObject({ ru: "Пап, я упала!", en: "Dad, I fell!", de: "Papa, ich bin hingefallen!" })
  expect(fall.lines[5].ru).toBe("Хорошо, я буду осторожен.")
  expect(personalize(find("care-clinic"), "f", "m").lines[2]).toMatchObject({ ru: "Иванова. Я у вас впервые.", en: "Ivanova. It’s my first time here." })
  // The German names of jobs differ, even where the Russian word is the same.
  const job = (teacher: Gender, learner: Gender) => personalize(find("basic-job"), teacher, learner).lines.slice(1, 3).map((p) => [p.ru, p.de])
  expect(job("f", "m")).toEqual([["Я врач. А ты?", "Ich bin Arzt. Und du?"], ["Я учительница.", "Ich bin Lehrerin."]])
  expect(job("m", "f")).toEqual([["Я врач. А ты?", "Ich bin Ärztin. Und du?"], ["Я учитель.", "Ich bin Lehrer."]])
  const packing = personalize(find("trip-packing"), "m", "f")
  expect(packing.lines.map((p) => p.ru)).toContain("Ты уже собрала чемодан?")
  expect(packing.lines[3].ru).toBe("А ты взял паспорта?")
  expect(packing.lines[4].ru).toBe("Ой, чуть не забыл!")
})

test("every word a learner can say from the dialogues has a translation, in any role and without ё", () => {
  for (const lesson of [...lessons.map((l) => personalize(l, "f", "f")), ...lessons.map((l) => personalize(l, "m", "m"))])
    for (const part of lesson.lines.flatMap((p) => [...glossary(p.ru), ...glossary(p.ru.replaceAll("ё", "е"))]))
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
  for (const teacher of ["anya", "maxim"] as const) {
    expect(readerOf(lesson, lesson.lines[0].id, teacher, "m")).toBe(teacher)
    expect(readerOf(lesson, lesson.lines[1].id, teacher, "m")).toBe("maxim")
    expect(readerOf(lesson, lesson.lines[1].id, teacher, "f")).toBe("anya")
    expect(readerOf(lesson, "word-elsewhere", teacher, "f")).toBe(teacher)
  }
})
