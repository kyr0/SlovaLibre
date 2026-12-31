import { lessons, spokenLines, type Lesson, type Native } from "../learning/content"
import { teachers, version, type Teacher } from "../learning/dialogue"
import { usableAnswer, type Line } from "../learning/followup"
import { feminine1st, feminine2nd, type Gender } from "../learning/gender"
import { rules, type Level } from "../learning/level"
import { answerTo, done, rehearsals } from "../learning/rehearsal"
import { MODEL, type Engine, type Message } from "./lfm"
import type { Interpreter } from "./translate"

export type Turn = {
  language?: import("./language").Language
  user: string
  reply: string
  teacher: Teacher
  complete?: boolean
  practice?: boolean
  translations?: Partial<Record<Native, string>>
  /** What the learner said, translated. It selects the meanings under the words. */
  said?: Partial<Record<Native, string>>
  /** What the learner could answer, written by the chat model. */
  next?: Line
  failed?: boolean
}

/**
 * One plain instruction and one for the level. The model knows English well and Russian badly, so with an interpreter it speaks English.
 * It reads Russian well enough to follow the level. The last sentence keeps it from switching to Russian.
 * Examples show it how to speak at A1. In Russian it needs them to say anything at all.
 */
const exchanges = (pairs: [string, string][] = []): Message[] => pairs.flatMap(([user, reply]) => [{ role: "user", content: user }, { role: "assistant", content: reply }])
export function instruction(teacher: Teacher, scene?: Lesson, english = false, level: Level = "A1", asked = false): Message[] {
  const { instruction, examples } = rules(level)
  const { en, ru } = teachers[teacher]
  const she = teacher === "anya"
  if (english)
    return [
      {
        role: "system",
        content: `You are ${en}, a ${she ? "teacher" : "young man"} from Moscow. You are having a normal chat with a friend.${scene ? ` The scene is: ${scene.en}.` : ""} ${instruction} Answer in English, then always end with a new question.`,
      },
      ...exchanges(asked ? examples?.asked : examples?.said),
    ]
  return [
    {
      role: "system",
      content: `Ты ${ru}, ${she ? "подруга" : "друг"} из Москвы. Отвечай только по-русски. ${instruction}${scene ? ` Сцена: ${scene.ru}.` : ""}`,
    },
    { role: "user", content: "Ты любишь музыку?" },
    { role: "assistant", content: "Да, я люблю музыку. А ты?" },
    { role: "user", content: "Я сегодня много работаю." },
    { role: "assistant", content: "Понятно! Это трудно?" },
    { role: "user", content: "Что ты пьёшь?" },
    { role: "assistant", content: "Я пью чай." },
  ]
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

/**
 * What the English-speaking model gets: the instruction, the chat as far as it fits, and the new message.
 * The small model mixes up what it was told with its examples. Before a question about the learner it therefore hears the facts again.
 */
export function briefing(past: Turn[], said: string, teacher: Teacher, scene: Lesson | undefined, level: Level, count: (messages: Message[]) => number) {
  const asked = said.includes("?")
  const facts = asked && /\b(?:I|me|my|mine|we|us|our)\b/iu.test(said) ? past.map(({ user }) => user).filter((text) => text && !text.includes("?") && !greeting.test(text)).slice(-6) : []
  const nudge = asked ? undefined : rules(level).nudge
  // The examples carry it too, so the model answers in their easy words.
  const opening = instruction(teacher, scene, true, level, asked).map((message) => (nudge && message.role === "user" ? { ...message, content: `${message.content} ${nudge}` } : message))
  return context(opening, past, [...facts, said, ...(nudge ? [nudge] : [])].join(" "), count)
}

/** The same chat from the other side. */
export const learnerPart = (said: string, reply: string, level: Level): Message[] => [
  { role: "system", content: "You are Alex, a student from Berlin. You are having a normal chat with a friend. Use one very short and simple sentence." },
  ...exchanges(rules(level).examples?.learner),
  ...(said ? [{ role: "assistant" as const, content: clean(said) }] : []),
  { role: "user", content: clean(reply) },
]

const practice = {
  again: { ru: "Скажи ещё раз, пожалуйста.", en: "Please say that again.", de: "Sag das bitte noch einmal." },
  day: {
    ru: "Хорошо, спасибо! Что ты делаешь сегодня?",
    en: "Good, thanks! What are you doing today?",
    de: "Gut, danke! Was machst du heute?",
  },
  travel: { ru: "Куда ты хочешь поехать?", en: "Where do you want to go?", de: "Wohin möchtest du fahren?" },
  food: { ru: "Я хочу суп. А ты?", en: "I’d like soup. And you?", de: "Ich möchte Suppe. Und du?" },
  greeting: { ru: "Привет! Как дела?", en: "Hi! How are you?", de: "Hallo! Wie geht’s?" },
  glad: { ru: "Здорово! Что ты делаешь сегодня?", en: "Great! What are you doing today?", de: "Super! Was machst du heute?" },
  sorry: { ru: "Жаль! Что случилось?", en: "Oh no! What happened?", de: "Schade! Was ist passiert?" },
  welcome: { ru: "Пожалуйста! Что ты любишь делать?", en: "You’re welcome! What do you like to do?", de: "Gern geschehen! Was machst du gern?" },
}
const lines: Line[] = [
  ...Object.values(practice),
  { ru: "Привет!", en: "Hi!", de: "Hallo!" },
  { ru: "Как дела?", en: "How are you?", de: "Wie geht’s?" },
  { ru: "Конечно!", en: "Of course!", de: "Natürlich!" },
  { ru: "Спасибо!", en: "Thank you!", de: "Danke!" },
  ...lessons.flatMap(spokenLines),
  ...rehearsals,
  done,
]
const key = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\d]+/gu, " ")
    .trim()
