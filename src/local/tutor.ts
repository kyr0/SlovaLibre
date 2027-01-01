import { course } from "../courses/chosen"
import type { Exchange } from "../courses/types"
import { lessonTitle, meaning, meanings, told } from "../i18n"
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
 * One plain instruction and one for the level. The model knows English best, so with an interpreter it speaks English. It reads the
 * language of the course well enough to follow the level. The last sentence keeps it from switching to that language.
 * Examples show it how to speak at A1. Without an interpreter it needs them to say anything at all.
 */
export function instruction(teacher: Teacher, scene?: Lesson, english = false, level: Level = "A1", asked = false): Message[] {
  const { instruction, examples } = rules(level)
  const tutor = teachers[teacher]
  if (english)
    return [
      {
        role: "system",
        content: `You are ${told(tutor.name, "en")}, ${tutor.about}. You are having a normal chat with a friend.${scene ? ` The scene is: ${lessonTitle(scene, "en")}.` : ""} ${instruction} Answer in English, then always end with a new question.`,
      },
      ...exchanges(asked ? examples?.asked : examples?.said),
    ]
  return [{ role: "system", content: chat.system(tutor, teacher, instruction, scene?.title) }, ...exchanges(chat.examples(asked, level))]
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

/** Stands before the first message in the English course. */
const hello: Turn = { user: "Hi, how are you?", reply: "Fine, thanks! What are you doing today?", teacher: "f", complete: true }

/**
 * What the English-speaking model gets: the instruction, the chat as far as it fits, and the new message.
 * The small model mixes up what it was told with its examples. Before a question about the learner it therefore hears the facts again.
 */
export function briefing(earlier: Turn[], said: string, teacher: Teacher, scene: Lesson | undefined, level: Level, count: (messages: Message[]) => number) {
  // VERIFIED: After an exchange of greetings 43 of 44 English answers ended with a question. Without one it was 4 of 7 at A1, with this prepared one 5 of 7.
  const past = earlier.length || !chat.fluent ? earlier : [hello]
  const asked = said.includes("?")
  const facts = asked && /\b(?:I|me|my|mine|we|us|our)\b/iu.test(said) ? past.map(({ user }) => user).filter((text) => text && !text.includes("?") && !greeting.test(text)).slice(-6) : []
  return nudged(instruction(teacher, scene, true, level, asked), past, [...facts, said].join(" "), asked ? undefined : rules(level).nudge, count)
}
/** Ask for a question after each statement. The examples carry the request too, so the model answers in their easy words. */
function nudged(opening: Message[], past: Turn[], said: string, nudge: string | undefined, count: (messages: Message[]) => number) {
  const add = (text: string) => (nudge ? `${text} ${nudge}` : text)
  return context(opening.map((message) => (message.role === "user" ? { ...message, content: add(message.content) } : message)), past, add(said), count)
}

/** The same chat from the other side. */
export const learnerPart = (said: string, reply: string, level: Level): Message[] => [
  { role: "system", content: `You are Alex, ${chat.learner}. You are having a normal chat with a friend. Use one very short and simple sentence.` },
  ...exchanges(rules(level).examples?.learner),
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

/** Every chat starts like this, so the answer has to be right. `before` is what the teacher said last. */
export function smallTalk(input: string, before = "") {
  const text = key(input)
  // "Good" answers many questions, so it depends on the one before.
  return pick(chat.greetings, text) ?? (chat.asksHow.test(key(before)) ? pick(chat.feelings, text) : undefined)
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
const ownNames = nameTag(Object.values(teachers).map(({ name }) => name))
/**
 * What the voice can read of a text that the model is still writing. It revises all of it when a token splits a UTF-8 character.
 * `most` is the number of sentences, `longest` the number of words. A sentence that makes the answer too long stays away.
 */
export function speakable(raw: string, most = 2, longest = 16) {
  const text = raw
    .normalize("NFC")
    .replaceAll("\u0301", "")
    .replace(/\uFFFD+$/u, "")
    .replaceAll("*", "")
    .replace(ownNames, "")
    .trimStart()
  const valid = text.split(chat.foreign, 1)[0]
  const count = (text: string) => text.trim().split(/\s+/).length
  const finished = /^(?:[^.!?]+[.!?]+)*/u.exec(valid)![0].match(/[^.!?]+[.!?]+/gu)?.slice(0, most) ?? []
  const end = valid !== text || count(text) > longest || text.length > longest * 9.4 || finished.length === most
  while (finished.length > 1 && count(finished.join("")) > longest) finished.pop()
  const line = end ? finished.join("") : valid
  return { text: target.knows(line) && count(line) <= longest ? line.trim() : "", end }
}

const greeting = /^\s*(?:(?:hi|hey|hello|good (?:morning|afternoon|evening|day))(?: there| again|,? my friend)?[!.,]+\s*)+/iu
/**
 * The model's English up to its first question, without a name tag and further paragraphs. It often says more than `most` sentences.
 * Then its question stays, because it keeps the chat going. If only one is allowed, both become one: "Good, what did you do?"
 * Where that gets too long for a beginner, the question alone is enough.
 */
export function englishReply(raw: string, most = 2, greeted = false) {
  const text = raw.replaceAll("*", "").replace(nameTag([...Object.values(teachers).map(({ name }) => told(name, "en")), "Alex"]), "").split("\n", 1)[0]
  // The model likes to say hello again. That would take the place of its answer.
  const fresh = greeted ? text.replace(greeting, "").replace(/^\p{Ll}/u, (first) => first.toUpperCase()) : text
  // A friend does not talk like a service desk.
  const said = fresh.replace(/,? (?:but )?I can(?:'|’)?(?:t|not) (?:help|assist)[^.!?]*/iu, "").match(/(?:[^.!?]|\.(?=\d))+[.!?]+/gu)?.map((part) => part.trim()).filter((part) => !/anything else|(?:help|assist) (?:you )?with|feel free/iu.test(part)) ?? []
  const question = said.slice(0, 4).findIndex((part) => part.includes("?"))
  if (question < most) return said.slice(0, question < 0 ? most : question + 1).join(" ")
  if (most === 1) {
    const both = said[0].replace(/[.!]+$/, ", ") + said[question][0].toLowerCase() + said[question].slice(1)
    return both.split(" ").length > 8 ? said[question] : both
  }
  return [...said.slice(0, most - 1), said[question]].join(" ")
}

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
const inEnglish = (turn: Turn) => turn.translations?.en ?? knownTranslation(turn.reply, "en")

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
      const ready = line ?? smallTalk(input, history.at(-1)?.reply)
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
      const asked = input.includes("?")
      const messages = nudged(instruction(teacher, scene, false, level, asked), history, input, asked || !chat.fluent ? undefined : rules(level).nudge, (m) => this.engine.encodePrompt(m).length)
      let reply = ""
      let interrupted = false
      const most = Math.max(2, rules(level).sentences)
      for await (const chunk of this.engine.generate(messages, { maxNewTokens: chat.fluent ? replyTokens : 64, signal })) {
        signal.throwIfAborted()
        const next = chat.fluent ? speakable(chunk.text, most, 12 * most) : speakable(chunk.text)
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
    for await (const chunk of this.engine.generate(messages, { maxNewTokens: replyTokens, signal })) {
      signal.throwIfAborted()
      raw = chunk.text
    }
    return englishReply(raw, most, greeted)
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
      history.filter((turn) => turn.complete).map(async (turn) => ({ ...turn, user: await english(turn.user), reply: inEnglish(turn) ?? (await english(turn.reply)) })),
    )
    const said = await english(input)
    const messages = briefing(past, said, teacher, scene, level, (m) => this.engine.encodePrompt(m).length)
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
      const [said, reply] = await Promise.all([interpreter.english(turn.user), inEnglish(turn) ?? interpreter.english(turn.reply)])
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
