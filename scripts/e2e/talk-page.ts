import { loadLfm, type Message } from "../../src/local/lfm"
import { briefing, englishReply, knownTranslation, learnerPart, replyTokens, Tutor, type Turn } from "../../src/local/tutor"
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
    for await (const chunk of engine.generate(messages, { maxNewTokens: replyTokens, signal })) raw = chunk.text
    return englishReply(raw, most, greeted)
  }
  const results: { user: string; reply: string; next?: string }[][] = []
  for (const lines of talks) {
    const history: Turn[] = [{ user: "Hi, how are you?", reply: knownTranslation("Хорошо, спасибо! Что ты делаешь сегодня?", "en")!, teacher, complete: true }]
    const result = []
    for (const user of lines) {
      const reply = await ask(briefing(history, user, teacher, undefined, level, (m) => engine.encodePrompt(m).length), rules(level).sentences, true)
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
  const results: { user: string; reply: string }[] = []
  for (const lines of talks) {
    const history: Turn[] = []
    for (const user of lines) {
      const { reply } = await tutor.reply(history, user, teacher, undefined, signal, () => {}, help, "m", level)
      history.push({ user, reply, teacher, complete: true })
      results.push({ user, reply })
    }
  }
  await tutor.dispose()
  return results
}
Object.assign(globalThis, { talk, speak })
