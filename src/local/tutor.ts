import { course } from "../courses/chosen"
import { persona } from "../courses/levels"
import type { Exchange } from "../courses/types"
import { inLanguage, lessonTitle, meaning, meanings, told } from "../i18n"
import type { Language, Native } from "../languages"
import { lessons, spokenLines, type Lesson } from "../learning/content"
import { teachers, version, type Teacher } from "../learning/dialogue"
import { alike, saying, usableAnswer } from "../learning/followup"
import type { Gender } from "../learning/gender"
import { rules, type Level } from "../learning/level"
import { answerTo, done, rehearsals } from "../learning/rehearsal"
import type { Phrase } from "../learning/scene"
import { target } from "../learning/token"
import { MODEL, type Engine, type Message } from "./lfm"
import type { Interpreter } from "./translate"

const { chat } = course
const { unreadable } = chat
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
  /** What the learner could say next, written by the chat model. */
  next?: Phrase[]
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
    // VERIFIED: With an exchange in front the model seldom repeats what the learner says. It must not be a greeting. After "Hi!" and "Hi! Let's talk!"
    // the hello of the learner came second, and the tutor answered "You know, I'm a bit of a coffee lover". A scene has an opening of its own.
    return scene ? [system] : [system, ...exchanges([["Do you have time?", "Yes, I have time. " + inLanguage(saying("welcome"), "en")]])]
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

const length: Record<Level, string> = { A1: "very short and easy", A2: "short and easy", B1: "short", B2: "natural" }
/**
 * Two ways for the learner to go on. VERIFIED: One prompt for a list of answers was worse, the model repeated the tutor or spoke for it.
 * With both prompts it gives two different answers ("I don't play an instrument.", "I do! I play the guitar.") or finds a question.
 * The examples are about things that everyone has. With a doctor among them learners were "thinking about a new patient".
 */
const moves = {
  answer: {
    how: (level: Level) => `Answer my questions. Write ${level < "B" ? "one" : "one or two"} ${length[level]} ${level < "B" ? "sentence" : "sentences"}.`,
    examples: [
      ["Nice! Where do you work?", "I work in a small shop."],
      ["How old is your sister?", "She is ten years old."],
      ["Did you eat?", "No, I didn’t have time."],
    ],
  },
  ask: {
    how: (level: Level) => `Say what you think, and ask me a question. Write one or two ${length[level]} sentences.`,
    examples: [
      ["I like music.", "Me too! What music do you like?"],
      ["I was at the sea last summer.", "That sounds nice. Was the water warm?"],
      ["I have a brother.", "That’s nice! How old is he?"],
    ],
  },
} satisfies Record<string, { how(level: Level): string; examples: Exchange[] }>
export type Move = keyof typeof moves
/** The same chat from the other side: the model is the learner, and the tutor is its user. `chat` is in English and ends with the tutor. */
export function learnerPart(chat: Pick<Turn, "user" | "reply">[], move: Move, level: Level): Message[] {
  const { how, examples } = moves[move]
  const said = chat.flatMap(({ user, reply }): Message[] => [...(user ? [{ role: "assistant" as const, content: clean(user) }] : []), { role: "user", content: clean(reply) }])
  return [{ role: "system", content: "You are chatting with me. " + how(level) }, ...exchanges(examples), ...said]
}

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

/** "Hallo!" and "Hey!" take no place from the answer. A model that hardly speaks the language says little else, so there they count. */
const counts = (sentence: string) => !chat.fluent || isSentence(sentence)
const isSentence = (text: string) => text.trim().split(/\s+/).length > 2
/** The first sentences until `most` of them count. */
function upTo(most: number, all: string[], counted = counts) {
  let n = 0
  const end = all.findIndex((sentence) => counted(sentence) && ++n === most)
  return end < 0 ? all : all.slice(0, end + 1)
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
  const finished = upTo(most, /^(?:[^.!?]+[.!?]+)*/u.exec(valid)![0].match(/[^.!?]+[.!?]+/gu) ?? [])
  const end = valid !== text || count(text) > longest || text.length > longest * 9.4 || finished.filter(counts).length === most
  while (finished.length > 1 && count(finished.join("")) > longest) finished.pop()
  const line = end ? finished.join("") : valid
  return { text: target.knows(line) && count(line) <= longest ? line.trim() : "", end }
}

