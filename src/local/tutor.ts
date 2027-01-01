import { course } from "../courses/chosen"
import { persona } from "../courses/levels"
import type { Exchange } from "../courses/types"
import { inLanguage, lessonTitle, meaning, meanings, told } from "../i18n"
import type { Language, Native } from "../languages"
import { lessons, spokenLines, type Lesson } from "../learning/content"
import { teachers, version, type Teacher } from "../learning/dialogue"
import { saying, usableAnswer } from "../learning/followup"
import type { Gender } from "../learning/gender"
import { rules, type Level } from "../learning/level"
import { answerTo, done, rehearsals } from "../learning/rehearsal"
import type { Phrase } from "../learning/scene"
import { target } from "../learning/token"
import { MODEL, type Engine, type Message } from "./lfm"
import type { Interpreter } from "./translate"

const { chat } = course
export type Turn = {
  language?: Language
  user: string
  reply: string
  teacher: Teacher
  complete?: boolean
  practice?: boolean
  translations?: Partial<Record<Native, string>>
  /** What the learner said, translated. It selects the meanings under the words. */
  said?: Partial<Record<Native, string>>
  /** What the learner could answer, written by the chat model. */
  next?: Phrase
  failed?: boolean
}

const exchanges = (pairs: Exchange[] = []): Message[] => pairs.flatMap(([user, reply]) => [{ role: "user", content: user }, { role: "assistant", content: reply }])
/**
 * Who the tutor is and how to speak at this level. With an interpreter the model speaks English, which it knows best.
 * Otherwise it speaks the language of the course, with a few examples where it hardly can.
 */
export function instruction(teacher: Teacher, scene?: Lesson, english = false, level: Level = "A1"): Message[] {
  const tutor = teachers[teacher]
  if (english) {
    const system: Message = { role: "system", content: persona(told(tutor.name, "en"), tutor, level, scene && lessonTitle(scene, "en")) }
    // The learner sees this line before the first message. With the greeting in front of it the model seldom repeats what the learner says.
    // A scene has an opening of its own.
    return scene ? [system] : [system, ...exchanges([["Hi!", "Hi! " + inLanguage(saying("welcome"), "en")]])]
  }
  return [{ role: "system", content: chat.system(tutor, teacher, level, scene?.title) }, ...exchanges(chat.examples)]
}

// Never add translations, abandoned turns or learner-supplied template delimiters.
const clean = (text: string) => text.replaceAll("<|", "‹|")
export function context(
  opening: Message[],
  history: Turn[],
  input: string,
  count: (messages: Message[]) => number,
  budget = MODEL.context - 64,
) {
  const messages: Message[] = [
    ...opening,
    { role: "user", content: clean(input) },
  ]
  if (count(messages) > budget) throw new RangeError("Message too long")
  for (let i = history.length - 1; i >= 0; --i) {
    const turn = history[i]
    if (!turn.complete || !turn.reply) continue
    messages.splice(
      opening.length,
      0,
      // The tutor opens a scene, so that exchange has no user message.
      ...(turn.user ? [{ role: "user" as const, content: clean(turn.user) }] : []),
      { role: "assistant", content: clean(turn.reply) },
    )
    if (count(messages) > budget) {
      messages.splice(opening.length, turn.user ? 2 : 1)
      break
    }
  }
  return messages
}

/** The same chat from the other side. */
export const learnerPart = (said: string, reply: string, level: Level): Message[] => [
  { role: "system", content: `You are Alex, ${chat.learner}. You are having a normal chat with a friend. Use one very short and simple sentence.` },
  ...exchanges(rules(level).learner),
  ...(said ? [{ role: "assistant" as const, content: clean(said) }] : []),
  { role: "user", content: clean(reply) },
]

/** Short sentences that come up in every chat. */
const common = ["talk-again", "talk-day", "talk-travel", "talk-food", "talk-greeting", "talk-glad", "talk-sorry", "talk-welcome", "talk-hi", "talk-how", "talk-sure", "talk-thanks"]
const lines = [...common.map(saying), ...lessons.flatMap(spokenLines), ...rehearsals, done]
const key = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\d]+/gu, " ")
    .trim()