const translations = new Map(lines.map((line) => [key(line.ru), line]))
export function knownTranslation(reply: string, lang: Native) {
  const full = translations.get(key(reply))
  if (full) return full[lang]
  const parts = reply.match(/[^!?.]+[!?.]*/g)?.map((part) => translations.get(key(part))?.[lang])
  if (parts?.length && parts.every(Boolean)) return parts.join(" ")
}

const lead = "(?:(?:ну|да|спасибо|у меня|я|всё|все|тоже|также|очень|пока|сегодня) )*"
const well = new RegExp(`^${lead}(?:хорошо|отлично|нормально|неплохо|прекрасно|замечательно|супер|в порядке|ок|окей)(?: спасибо)?( а (?:как )?(?:ты|вы|у тебя|у вас)(?: как)?(?: дела)?)?$`, "u")
const unwell = new RegExp(`^${lead}(?:не очень(?: хорошо)?|не хорошо|нехорошо|плохо|так себе)(?: а (?:как )?(?:ты|вы|у тебя|у вас)(?: дела)?)?$`, "u")
/** Every chat starts like this, so the answer has to be right. `before` is what the teacher said last. */
export function smallTalk(input: string, before = "") {
  const text = key(input)
  if (/^(hi|hello|hallo|hey|привет|здравствуй|здравствуйте)$/.test(text)) return practice.greeting
  if (/^((привет )?как (у тебя )?дела|хорошо спасибо а у тебя)$/.test(text)) return practice.day
  if (/^(большое )?спасибо( большое| тебе)?$/.test(text)) return practice.welcome
  // "Хорошо" answers many questions, so it depends on this one.
  if (!/как (у тебя |твои )?дела$/.test(key(before))) return undefined
  const good = well.exec(text)
  if (good) return good[1] ? practice.day : practice.glad
  return unwell.test(text) ? practice.sorry : undefined
}
/**
 * The small model sometimes announces an answer ("Вот пример ответа") instead of giving one.
 * Returns what it said before that, or undefined without an announcement. Check every partial text, since sentences are read aloud at once.
 */
