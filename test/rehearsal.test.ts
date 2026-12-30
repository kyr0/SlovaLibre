import { expect, test } from "bun:test"
import { glossary, lessons } from "../src/learning/content"
import { personalize } from "../src/learning/gender"
import { answerTo, done, nextLine, rehearsal, rehearsals } from "../src/learning/rehearsal"

const find = (id: string) => rehearsal(lessons.find((l) => l.id === id)!)

test("meeting after school starts simply and settles time and place", () => {
  const scene = personalize(find("teen-plans"), "f", "m")
  expect(scene.lines[0]).toMatchObject({ ru: "Хочешь встретиться сегодня?", de: "Willst du dich heute treffen?" })
  const turns = [{ user: "", reply: scene.lines[0].ru }]
  const said: string[] = []
  for (let line = nextLine(scene, turns); line; line = nextLine(scene, turns)) {
    const reply = answerTo(scene, turns, line.ru)!
    said.push(line.ru, reply.ru)
    turns.push({ user: line.ru, reply: reply.ru })
  }
  expect([scene.lines[0].ru, ...said]).toEqual(scene.lines.map((p) => p.ru))
  for (const part of rehearsals.flatMap((p) => glossary(p.ru))) if (part.word && part.text !== "встретиться" && part.text !== "парке") expect([part.text, !!part.card]).toEqual([part.text, true])
})

test("every scene can be played to its end", () => {
  for (const lesson of lessons) {
    const scene = personalize(rehearsal(lesson), "m", "f")
    const turns = [{ user: "", reply: scene.lines[0].ru }]
    for (let line = nextLine(scene, turns); line; line = nextLine(scene, turns)) {
      const reply = answerTo(scene, turns, line.ru)
      expect(reply).toBeDefined()
      turns.push({ user: line.ru, reply: reply!.ru })
      expect(turns.length).toBeLessThan(6)
    }
    expect([lesson.id, turns.length]).toEqual([lesson.id, 4])
    if (scene.lines.length === 6) expect(turns.at(-1)!.reply).toBe(done.ru)
  }
})

test("the script tolerates small slips, but leaves other answers to the chat model", () => {
  const scene = find("teen-plans")
  const opened = [{ user: "", reply: scene.lines[0].ru }]
  expect(answerTo(scene, opened, "да хочу когда")).toBe(scene.lines[2])
  expect(answerTo(scene, opened, "Нет, я иду домой.")).toBeUndefined()
  // After a change of topic the script suggests nothing, but the learner may return to the open line.
  const strayed = [...opened, { user: "Как дела?", reply: "Хорошо, спасибо! А у тебя?" }]
  expect(nextLine(scene, strayed)).toBeUndefined()
  expect(answerTo(scene, strayed, scene.lines[1].ru)).toBe(scene.lines[2])
  // A chat model answers in its own words. What the learner said still moves the scene on.
  expect(answerTo(scene, [...opened, { user: scene.lines[1].ru, reply: "Давай вечером!" }], scene.lines[3].ru)).toBe(scene.lines[4])
  expect(nextLine(scene, [])).toBeUndefined()
  // Learners and the recognizer often write е for ё.
  const cold = rehearsal(lessons.find((l) => l.id === "kid-cold")!)
  expect(answerTo(cold, [{ user: "", reply: cold.lines[0].ru }], cold.lines[1].ru.replaceAll("ё", "е"))).toBe(cold.lines[2])
})
