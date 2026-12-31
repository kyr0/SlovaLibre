import { letterWords } from "../learning/alphabet"
import { picture, withGap, words as cards } from "../learning/content"
import { shuffle, typedMatches } from "../learning/practice"
import type { Native, Phrase } from "../learning/scene"
import { speechMatches, spokenForm } from "../learning/token"
import { bank, letters } from "./bank"
import type { Area, LevelId, Run } from "./results"

/** A text for the learner in both languages of the app. */
type Text = Record<Native, string>
export type Option = { ru: string } | Text
export type Question = {
  /** Its kind and its row in the bank. */
  id: string
  area: Area
  input: "choice" | "type" | "speak" | "order"
  how: Text
  /** Russian on the page. ___ is a gap, and `marked` is the word that the question is about. */
  ru?: string
  marked?: string
  /** The basic form of the missing word. */
  base?: string
  /** What the learner should say or write, in their own language, or what the Russian means. */
  meaning?: Text
  /** A question about a text. */
  ask?: Text
  /** The teacher reads this first. `hidden` keeps it off the page and the avatar. */
  audio?: string
  hidden?: boolean
  image?: string
  /** The first option is right. `places` is the order on the page. */
  options?: Option[]
  places?: number[]
  /** A speaker button would tell the answer. */
  mute?: boolean
  tiles?: string[]
  /** The answer as the result shows it. */
  solution: string | Text
  accepts: (answer: string, spoken: boolean) => boolean
}

const say = (en: string, de: string): Text => ({ en, de })
const rows = (text: string) => text.trim().split("\n").map((row) => row.split("|"))
const how = {
  choice: say("Choose the Russian translation", "Wähle die russische Übersetzung"),
  type: say("Write the missing word", "Schreib das fehlende Wort"),
  speak: say("Say the word or the whole sentence", "Sag das Wort oder den ganzen Satz"),
  read: say("What does the marked word mean?", "Was bedeutet das markierte Wort?"),
  meaning: say("What does this word mean?", "Was bedeutet dieses Wort?"),
  aloud: say("Read the word aloud", "Lies das Wort laut vor"),
  dictation: say("Listen and write the word", "Hör zu und schreib das Wort"),
  heard: say("Listen. What did you hear?", "Hör zu. Was hast du gehört?"),
  listen: say("Listen. What does the sentence mean?", "Hör zu. Was bedeutet der Satz?"),
  reply: say("Which reply fits?", "Welche Antwort passt?"),
  say: say("Answer in Russian", "Antworte auf Russisch"),
  gap: say("What fits the gap?", "Was passt in die Lücke?"),
  form: say("Write the word in the right form", "Schreib das Wort in der richtigen Form"),
  order: say("Put the words in the right order", "Bring die Wörter in die richtige Reihenfolge"),
  text: say("Read the text and answer the question", "Lies den Text und beantworte die Frage"),
  sound: say("How does this letter sound?", "Wie klingt dieser Buchstabe?"),
  first: say("Listen. Which letter does the word start with?", "Hör zu. Mit welchem Buchstaben beginnt das Wort?"),
  spell: say("Listen and build the word from the letters", "Hör zu und setz das Wort aus den Buchstaben zusammen"),
}

/** The first entry wins: a word of the alphabet has the clearest picture. */
const pictured = new Map<string, Phrase>()
for (const card of [...letterWords, ...cards]) if (!pictured.has(card.ru)) pictured.set(card.ru, card)
const imageOf = (ru: string) => {
  const card = pictured.get(ru)
  return card && picture(card).slice(1)
}

/** Polite words that change nothing about an answer. */
const extras = new Set(["а", "и", "ну", "вот", "да", "пожалуйста", "спасибо"])
/**
 * Compare an answer with a pattern of words in any order, because Russian word order is free.
 * (A word) may be left out, either~or stand for one word, and one pattern/another are both right.
 */