export function beforeAnnouncement(text: string) {
  const at = text.search(/вот (?:пример|ответ|перевод)|ответ на вопрос/iu)
  return at < 0 ? undefined : text.slice(0, at).replace(/[^.!?…]*$/u, "").trim()
}

// Mark recovery in the UI. Never send text to a cloud model to repair a reply.
export function practiceReply(input: string, teacher: Teacher, scene?: Lesson) {
  const text = key(input)
  const greeted = smallTalk(input)
  if (greeted) return greeted
  if (/как (тебя зовут|вас зовут)|your name|wie heißt du|wie heisst du/.test(text))
    return version(lessons.find((l) => l.id === "hello")!.lines[0], teacher)
  if (/как дела|как прошёл|how are you|wie geht/.test(text)) return practice.day
  if (/путешеств|travel|reis(e|en)/.test(text)) return practice.travel
  if (/ужин|abendessen|dinner/.test(text)) return practice.food
  for (const lesson of scene ? [scene] : lessons) {
    const i = lesson.lines.findIndex((line) => [line.ru, line.en, line.de].some((v) => key(v) === text))
    if (i !== -1 && lesson.lines[i + 1]) return version(lesson.lines[i + 1], teacher)
  }
  return practice.again
}

// The decoder revises the whole prefix when a token splits a UTF-8 character.
export function russianPrefix(raw: string) {
  const text = raw
    .normalize("NFC")
    .replaceAll("\u0301", "")
    .replace(/\uFFFD+$/u, "")
    .replaceAll("*", "")
    .replace(/^(?:Маша|Максим):\s*/iu, "")
    .trimStart()
  const valid = text.split(/[^ а-яё\d!?.,—–«»'"…-]/iu, 1)[0]
  const finished = valid.match(/^[^.!?]+[.!?]+(?:[^.!?]+[.!?]+)?/u)?.[0] ?? ""
  const end =
    valid !== text ||
    text.trim().split(/\s+/).length > 16 ||
    text.length > 150 ||
    /[.!?].+[.!?]/u.test(finished)
  const line = end ? finished : valid
  return { text: /[а-яё]/iu.test(line) && line.trim().split(/\s+/).length <= 16 ? line.trim() : "", end }
}

const greeting = /^\s*(?:(?:hi|hey|hello|good (?:morning|afternoon|evening|day))(?: there| again|,? my friend)?[!.,]+\s*)+/iu
/**
 * The model's English up to its first question, without a name tag and further paragraphs. It often says more than `most` sentences.
 * Then its question stays, because it keeps the chat going. If only one is allowed, both become one: "Good, what did you do?"
 * Where that gets too long for a beginner, the question alone is enough.
 */
export function englishReply(raw: string, most = 2, greeted = false) {
  const text = raw.replaceAll("*", "").replace(/^\s*(?:Masha|Maxim|Alex):\s*/iu, "").split("\n", 1)[0]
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

export function translatedText(raw: string) {
  const text = raw
    .replaceAll("*", "")
    .replace(/^.*(?:translation|Übersetzung).*?:\s*/iu, "")
    .trim()
    .replace(/^["„“«]|["“”»]$/gu, "")
    .trim()
  if (
    !/\p{Script=Latin}/u.test(text) ||
    /\p{Script=Cyrillic}|[<>\n\uFFFD]/u.test(text) ||
    /^(?:I(?:'m| am) sorry|I can(?:not|'t)|Hier ist|Here is|The translation)/i.test(text) ||
    text.length > 300
  )
    throw new Error("Unusable translation")
  return text
}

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
      if (line) {
        update(line.ru)
        return { reply: line.ru, practice: false, translations: { en: line.en, de: line.de } }
      }
      const greeted = smallTalk(input, history.at(-1)?.reply)
      if (greeted) {
        update(greeted.ru)
        return { reply: greeted.ru, practice: false, translations: { en: greeted.en, de: greeted.de } }
      }
      if (interpreter) {
        const reply = await this.interpreted(history, input, teacher, scene, signal, interpreter, learner, level)
        if (reply) {
          update(reply.reply)
          return reply
        }
      }
      const messages = context(
        instruction(teacher, scene, false, level),
        history,
        input,
        (m) => this.engine.encodePrompt(m).length,
      )
      let reply = ""
      let interrupted = false
      for await (const chunk of this.engine.generate(messages, { maxNewTokens: 64, signal })) {
        signal.throwIfAborted()
        const next = russianPrefix(chunk.text)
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
      if (!reply) {
        const line = practiceReply(input, teacher, scene)
        return { reply: line.ru, practice: true }
      }
      return { reply, practice: false }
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
      if (!/[а-яё]/iu.test(text)) return text
      const known = this.heard.get(text) ?? (await interpreter.english(text))
      this.heard.set(text, known)
      return known
    }
    const past = await Promise.all(
      history.filter((turn) => turn.complete).map(async (turn) => ({ ...turn, user: await english(turn.user), reply: turn.translations?.en ?? (await english(turn.reply)) })),
    )
    const said = await english(input)
    const messages = briefing(past, said, teacher, scene, level, (m) => this.engine.encodePrompt(m).length)
    const en = await this.ask(messages, signal, rules(level).sentences, past.length > 0)
    // The translator would garble a stray Russian answer.
    if (!en || /[а-яё]/iu.test(en)) return undefined
    const spoken = await interpreter.russian(en)
    const own = teacher === "anya" ? feminine1st(spoken) : spoken
    const full = learner === "f" ? feminine2nd(own) : own
    // A foreign name in Latin letters cannot be read aloud.
    const ru = (full.match(/[^.!?]+[.!?]*/gu) ?? []).filter((part) => !/\p{Script=Latin}/u.test(part)).join("").trim()
    return ru ? { reply: ru, practice: false, ...(ru === full.trim() ? { translations: { en } } : {}) } : undefined
  }

  /** What the learner could answer. The model plays the learner, and only the last exchange counts, not the topic before it. */
  suggest(turn: Turn, signal: AbortSignal, interpreter: Interpreter, level: Level): Promise<{ ru: string; en: string } | undefined> {
    return this.run(signal, async () => {
      const english = (text: string) => (/[а-яё]/iu.test(text) ? interpreter.english(text) : text)
      const [said, reply] = await Promise.all([english(turn.user), turn.translations?.en ?? english(turn.reply)])
      const en = usableAnswer(await this.ask(learnerPart(said, reply, level), signal), reply)
      const spoken = en && (await interpreter.russian(en))
      const ru = spoken && turn.teacher === "anya" ? feminine2nd(spoken) : spoken
      return en && ru && !/\p{Script=Latin}/u.test(ru) ? { ru, en } : undefined
    })
  }

  translate(reply: string, lang: Native, signal: AbortSignal) {
    return this.run(signal, async () => {
      const known = knownTranslation(reply, lang)
      if (known) return known
      const messages: Message[] = [
        {
          role: "system",
          content:
            lang === "en"
              ? "Translate Russian to English. Output only the translation."
              : "Übersetze Russisch ins Deutsche. Nur die Übersetzung.",
        },
        { role: "user", content: "Я люблю чай." },
        { role: "assistant", content: lang === "en" ? "I like tea." : "Ich mag Tee." },
        { role: "user", content: reply },
      ]
      let output = ""
      for await (const chunk of this.engine.generate(messages, { maxNewTokens: 80, signal })) {
        signal.throwIfAborted()
        output = chunk.text
      }
      return translatedText(output)
    })
  }

  dispose() {
    this.disposed = true
    return this.work.then(() => this.engine.dispose())
  }
}