const greeting = /^\s*(?:(?:hi|hey|hello|good (?:morning|afternoon|evening|day))(?: there| again|,? my friend)?[!.,]+\s*)+/iu
export type Cut = {
  /** How many sentences. */
  most?: number
  /** What the tutor has said in this chat. */
  before?: string[]
  /** The model has finished, so a text without a full stop is complete. */
  ended?: boolean
  /** Who speaks. The model sometimes calls the learner by this name. */
  name?: string
}
/** The model's first sentences, without a name tag, further paragraphs, the phrases of a service desk and what the tutor has said before. */
export function englishReply(raw: string, { most = 2, before = [], ended = false, name }: Cut = {}) {
  const [line, ...more] = raw.replaceAll("*", "").replace(nameTag(Object.values(teachers).map(({ name }) => told(name, "en"))), "").trim().split(/\s*\n/)
  // "Masha" is a whole answer. A text that stops at the limit of tokens is not.
  const text = line && (ended || more.length) && !/[.!?]["”]?$/.test(line) ? line + "." : line
  // The model likes to say hello again. That would take the place of its answer.
  const fresh = before.length ? capital(text.replace(greeting, "")) : text
  const own = name ? fresh.replace(new RegExp(`^((?:hi|hey|hello|good \\p{L}+)),? ${name}(?=[!.,])|, ${name}(?=[.!?])`, "iu"), "$1") : fresh
  const said = own.match(/(?:[^.!?]|\.(?=\d))+[.!?]+/gu)?.map((part) => part.trim()) ?? []
  const old = new Set(before.flatMap((reply) => reply.match(/[^.!?]+/gu) ?? []).map(key))
  const helpful = said.filter((part) => !service.test(part))
  // The model adds this to every fourth answer. After "Hi!" it makes sense, after a real sentence it changes the topic.
  const useful = helpful.some((part) => isSentence(part) && !filler.test(part)) ? helpful.filter((part) => !filler.test(part)) : helpful
  const news = useful.filter((part) => !old.has(key(part)))
  return upTo(most, news.length ? news : useful, isSentence).join(" ")
}
const filler = /what(?:'|’)s (?:been )?on (?:your|their) (?:mind|day)/iu
const service = /anything else|here to (?:help|assist|listen)|(?:help|assist) (?:you )?with|feel free|let me know|i can(?:'|’)?(?:t|not) (?:help|assist)|if you (?:have any|ever) /iu

/** What the model gives back for `source`. The small one sometimes repeats the sentence, which is no translation. */
export function translatedText(raw: string, lang: Native, source = "") {
  const text = raw
    .replaceAll("*", "")
    .replace(/^.*(?:translation|Übersetzung).*?:\s*/iu, "")
    .trim()
    .replace(/^["„“«]|["“”»]$/gu, "")
    .trim()
  if (
    !/\p{L}/u.test(text) ||
    key(text) === key(source) ||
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
  private async ask(messages: Message[], signal: AbortSignal, cut: Cut = {}) {
    let raw = ""
    let tokens = 0
    for await (const chunk of this.engine.generate(messages, { maxNewTokens: replyTokens, signal })) {
      signal.throwIfAborted()
      raw = chunk.text
      tokens++
    }
    return englishReply(raw, { ...cut, ended: tokens < replyTokens })
  }

  private async english(text: string, interpreter: Interpreter) {
    const known = this.heard.get(text) ?? (await interpreter.english(text))
    this.heard.set(text, known)
    return known
  }
  private inEnglish(history: Turn[], interpreter: Interpreter) {
    return Promise.all(
      history
        .filter((turn) => turn.complete)
        .map(async (turn) => ({ ...turn, user: turn.user && (await this.english(turn.user, interpreter)), reply: knownEnglish(turn) ?? (await this.english(turn.reply, interpreter)) })),
    )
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
    const past = await this.inEnglish(history, interpreter)
    const said = await this.english(input, interpreter)
    const messages = context(instruction(teacher, scene, true, level), past, said, (m) => this.engine.encodePrompt(m).length)
    const en = await this.ask(messages, signal, { most: rules(level).sentences, before: past.map(({ reply }) => reply), name: told(teachers[teacher].name, "en") })
    // The translator would garble a stray answer in another language.
    if (!en || foreign.test(en)) return undefined
    const spoken = await interpreter.taught(en)
    const own = teacher === "f" ? target.byWoman(spoken) : spoken
    const full = learner === "f" ? target.toWoman(own) : own
    const reply = (full.match(/[^.!?]+[.!?]*/gu) ?? []).filter((part) => !unreadable.test(part)).join("").trim()
    return reply ? { reply, practice: false, ...(reply === full.trim() ? { translations: { en } } : {}) } : undefined
  }

  /** What the learner could say next, up to two sentences to choose from. The chat ends with the tutor. */
  suggest(history: Turn[], signal: AbortSignal, interpreter: Interpreter, level: Level, learner: Gender = "m"): Promise<Phrase[]> {
    return this.run(signal, async () => {
      // Facts about the learner count, such as the name of their dog, but a long chat would take longer to read than the learner waits.
      const chat = await this.inEnglish(history.slice(-6), interpreter)
      const { reply, teacher } = chat.at(-1)!
      const answers: string[] = []
      for (const move of reply.trim().endsWith("?") ? (["answer", "ask"] as const) : (["ask", "answer"] as const)) {
        const answer = usableAnswer(await this.ask(learnerPart(chat, move, level), signal, { before: chat.map(({ user }) => user) }), reply, level)
        if (answer && !answers.some((other) => alike(other, answer))) answers.push(answer)
      }
      const phrases = await Promise.all(
        answers.map(async (en, i): Promise<Phrase> => {
          const spoken = await interpreter.taught(en)
          const own = learner === "f" ? target.byWoman(spoken) : spoken
          return { id: "next-" + i, text: teacher === "f" ? target.toWoman(own) : own, own: { en }, mood: "neutral" }
        }),
      )
      return phrases.filter(({ text }) => text && !unreadable.test(text))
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
      return translatedText(output, lang, reply)
    })
  }

  dispose() {
    this.disposed = true
    return this.work.then(() => this.engine.dispose())
  }
}