const known = new Map(lines.map((line) => [key(line.text), line]))
export function knownTranslation(reply: string, lang: Native) {
  const full = known.get(key(reply))
  if (full) return meaning(full, lang)
  const parts = reply.match(/[^!?.]+[!?.]*/g)?.map((part) => known.get(key(part)))
  if (parts?.length && parts.every((line) => line !== undefined)) return parts.map((line) => meaning(line, lang)).join(" ")
}
const pick = (replies: [RegExp, string][], text: string) => {
  const id = replies.find(([pattern]) => pattern.test(text))?.[1]
  return id === undefined ? undefined : saying(id)
}

/** What every chat starts with, for a model that hardly speaks the language. `before` is what the teacher said last. */
export function smallTalk(input: string, before = "") {
  const text = key(input)
  // "Good" answers many questions, so it depends on the one before.
  return pick(chat.greetings, text) ?? (chat.feelings && chat.asksHow?.test(key(before)) ? pick(chat.feelings, text) : undefined)
}
/**
 * The small model sometimes announces an answer ("Here is an example") instead of giving one.
 * Returns what it said before that, or undefined without an announcement. Check every partial text, since sentences are read aloud at once.
 */
export function beforeAnnouncement(text: string) {
  const at = text.search(chat.announcement)
  return at < 0 ? undefined : text.slice(0, at).replace(/[^.!?…]*$/u, "").trim()
}

// Mark recovery in the UI. Never send text to a cloud model to repair a reply.
export function practiceReply(input: string, teacher: Teacher, scene?: Lesson) {
  const text = key(input)
  const greeted = smallTalk(input)
  if (greeted) return greeted
  const topic = pick(chat.topics, text)
  if (topic) return version(lines.find((line) => line.id === topic.id)!, teacher)
  for (const lesson of scene ? [scene] : lessons) {
    const i = lesson.lines.findIndex((line) => [line.text, ...Object.values(meanings(line))].some((said) => key(said) === text))
    if (i !== -1 && lesson.lines[i + 1]) return version(lesson.lines[i + 1], teacher)
  }
  return saying(chat.again)
}

const nameTag = (names: string[]) => new RegExp(`^\\s*(?:${names.join("|")}):\\s*`, "iu")
const capital = (text: string) => text.replace(/^\p{Ll}/u, (first) => first.toUpperCase())
const ownNames = nameTag(Object.values(teachers).map(({ name }) => name))
/**
 * What the voice can read of a text that the model is still writing. It revises all of it when a token splits a UTF-8 character.
 * `most` is the number of sentences, `longest` the number of words. A sentence that makes the answer too long stays away.
 */
export function speakable(raw: string, most = 2, longest = 16, greeted = false) {
  const named = raw
    .normalize("NFC")
    .replaceAll("\u0301", "")
    .replace(/\uFFFD+$/u, "")
    .replaceAll("*", "")
    .replace(ownNames, "")
    .trimStart()
  const text = greeted && chat.hello?.test(named) ? capital(named.replace(chat.hello, "")) : named
  const valid = text.split(chat.foreign, 1)[0]
  const count = (text: string) => text.trim().split(/\s+/).length
  const finished = /^(?:[^.!?]+[.!?]+)*/u.exec(valid)![0].match(/[^.!?]+[.!?]+/gu)?.slice(0, most) ?? []
  const end = valid !== text || count(text) > longest || text.length > longest * 9.4 || finished.length === most
  while (finished.length > 1 && count(finished.join("")) > longest) finished.pop()
  const line = end ? finished.join("") : valid
  return { text: target.knows(line) && count(line) <= longest ? line.trim() : "", end }
}

