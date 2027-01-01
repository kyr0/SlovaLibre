import { loadLfm, type Message } from "../../src/local/lfm"
import { context, englishReply, instruction, learnerPart, replyTokens, Tutor, type Cut, type Turn } from "../../src/local/tutor"
import { ownTranslator, startTranslator } from "../../src/local/bergamot"
import { interpreter } from "../../src/local/translate"
import { loadTexts, told } from "../../src/i18n"
import type { Native } from "../../src/languages"
import type { Phrase } from "../../src/learning/scene"
import { alike, usableAnswer } from "../../src/learning/followup"
import { teachers, type Teacher } from "../../src/learning/dialogue"
import { rules, type Level } from "../../src/learning/level"

/** Runs in the browser: the learner's lines in English, as the translator hands them over, with the real model. */
export async function talk(talks: string[][], teacher: Teacher, level: Level) {
  const { signal } = new AbortController()
  const engine = await loadLfm({ signal, onProgress() {}, onDeviceLost() {} })
  const ask = async (messages: Message[], cut: Cut) => {
    let raw = ""
    let tokens = 0
    for await (const chunk of engine.generate(messages, { maxNewTokens: replyTokens, signal })) {
      raw = chunk.text
      tokens++
    }
    return englishReply(raw, { ...cut, ended: tokens < replyTokens })
  }
  const results: { user: string; reply: string; next: string[] }[][] = []
  await loadTexts("en")
  const name = told(teachers[teacher].name, "en")
  for (const lines of talks) {
    const history: Turn[] = []
    const result = []
    for (const user of lines) {
      const reply = await ask(context(instruction(teacher, undefined, true, level), history, user, (m) => engine.encodePrompt(m).length), { most: rules(level).sentences, before: history.map((turn) => turn.reply), name })
      history.push({ user, reply, teacher, complete: true })
      const next: string[] = []
      for (const move of ["answer", "ask"] as const) {
        const answer = usableAnswer(await ask(learnerPart(history, move, level), { before: history.map((turn) => turn.user) }), reply, level)
        if (answer && !next.some((other) => alike(other, answer))) next.push(answer)
      }
      result.push({ user, reply, next })
    }
    results.push(result)
  }
  engine.dispose()
  return results
}
/** The whole tutor of a course. This browser has no translator, so the Russian course loads one. */
export async function speak(talks: string[][], teacher: Teacher, level: Level, native: Native = "ru") {
  const { signal } = new AbortController()
  // The names of the tutors, as the app loads them before the model.
  await loadTexts("en")
  const tutor = new Tutor(await loadLfm({ signal, onProgress() {}, onDeviceLost() {} }))
  await startTranslator(() => {}, signal)
  const help = await interpreter(native)
  const results: { user: string; reply: string; next: Phrase[] }[][] = []
  for (const lines of talks) {
    const history: Turn[] = []
    const result = []
    for (const user of lines) {
      const { reply, translations } = await tutor.reply(history, user, teacher, undefined, signal, () => {}, help, "m", level)
      history.push({ user, reply, teacher, translations, complete: true })
      result.push({ user, reply, next: ownTranslator() ? await tutor.suggest(history, signal, help!, level) : [] })
    }
    results.push(result)
  }
  await tutor.dispose()
  return results
}
Object.assign(globalThis, { talk, speak })
