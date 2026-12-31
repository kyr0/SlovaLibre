import { loadLfm, type Message } from "../../src/local/lfm"
import { context, englishReply, instruction, knownTranslation, learnerPart, replyTokens, type Turn } from "../../src/local/tutor"
import { usableAnswer } from "../../src/learning/followup"
import type { Teacher } from "../../src/learning/dialogue"
import { rules, type Level } from "../../src/learning/level"

/** Runs in the browser: the learner's lines in English, as the translator hands them over, with the real model. */
export async function talk(talks: string[][], teacher: Teacher, level: Level) {
  const { signal } = new AbortController()
  const engine = await loadLfm({ signal, onProgress() {}, onDeviceLost() {} })
  const ask = async (messages: Message[], most?: number) => {
    let raw = ""
    for await (const chunk of engine.generate(messages, { maxNewTokens: replyTokens, signal })) raw = chunk.text
    return englishReply(raw, most)
  }
  const results: { user: string; reply: string; next?: string }[][] = []
  for (const lines of talks) {
    const history: Turn[] = [{ user: "Hi, how are you?", reply: knownTranslation("Хорошо, спасибо! Что ты делаешь сегодня?", "en")!, teacher, complete: true }]
    const result = []
    for (const user of lines) {
      const reply = await ask(context(instruction(teacher, undefined, true, level, user.includes("?")), history.slice(-6), user, (m) => engine.encodePrompt(m).length), rules(level).sentences)
      history.push({ user, reply, teacher, complete: true })
      result.push({ user, reply, next: usableAnswer(await ask(learnerPart(user, reply, level)), reply) })
    }
    results.push(result)
  }
  engine.dispose()
  return results
}
;(globalThis as any).talk = talk