const greeting = /^\s*(?:(?:hi|hey|hello|good (?:morning|afternoon|evening|day))(?: there| again|,? my friend)?[!.,]+\s*)+/iu
/** The model's first sentences, without a name tag, further paragraphs and the phrases of a service desk. */
export function englishReply(raw: string, most = 2, greeted = false, ended = false) {
  const [line, ...more] = raw.replaceAll("*", "").replace(nameTag([...Object.values(teachers).map(({ name }) => told(name, "en")), "Alex"]), "").trim().split(/\s*\n/)
  // "Masha" is a whole answer. A text that stops at the limit of tokens is not.
  const text = line && (ended || more.length) && !/[.!?]["”]?$/.test(line) ? line + "." : line
  // The model likes to say hello again. That would take the place of its answer.
  const fresh = greeted ? capital(text.replace(greeting, "")) : text
  const said = fresh.match(/(?:[^.!?]|\.(?=\d))+[.!?]+/gu)?.map((part) => part.trim()) ?? []
  return said.filter((part) => !service.test(part)).slice(0, most).join(" ")
}
const service = /anything else|(?:help|assist) (?:you )?with|feel free|let me know|i can(?:'|’)?(?:t|not) (?:help|assist)|if you (?:have any|ever) /iu

export function translatedText(raw: string, lang: Native) {
  const text = raw
    .replaceAll("*", "")
    .replace(/^.*(?:translation|Übersetzung).*?:\s*/iu, "")
    .trim()
    .replace(/^["„“«]|["“”»]$/gu, "")
    .trim()
  if (
    !/\p{L}/u.test(text) ||
    chat.translate[lang]?.foreign.test(text) ||
    /[<>\n\uFFFD]/u.test(text) ||
    /^(?:I(?:'m| am) sorry|I can(?:not|'t)|Hier ist|Here is|The translation)/i.test(text) ||
    text.length > 300
  )
    throw new Error("Unusable translation")
  return text
}

const foreign = /(?=\p{L})\P{Script=Latin}/u
/** The reply of a turn in English, if it is known without a translator. */
const knownEnglish = (turn: Turn) => turn.translations?.en ?? knownTranslation(turn.reply, "en")

/** Enough for three long sentences. */
export const replyTokens = 90

export class Tutor {
  private work = Promise.resolve()
  /** The learner's lines in English. The whole chat goes to the model each time. */
  private heard = new Map<string, string>()
  private disposed = false
  constructor(private engine: Engine) {}

  // Serialize access to the shared GPU cache. Translation never mutates the chat history.
  private run<T>(signal: AbortSignal, task: () => Promise<T>) {
    const result = this.work.then(async () => {
      signal.throwIfAborted()
      if (this.disposed) throw new Error("Model unloaded")
      try {
        const value = await task()
        signal.throwIfAborted()
        return value
      } catch (error) {
        this.engine.reset()
        throw error
      }
    })
    this.work = result.then(
      () => {},
      () => {},
    )
    return result
  }

  reply(
    history: Turn[],
    input: string,
    teacher: Teacher,
    scene: Lesson | undefined,
    signal: AbortSignal,
    update: (text: string) => void,
    interpreter?: Interpreter,
    learner: Gender = "m",
    level: Level = "A1",
  ) {
    return this.run(signal, async () => {
      // The small model loses the thread of a scene. As long as the learner follows it, the script answers.
      const line = scene && answerTo(scene, history, input)
      // In a fluent chat each answer comes from the model, or the same two sentences would open every conversation.
      const ready = line ?? (chat.fluent || interpreter ? undefined : smallTalk(input, history.at(-1)?.reply))
      if (ready) {
        update(ready.text)
        return { reply: ready.text, practice: false, translations: meanings(ready) }
      }
      if (interpreter) {
        const reply = await this.interpreted(history, input, teacher, scene, signal, interpreter, learner, level)
        if (reply) {
          update(reply.reply)
          return reply
        }
      }
      const messages = context(instruction(teacher, scene, false, level), history, input, (m) => this.engine.encodePrompt(m).length)
      let reply = ""
      let interrupted = false
      const most = Math.max(2, rules(level).sentences)
      for await (const chunk of this.engine.generate(messages, { maxNewTokens: chat.fluent ? replyTokens : 64, signal })) {
        signal.throwIfAborted()
        const next = chat.fluent ? speakable(chunk.text, most, 12 * most, history.some((turn) => turn.complete)) : speakable(chunk.text)
        const kept = beforeAnnouncement(next.text)
        if (kept !== undefined) {
          reply = kept
          interrupted = true
          break
        }
        if (next.text !== reply) update(next.text)
        reply = next.text
        if (next.end) {
          interrupted = true
          break
        }
      }
      // Normal EOS allows the runtime to reuse the longest matching prompt.
      // Early exit leaves the last token outside the KV cache.
      if (interrupted) this.engine.reset()
      return reply ? { reply, practice: false } : { reply: practiceReply(input, teacher, scene).text, practice: true }
    })
  }

  /** The model's whole answer. */
  private async ask(messages: Message[], signal: AbortSignal, most?: number, greeted?: boolean) {
    let raw = ""
    let tokens = 0
    for await (const chunk of this.engine.generate(messages, { maxNewTokens: replyTokens, signal })) {
      signal.throwIfAborted()
      raw = chunk.text
      tokens++
    }
    return englishReply(raw, most, greeted, tokens < replyTokens)
  }

  private async interpreted(
    history: Turn[],
    input: string,
    teacher: Teacher,
    scene: Lesson | undefined,
    signal: AbortSignal,
    interpreter: Interpreter,
    learner: Gender,
    level: Level,
  ) {
    const english = async (text: string) => {
      const known = this.heard.get(text) ?? (await interpreter.english(text))
      this.heard.set(text, known)
      return known
    }
    const past = await Promise.all(
      history.filter((turn) => turn.complete).map(async (turn) => ({ ...turn, user: await english(turn.user), reply: knownEnglish(turn) ?? (await english(turn.reply)) })),
    )
    const said = await english(input)
    const messages = context(instruction(teacher, scene, true, level), past, said, (m) => this.engine.encodePrompt(m).length)
    const en = await this.ask(messages, signal, rules(level).sentences, past.length > 0)
    // The translator would garble a stray answer in another language.
    if (!en || foreign.test(en)) return undefined
    const spoken = await interpreter.taught(en)
    const own = teacher === "f" ? target.byWoman(spoken) : spoken
    const full = learner === "f" ? target.toWoman(own) : own
    const reply = (full.match(/[^.!?]+[.!?]*/gu) ?? []).filter((part) => !chat.unreadable.test(part)).join("").trim()
    return reply ? { reply, practice: false, ...(reply === full.trim() ? { translations: { en } } : {}) } : undefined
  }

  /** What the learner could answer. The model plays the learner, and only the last exchange counts, not the topic before it. */
  suggest(turn: Turn, signal: AbortSignal, interpreter: Interpreter, level: Level): Promise<Phrase | undefined> {
    return this.run(signal, async () => {
      const [said, reply] = await Promise.all([interpreter.english(turn.user), knownEnglish(turn) ?? interpreter.english(turn.reply)])
      const en = usableAnswer(await this.ask(learnerPart(said, reply, level), signal), reply)
      const spoken = en && (await interpreter.taught(en))
      const text = spoken && turn.teacher === "f" ? target.toWoman(spoken) : spoken
      return en && text && !chat.unreadable.test(text) ? { id: "next", text, own: { en }, mood: "neutral" } : undefined
    })
  }

  translate(reply: string, lang: Native, signal: AbortSignal) {
    return this.run(signal, async () => {
      const known = knownTranslation(reply, lang)
      if (known) return known
      const way = chat.translate[lang]
      // The model does not speak every language.
      if (!way) return undefined
      const { instruction, example } = way
      const messages: Message[] = [{ role: "system", content: instruction }, ...exchanges([example]), { role: "user", content: reply }]
      let output = ""
      for await (const chunk of this.engine.generate(messages, { maxNewTokens: 80, signal })) {
        signal.throwIfAborted()
        output = chunk.text
      }
      return translatedText(output, lang)
    })
  }

  dispose() {
    this.disposed = true
    return this.work.then(() => this.engine.dispose())
  }
}
