import type { Message } from "../../vendor/defuss-backplane/src/russian/providers"
import { lessons, spokenLines, type Lesson, type Native } from "../learning/content"
import { teachers, version, type Teacher } from "../learning/dialogue"
import { usableAnswer, type Line } from "../learning/followup"
import { answerTo, done, rehearsals } from "../learning/rehearsal"
import { MODEL, type Engine } from "./lfm"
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

const shots = (rows: [string, string][]): Message[] =>
  rows.flatMap(([user, assistant]) => [
    { role: "user", content: user },
    { role: "assistant", content: assistant },
  ])
/** The model knows English well and Russian badly. With an interpreter it speaks English. */
export function instruction(teacher: Teacher, scene?: Lesson, english = false): Message[] {
  const { en, ru } = teachers[teacher]
  if (english)
    return [
      {
        role: "system",
        content: `You are ${en}, a friendly ${teacher === "anya" ? "woman" : "man"} from Moscow. You talk with a friend in very easy English. Answer with one short sentence. Then ask one easy question about it.${scene ? ` The scene is: ${scene.en}.` : ""}`,
      },
      ...shots([
        ["Do you like music?", "Yes, I love music. What music do you like?"],
        ["I am ill.", "Oh no! Do you need help?"],
        ["I have a brother.", "How nice! What is his name?"],
        ["What are you reading?", "I am reading a good book. Do you like books?"],
        ["I want to buy a bike.", "Good idea! What color do you want?"],
      ]),
    ]
  return [
    {
      role: "system",
      content: `Ты ${ru}, ${teacher === "anya" ? "подруга" : "друг"} из Москвы. Отвечай только по-русски, одной короткой простой фразой.${scene ? ` Сцена: ${scene.ru}.` : ""}`,
    },
    ...shots([
      ["Ты любишь музыку?", "Да, я люблю музыку. А ты?"],
      ["Я сегодня много работаю.", "Понятно! Это трудно?"],
      ["Что ты пьёшь?", "Я пью чай."],
    ]),
  ]
}

/** Alex is the learner. The model answers questions well in this form, but it repeats statements. */
const answers = (
  [
    ["What do you do?", "What is your name?", "My name is Alex."],
    ["How are you?", "I am fine, thanks. And you?", "I am fine too, thank you."],
    ["It is warm today.", "I like summer. What about you?", "I like summer too."],
    ["I have a new job.", "That is great! Where do you work?", "I work in a small office."],
    ["I am angry.", "Oh no! Why are you angry?", "My bus was very late today."],
    ["I have a car.", "Nice! What color is your car?", "It is blue."],
    ["I have time today.", "Do you want to go to the park?", "Yes, I want to go to the park."],
    ["I have a cat.", "What is your cat's name?", "Her name is Luna."],
    ["I am tired.", "When do you get up?", "I get up at seven."],
  ] as const
).map(([said, reply, next]) => [`Alex: ${said}\nMasha: ${reply}`, next] as [string, string])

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

const practice = {
  again: { ru: "Скажи ещё раз, пожалуйста.", en: "Please say that again.", de: "Sag das bitte noch einmal." },
  day: {
    ru: "Хорошо, спасибо! А у тебя?",
    en: "Good, thanks! How about you?",
    de: "Gut, danke! Und bei dir?",
  },
  travel: { ru: "Куда ты хочешь поехать?", en: "Where do you want to go?", de: "Wohin möchtest du fahren?" },
  food: { ru: "Я хочу суп. А ты?", en: "I’d like soup. And you?", de: "Ich möchte Suppe. Und du?" },
  greeting: { ru: "Привет! Как дела?", en: "Hi! How are you?", de: "Hallo! Wie geht’s?" },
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

// Every chat starts like this, so the answer has to be right.
function smallTalk(input: string) {
  const text = key(input)
  if (/^(hi|hello|hallo|hey|привет|здравствуй|здравствуйте)$/.test(text)) return practice.greeting
  if (/^(привет )?как (у тебя )?дела$/.test(text)) return practice.day
  return undefined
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

/** At most two sentences of the model's English, without a name tag or markup. */
export function englishReply(raw: string) {
  const text = raw.replaceAll("*", "").replace(/^\s*(?:Masha|Maxim):\s*/iu, "").split("\n", 1)[0].trim()
  const [first = "", second = ""] = text.match(/[^.!?]+[.!?]+/gu) ?? []
  return { text: (first + second).trim(), end: !!second }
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

export class Tutor {
  private work = Promise.resolve()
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
  ) {
    return this.run(signal, async () => {
      // The small model loses the thread of a scene. As long as the learner follows it, the script answers.
      const line = scene && answerTo(scene, history, input)
      if (line) {
        update(line.ru)
        return { reply: line.ru, practice: false, translations: { en: line.en, de: line.de } }
      }
      const greeted = smallTalk(input)
      if (greeted) {
        update(greeted.ru)
        return { reply: greeted.ru, practice: false, translations: { en: greeted.en, de: greeted.de } }
      }
      if (interpreter) {
        const reply = await this.interpreted(history, input, teacher, scene, signal, interpreter)
        if (reply) update(reply.reply)
        if (reply) return reply
      }
      const messages = context(
        instruction(teacher, scene),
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

  private async interpreted(
    history: Turn[],
    input: string,
    teacher: Teacher,
    scene: Lesson | undefined,
    signal: AbortSignal,
    interpreter: Interpreter,
  ) {
    const english = (text: string) => (/[а-яё]/iu.test(text) ? interpreter.english(text) : text)
    // VERIFIED: Each of these turns may need two translations, and the small model loses the thread of longer talks.
    const recent = history.filter((turn) => turn.complete).slice(-4)
    const past = await Promise.all(
      recent.map(async (turn) => ({
        ...turn,
        user: await english(turn.user),
        reply: turn.translations?.en ?? (await english(turn.reply)),
      })),
    )
    const messages = context(
      instruction(teacher, scene, true),
      past,
      await english(input),
      (m) => this.engine.encodePrompt(m).length,
    )
    let said = englishReply("")
    for await (const chunk of this.engine.generate(messages, { maxNewTokens: 48, signal })) {
      signal.throwIfAborted()
      said = englishReply(chunk.text)
      if (said.end) break
    }
    if (said.end) this.engine.reset()
    if (!said.text) return undefined
    const { text } = russianPrefix(await interpreter.russian(said.text))
    return text ? { reply: text, practice: false, translations: { en: said.text } } : undefined
  }

  /** What the learner could answer to the tutor's question. Only the last exchange counts, not the topic before it. */
  suggest(turn: Turn, signal: AbortSignal, interpreter: Interpreter): Promise<{ ru: string; en: string } | undefined> {
    return this.run(signal, async () => {
      const english = (text: string) => (/[а-яё]/iu.test(text) ? interpreter.english(text) : text)
      const [said, reply] = await Promise.all([english(turn.user), turn.translations?.en ?? english(turn.reply)])
      const messages: Message[] = [
        {
          role: "system",
          content: "Continue the chat. Write what Alex says next: one short and very easy sentence that answers Masha.",
        },
        ...shots(answers),
        { role: "user", content: clean((said ? `Alex: ${said}\n` : "") + `Masha: ${reply}`) },
      ]
      let raw = ""
      for await (const chunk of this.engine.generate(messages, { maxNewTokens: 40, signal })) {
        signal.throwIfAborted()
        raw = chunk.text
      }
      const en = usableAnswer(raw, reply)
      const { text } = russianPrefix(en ? await interpreter.russian(en) : "")
      return en && text ? { ru: text[0].toUpperCase() + text.slice(1), en } : undefined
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