export function fits(patterns: string, answer: string) {
  return patterns.split("/").some((pattern) => {
    const said = spokenForm(answer)
    for (const part of pattern.split(" ").toSorted((a, b) => Number(a.startsWith("(")) - Number(b.startsWith("(")))) {
      const forms = part.replaceAll(/[()]/g, "").split("~").map((form) => spokenForm(form)[0])
      const at = said.findIndex((word) => forms.includes(word))
      if (at >= 0) said.splice(at, 1)
      else if (!part.startsWith("(")) return false
    }
    return said.every((word) => extras.has(word))
  })
}
/** Numbers between 0 and 1 that are the same for the same seed. */
export function seeded(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let mixed = Math.imul(state ^ (state >>> 15), state | 1)
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61)
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296
  }
}

type Draw = {
  /** Some rows of a list, in a random order. */
  some: (text: string, count: number) => string[][]
  mixed: <T>(list: T[]) => T[]
}
/** Fields for a question with options. The first one is right. */
const choose = (options: Option[], { mixed }: Draw) => ({
  input: "choice" as const,
  options,
  places: mixed(options.map((_, i) => i)),
  solution: "ru" in options[0] ? options[0].ru : options[0],
  accepts: (answer: string) => answer === "0",
})
/** Pairs of English and German. */
const pairs = (fields: string[]) => Array.from({ length: fields.length / 2 }, (_, i) => say(fields[i * 2], fields[i * 2 + 1]))
const russian = (texts: string[]) => texts.map((ru) => ({ ru }))
const bare = (text: string) => text.replace(/[.,!?]/g, "")

type Word = { ru: string; meaning: Text; sentence?: string }
/** The four ways to practice a word, one after the other as in Vocabulary. */
function wordQuestions(list: Word[], count: number, draw: Draw): Question[] {
  const mixed = draw.mixed(list)
  return mixed.slice(0, count).map((word, i): Question => {
    const { ru, meaning, sentence } = word
    const others = draw.mixed(list.filter((other) => other !== word)).slice(0, 3)
    const area = "words"
    // The words of level A0 have no sentence. Their questions are about reading and spelling.
    const cloze = sentence && withGap(sentence, ru)
    const right = (answer: string) => typedMatches(answer, ru, sentence)
    switch (i % 4) {
      case 0:
        return { id: "choice-" + ru, area, how: how.choice, meaning, image: imageOf(ru), mute: !sentence, ...choose(russian([word, ...others].map((entry) => entry.ru)), draw) }
      case 1:
        return sentence
          ? { id: "type-" + ru, area, input: "type", how: how.type, meaning, ru: cloze, solution: ru, accepts: right }
          : { id: "type-" + ru, area, input: "type", how: how.dictation, image: imageOf(ru), audio: ru, hidden: true, solution: ru, accepts: right }
      case 2:
        return {
          id: "speak-" + ru,
          area,
          input: "speak",
          ...(sentence ? { how: how.speak, meaning, ru: cloze } : { how: how.aloud, ru, mute: true }),
          solution: ru,
          accepts: (answer, spoken) => (spoken ? speechMatches(answer, ru, sentence) : right(answer)),
        }
      default:
        return { id: "read-" + ru, area, how: sentence ? how.read : how.meaning, ru: sentence ?? ru, marked: ru, ...choose([word, ...others].map((entry) => entry.meaning), draw) }
    }
  })
}
const replies = (text: string, count: number, draw: Draw) =>
  draw.some(text, count).map(([line, ...answers]): Question => ({ id: "reply-" + line, area: "dialogue", how: how.reply, ru: line, audio: line, ...choose(russian(answers), draw) }))

