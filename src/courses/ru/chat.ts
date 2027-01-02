import type { Level } from "../../learning/level"
import type { Idioms } from "../../learning/idioms"
import type { Chat } from "../types"

const how = "(?:а (?:как )?(?:ты|вы|у тебя|у вас)(?: как)?(?: дела)?)"
const lead = "(?:(?:ну|да|спасибо|у меня|я|всё|все|тоже|также|очень|пока|сегодня) )*"
const good = "(?:хорошо|отлично|нормально|неплохо|прекрасно|замечательно|супер|в порядке|ок|окей)(?: спасибо)?"

const yours: Record<string, string> = { "": "твой", а: "твоя", е: "твоё", и: "твои", у: "твою", его: "твоего", ему: "твоему", ей: "твоей", им: "твоим", ем: "твоём", их: "твоих", ими: "твоими" }
/** English texts in which "все" means people or several things. */
const several = /\bevery(?:one|body)\b|\b(?:we|you|they|us|them)(?:'re| are| were)? all\b|\ball (?:of (?!it\b|this\b|that\b)|my |your |his |her |its |our |their |the |these |those |us\b|you\b|people\b|children\b|men\b|women\b|\p{L}+s\b)/iu
/** "Всё" keeps its dots. Translators write "Все хорошо", and the voice then says "everybody is fine". */
const dotted = (text: string, english: string) =>
  text.replace(several.test(english.replaceAll("’", "'")) ? /(?<!\p{L})(в)се(?= (?:время|равно|ещё|еще)(?!\p{L})|-таки)/giu : /(?<!\p{L})(в)се(?!\p{L})/giu, "$1сё")
/** "Ваше" may remain, although the sentence says "ты". */
export const informal = (text: string, english?: string) =>
  (english ? dotted(text, english) : text).replace(/(з)дравствуйте/giu, (_, first: string) => (first === "З" ? "Привет" : "привет")).replace(/(?<![а-яё])(в)аш(его|ему|ими|ей|им|ем|их|а|е|и|у|)(?![а-яё])/giu, (_, first: string, end: string) => (first === "В" ? yours[end.toLowerCase()].replace("т", "Т") : yours[end.toLowerCase()]))

/** Any letter that is not Latin. */
const foreign = /(?=\p{L})\P{Script=Latin}/u

const levels: Record<Level, string> = {
  A1: "Он учит русский всего три дня. Пиши только одно короткое предложение, простыми словами, в настоящем времени.",
  A2: "Он учит русский две недели. Пиши не больше двух коротких предложений, самыми простыми словами. Простое прошедшее и будущее время уже можно.",
  B1: "Он учит русский уже месяц. Пиши не больше двух предложений, иногда бери слова посложнее. Говори о настоящем, прошлом и будущем.",
  B2: "Он учит русский уже три месяца. Пиши живо и подробно, до трёх предложений, с интересными словами и сложной грамматикой.",
}

const idioms: Idioms = {
  well: "А у тебя?",
  day: "А у тебя?",
  hello: "Как дела?",
  you: "А ты?",
  mind: "О чём ты думаешь?",
  welcome: "Пожалуйста!",
  glad: "Приятно слышать!",
  met: "Очень приятно!",
  metToo: "Мне тоже очень приятно!",
}

export const chat: Chat = {
  system: ({ name }, gender, level, scene) =>
    `Ты ${name}, ${gender === "f" ? "подруга" : "друг"} из Москвы. Отвечай только по-русски. ${levels[level]}${scene ? ` Сцена: ${scene}.` : ""}`,
  examples: [
    ["Ты любишь музыку?", "Да, я люблю музыку. А ты?"],
    ["Я сегодня много работаю.", "Понятно! Это трудно?"],
    ["Что ты пьёшь?", "Я пью чай."],
  ],
  translate: {
    en: { instruction: "Translate Russian to English. Output only the translation.", example: ["Я люблю чай.", "I like tea."], foreign },
    de: { instruction: "Übersetze Russisch ins Deutsche. Nur die Übersetzung.", example: ["Я люблю чай.", "Ich mag Tee."], foreign },
  },
  greetings: [
    [/^(hi|hello|hallo|hey|привет|здравствуй|здравствуйте)$/, "talk-greeting"],
    [/^((привет )?как (у тебя )?дела|хорошо спасибо а у тебя)$/, "talk-day"],
    [/^(большое )?спасибо( большое| тебе)?$/, "talk-welcome"],
  ],
  // "Хорошо" answers many questions, so it depends on this one.
  asksHow: /как (у тебя |твои )?дела$/,
  feelings: [
    [new RegExp(`^${lead}${good} ${how}$`, "u"), "talk-day"],
    [new RegExp(`^${lead}${good}$`, "u"), "talk-glad"],
    [new RegExp(`^${lead}(?:не очень(?: хорошо)?|не хорошо|нехорошо|плохо|так себе)(?: ${how})?$`, "u"), "talk-sorry"],
  ],
  topics: [
    [/как (тебя зовут|вас зовут)|your name|wie heißt du|wie heisst du/, "hello-l0"],
    [/как дела|как прошёл|how are you|wie geht/, "talk-day"],
    [/путешеств|travel|reis(e|en)/, "talk-travel"],
    [/ужин|abendessen|dinner/, "talk-food"],
  ],
  again: "talk-again",
  answers: {
    whole: [
      // Nothing else may stand in between: "Отлично! Я люблю джаз. А ты?" asks about jazz.
      [/^((привет|да|спасибо|у меня|я|всё|все|очень|тоже) )*(хорошо|отлично|нормально|неплохо|прекрасно|в порядке)( спасибо)? а (у тебя|у вас|ты|вы|как ты|как у тебя|как вы)$/u, "reply-fine"],
      [/(^| )как (у (тебя|вас) |твои |ваши |ты |вы )?(дела|поживаешь|поживаете|себя чувствуешь)( сегодня)?$/u, "reply-good"],
    ],
    // At the start of a longer sentence "пока" means "yet" or "while".
    farewell: [[/^((ну|хорошо|ладно) )?(пока([- ]пока)?$|(до свидания|до встречи|до завтра|до скорого|увидимся|спокойной ночи)( |$))/u, "reply-bye"]],
    last: [
      [/^(большое )?спасибо( большое| тебе| вам)?$/u, "reply-welcome"],
      [/^(?!(.* )?не ).*(?<![а-яё])(помогу|помочь|помощь)( |$)/u, "reply-thanks"],
    ],
    statement: ["reply-interesting", "reply-see", "reply-really"],
    question: "reply-undecided",
  },
  announcement: /вот (?:пример|ответ|перевод)|ответ на вопрос/iu,
  foreign: /[^ а-яё\d!?.,—–«»'"…-]/iu,
  // A foreign name in Latin letters cannot be read aloud.
  unreadable: /\p{Script=Latin}/u,
  friendly: { hint: "My dear friend, ", lead: /^(?:(?:Мой )?дорогой друг|дорогой мой(?: друг)?)[,!.]?\s*/iu, informal, idioms },
}
