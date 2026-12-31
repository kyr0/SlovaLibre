import type { Phrase } from "./scene"
import { tokens } from "./token"

export type Line = Pick<Phrase, "ru" | "en" | "de">
const line = (ru: string, en: string, de: string): Line => ({ ru, en, de })

const sentences = (text: string) => text.match(/[^.!?…]+[.!?…]*/gu)?.filter((part) => /\p{L}/u.test(part)) ?? []
const plain = (text: string) => tokens(text).join(" ")

/** Small talk that comes up in every chat. The last sentence decides, after a full look at "Good. And you?". */
const usual: [RegExp, Line][] = [
  [
    // Nothing else may stand in between: "Отлично! Я люблю джаз. А ты?" asks about jazz.
    /^((привет|да|спасибо|у меня|я|всё|все|очень|тоже) )*(хорошо|отлично|нормально|неплохо|прекрасно|в порядке)( спасибо)? а (у тебя|у вас|ты|вы|как ты|как у тебя|как вы)$/u,
    line("У меня тоже всё хорошо.", "I’m fine too.", "Mir geht es auch gut."),
  ],
  [
    /(^| )как (у (тебя|вас) |твои |ваши |ты |вы )?(дела|поживаешь|поживаете|себя чувствуешь)( сегодня)?$/u,
    line("Хорошо, спасибо! А у тебя?", "Good, thanks! How about you?", "Gut, danke! Und bei dir?"),
  ],
]
/** At the start of a longer sentence "пока" means "yet" or "while". */
const farewell = /^((ну|хорошо|ладно) )?(пока([- ]пока)?$|(до свидания|до встречи|до завтра|до скорого|увидимся|спокойной ночи)( |$))/u
const goodbye = line("До встречи!", "See you!", "Bis bald!")
const closing: [RegExp, Line][] = [
  [/^(большое )?спасибо( большое| тебе| вам)?$/u, line("Пожалуйста!", "You’re welcome!", "Gern geschehen!")],
  [/^(?!(.* )?не ).*(?<![а-яё])(помогу|помочь|помощь)( |$)/u, line("Большое спасибо!", "Thank you very much!", "Vielen Dank!")],
]
/** They follow any statement. The chat model only repeats statements. */
const reactions = [
  line("Интересно! Расскажи ещё.", "Interesting! Tell me more.", "Interessant! Erzähl mehr."),
  line("Понятно. А что ещё?", "I see. What else?", "Verstehe. Und was noch?"),
  line("Правда? Расскажи ещё!", "Really? Tell me more!", "Wirklich? Erzähl mehr!"),
]
/** Fits any question, if no model can answer it. */
export const undecided = line(
  "Хороший вопрос! А ты как думаешь?",
  "Good question! What do you think?",
  "Gute Frage! Was denkst du?",
)

/**
 * The learner's next line, if it needs no model. It looks at the tutor's last message only,
 * so a new topic counts at once. `turn` varies the reactions. Questions of all other kinds return undefined.
 */
export function quickReply(reply: string, turn: number): Line | undefined {
  const whole = plain(reply)
  const known = usual.find(([pattern]) => pattern.test(whole))
  if (known) return known[1]
  const said = sentences(reply)
  const last = said.at(-1) ?? ""
  if (said.some((part) => !part.includes("?") && farewell.test(plain(part)))) return goodbye
  if (last.includes("?")) return undefined
  return closing.find(([pattern]) => pattern.test(plain(last)))?.[1] ?? reactions[turn % reactions.length]
}

/** One short sentence of the model's English, or nothing if it is too long or only repeats the tutor. */
export function usableAnswer(raw: string, reply: string) {
  const text = raw.replace(/^\s*Alex:\s*/iu, "").split("\n", 1)[0].trim()
  const [first = "", second = ""] = text.match(/(?:[^.!?]|\.\d)+[.!?]+/gu) ?? []
  const words = (text: string): string[] => text.toLowerCase().match(/[\p{L}\d']+/gu) ?? []
  // Asked about "your dog", the model sometimes answers about "your dog" as well.
  const asked = new Set(reply.toLowerCase().match(/\byour \p{L}+/gu))
  const answer = (first.split(/\s+/).length > 2 ? first : first + second)
    .trim()
    .replace(/\b([Yy])our \p{L}+/gu, (own, y: string) => (asked.has(own.toLowerCase()) ? (y === "Y" ? "My" : "my") + own.slice(4) : own))
  const said = words(answer)
  if (!said.length || said.length > 12 || said.includes("masha") || said.includes("alex")) return undefined
  const repeats = sentences(reply).some((part) => {
    const heard = new Set(words(part))
    return !part.includes("?") && said.every((word) => heard.has(word))
  })
  return repeats ? undefined : answer
}
