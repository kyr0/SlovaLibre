import { loadLfm, type Message } from "../../src/local/lfm"
import { context, englishReply, instruction, learnerPart, replyTokens, Tutor, type Turn } from "../../src/local/tutor"
import { interpreter } from "../../src/local/translate"
import { loadTexts } from "../../src/i18n"
import { usableAnswer } from "../../src/learning/followup"
import type { Teacher } from "../../src/learning/dialogue"
import { rules, type Level } from "../../src/learning/level"

/** Runs in the browser: the learner's lines in English, as the translator hands them over, with the real model. */
export async function talk(talks: string[][], teacher: Teacher, level: Level) {
  const { signal } = new AbortController()
  const engine = await loadLfm({ signal, onProgress() {}, onDeviceLost() {} })
  const ask = async (messages: Message[], most?: number, greeted = false) => {
    let raw = ""
    let tokens = 0
    for await (const chunk of engine.generate(messages, { maxNewTokens: replyTokens, signal })) {
      raw = chunk.text
      tokens++
    }
    return englishReply(raw, most, greeted, tokens < replyTokens)
  }
  const results: { user: string; reply: string; next?: string }[][] = []
  for (const lines of talks) {
    const history: Turn[] = []
    const result = []
    for (const user of lines) {
      const reply = await ask(context(instruction(teacher, undefined, true, level), history, user, (m) => engine.encodePrompt(m).length), rules(level).sentences, history.length > 0)
      history.push({ user, reply, teacher, complete: true })
      result.push({ user, reply, next: usableAnswer(await ask(learnerPart(user, reply, level)), reply) })
    }
    results.push(result)
  }
  engine.dispose()
  return results
}
/** The whole tutor of a course whose language the model speaks itself. This browser has no translator. */
export async function speak(talks: string[][], teacher: Teacher, level: Level) {
  const { signal } = new AbortController()
  // The names of the tutors, as the app loads them before the model.
  await loadTexts("en")
  const tutor = new Tutor(await loadLfm({ signal, onProgress() {}, onDeviceLost() {} }))
  const help = await interpreter("ru")
  const results: { user: string; reply: string }[][] = []
  for (const lines of talks) {
    const history: Turn[] = []
    const result = []
    for (const user of lines) {
      const { reply } = await tutor.reply(history, user, teacher, undefined, signal, () => {}, help, "m", level)
      history.push({ user, reply, teacher, complete: true })
      result.push({ user, reply })
    }
    results.push(result)
  }
  await tutor.dispose()
  return results
}
Object.assign(globalThis, { talk, speak })