function letterQuestions(draw: Draw): Question[] {
  const words = letters.words.split(" ").map((ru): Word => ({ ru, meaning: say(pictured.get(ru)!.en, pictured.get(ru)!.de) }))
  return [
    ...wordQuestions(words, 8, draw),
    ...draw.some(letters.listen, 2).map((texts): Question => ({ id: "listen-" + texts[0], area: "dialogue", how: how.heard, audio: texts[0], hidden: true, mute: true, ...choose(russian(texts), draw) })),
    ...replies(letters.reply, 2, draw),
    ...draw.some(letters.sound, 3).map(([letter, ...sounds]): Question => ({ id: "sound-" + letter, area: "exercise", how: how.sound, ru: letter, mute: true, ...choose(pairs(sounds), draw) })),
    ...draw.some(letters.first, 3).map(([word, ...starts]): Question => ({ id: "first-" + word, area: "exercise", how: how.first, audio: word, hidden: true, image: imageOf(word), mute: true, ...choose(russian(starts), draw) })),
    ...draw.some(letters.spell.replaceAll(" ", "\n"), 2).map(([word]): Question => ({ id: "spell-" + word, area: "exercise", input: "order", how: how.spell, audio: word, hidden: true, image: imageOf(word), tiles: draw.mixed([...word]), solution: word, accepts: (answer) => answer.replaceAll(" ", "") === word })),
  ]
}
function sentenceQuestions(level: Exclude<LevelId, "A0">, draw: Draw): Question[] {
  const from = bank[level]
  const words = rows(from.words).map(([ru, en, de, sentence]): Word => ({ ru, meaning: say(en, de), sentence }))
  return [
    ...wordQuestions(words, 8, draw),
    ...draw.some(from.listen, 2).map(([text, ...meanings]): Question => ({ id: "listen-" + text, area: "dialogue", how: how.listen, audio: text, hidden: true, ...choose(pairs(meanings), draw) })),
    ...replies(from.reply, 2, draw),
    ...draw.some(from.say, 1).map(([line, en, de, solution, pattern]): Question => ({ id: "say-" + line, area: "dialogue", input: "speak", how: how.say, ru: line, audio: line, meaning: say(en, de), solution, accepts: (answer, spoken) => (spoken || !/\d/.test(answer)) && fits(pattern, answer) })),
    ...draw.some(from.gap, 2).map(([text, en, de]): Question => {
      const [gap, forms] = /\{(.*)\}/.exec(text)!
      return { id: "gap-" + text, area: "exercise", how: how.gap, ru: text.replace(gap, "___"), meaning: say(en, de), ...choose(russian(forms.split(",")), draw) }
    }),
    ...draw.some(from.form, 2).map(([text, base, en, de]): Question => {
      const [gap, forms] = /\{(.*)\}/.exec(text)!
      const right = forms.split("/")
      return { id: "form-" + text, area: "exercise", input: "type", how: how.form, ru: text.replace(gap, "___"), base, meaning: say(en, de), solution: right[0], accepts: (answer) => right.some((form) => typedMatches(answer, form, text.replace(gap, form))) }
    }),
    ...draw.some(from.order, 2).map(([texts, en, de]): Question => {
      const orders = texts.split("/")
      const tiles = bare(orders[0]).split(" ")
      // A capital letter would show which word comes first.
      tiles[0] = tiles[0].toLowerCase()
      return { id: "order-" + orders[0], area: "exercise", input: "order", how: how.order, meaning: say(en, de), tiles: draw.mixed(tiles), solution: orders[0], accepts: (answer) => orders.some((order) => speechMatches(answer, order)) }
    }),
    ...draw.some(from.text, 1).map(([text, en, de, ...answers]): Question => ({ id: "text-" + text, area: "exercise", how: how.text, ru: text, ask: say(en, de), ...choose(pairs(answers), draw) })),
  ]
}

/** The questions of a test. The same seed always gives the same ones. */
export function questionsOf(level: LevelId, seed: number): Question[] {
  const random = seeded(seed)
  const mixed = <T>(list: T[]) => shuffle([...list], random)
  const draw: Draw = { mixed, some: (text, count) => mixed(rows(text)).slice(0, count) }
  return level === "A0" ? letterQuestions(draw) : sentenceQuestions(level, draw)
}
/** The learner has no microphone at hand and writes instead. A word to read aloud becomes a dictation. */
export const inWriting = (question: Question): Question =>
  question.how === how.aloud
    ? { ...question, input: "type", how: how.dictation, ru: undefined, image: undefined, audio: question.ru, hidden: true }
    : { ...question, input: "type" }
/** Question `at` of a test as the learner answers it. */
export const asked = (questions: Question[], run: Run, at: number) => (run.written.includes(at) ? inWriting(questions[at]) : questions[at])
