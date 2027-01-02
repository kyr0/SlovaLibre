import { expect, test } from "bun:test"
import { loadTexts, meaning } from "../src/i18n"
import { glossary, lessons } from "../src/learning/content"
import { personalize } from "../src/learning/gender"
import { answerTo, done, nextLine, rehearsal, rehearsals } from "../src/learning/rehearsal"

await loadTexts("de")
const find = (id: string) => rehearsal(lessons.find((l) => l.id === id)!)

test("meeting after school starts simply and settles time and place", () => {
  const scene = personalize(find("teen-plans"), "f", "m")
  expect([scene.lines[0].text, meaning(scene.lines[0], "de")]).toEqual(["Хочешь встретиться сегодня?", "Willst du dich heute mit mir treffen?"])
  const turns = [{ user: "", reply: scene.lines[0].text }]
  const said: string[] = []
  for (let line = nextLine(scene, turns); line; line = nextLine(scene, turns)) {
    const reply = answerTo(scene, turns, line.text)!
    said.push(line.text, reply.text)
    turns.push({ user: line.text, reply: reply.text })
  }
  expect([scene.lines[0].text, ...said]).toEqual(scene.lines.map((p) => p.text))
  for (const part of rehearsals.flatMap((p) => glossary(p.text))) if (part.word && part.text !== "встретиться" && part.text !== "парке") expect([part.text, !!part.card]).toEqual([part.text, true])
})

test("every scene can be played to its end", () => {
  for (const lesson of lessons) {
    const scene = personalize(rehearsal(lesson), "m", "f")
    const turns = [{ user: "", reply: scene.lines[0].text }]
    for (let line = nextLine(scene, turns); line; line = nextLine(scene, turns)) {
      const reply = answerTo(scene, turns, line.text)
      expect(reply).toBeDefined()
      turns.push({ user: line.text, reply: reply!.text })
      expect(turns.length).toBeLessThan(6)
    }
    expect([lesson.id, turns.length]).toEqual([lesson.id, 4])
    if (scene.lines.length === 6) expect(turns.at(-1)!.reply).toBe(done.text)
  }
})

test("the script tolerates small slips, but leaves other answers to the chat model", () => {
  const scene = find("teen-plans")
  const opened = [{ user: "", reply: scene.lines[0].text }]
  expect(answerTo(scene, opened, "да хочу когда")).toBe(scene.lines[2])
  expect(answerTo(scene, opened, "Нет, я иду домой.")).toBeUndefined()
  // After a change of topic the script suggests nothing, but the learner may return to the open line.
  const strayed = [...opened, { user: "Как дела?", reply: "Хорошо, спасибо! А у тебя?" }]
  expect(nextLine(scene, strayed)).toBeUndefined()
  expect(answerTo(scene, strayed, scene.lines[1].text)).toBe(scene.lines[2])
  // A chat model answers in its own words. What the learner said still moves the scene on.
  expect(answerTo(scene, [...opened, { user: scene.lines[1].text, reply: "Давай вечером!" }], scene.lines[3].text)).toBe(scene.lines[4])
  expect(nextLine(scene, [])).toBeUndefined()
  // Learners and the recognizer often write е for ё.
  const cold = rehearsal(lessons.find((l) => l.id === "kid-cold")!)
  expect(answerTo(cold, [{ user: "", reply: cold.lines[0].text }], cold.lines[1].text.replaceAll("ё", "е"))).toBe(cold.lines[2])
})
