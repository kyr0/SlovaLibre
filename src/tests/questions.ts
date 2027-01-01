import { course } from "../courses/chosen"
import { letterWords } from "../learning/alphabet"
import { picture, withGap, words as cards } from "../learning/content"
import { isRight, shuffle, typedMatches } from "../learning/practice"
import type { Phrase } from "../learning/scene"
import { speechMatches, spokenForm, target } from "../learning/token"
import type { Key, Told } from "../i18n"
import type { Area, LevelId, Run } from "./results"

const { letters, levels } = course.bank
/** A text for the learner, in English. told() has it in their language. */
export type Text = { say: Told }
/** An answer in the language of the course or in the one of the learner. */
export type Option = { text: string } | Text
export type Question = {
  /** Its kind and its row in the bank. */
  id: string
  area: Area
  input: "choice" | "type" | "speak" | "order"
  how: Text
  /** The language of the course on the page. ___ is a gap, and `marked` is the word that the question is about. */
  text?: string
  marked?: string
  /** The basic form of the missing word. */
  base?: string
  /** What the learner should say or write, in their own language, or what the text means. */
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

const say = (text: Told): Text => ({ say: text })
const task = (text: Key) => say(text)
const rows = (text: string) => text.trim().split("\n").map((row) => row.split("|"))
const how = {
  choice: task("Choose the translation"),
  type: task("Write the missing word"),
  speak: task("Say the word or the whole sentence"),
  read: task("What does the marked word mean?"),
  meaning: task("What does this word mean?"),
  aloud: task("Read the word aloud"),
  dictation: task("Listen and write the word"),
  heard: task("Listen. What did you hear?"),
  listen: task("Listen. What does the sentence mean?"),
  reply: task("Which reply fits?"),
  say: task("Answer {in}"),
  gap: task("What fits the gap?"),
  form: task("Write the word in the right form"),
  order: task("Put the words in the right order"),
  text: task("Read the text and answer the question"),
  sound: task("How does this letter sound?"),
  first: task("Listen. Which letter does the word start with?"),
  spell: task("Listen and build the word from the letters"),
}

/** The first entry wins: a word of the alphabet has the clearest picture. */
const pictured = new Map<string, Phrase>()
for (const card of [...letterWords, ...cards]) for (const text of [card.text, target.headword(card.text)]) if (!pictured.has(text)) pictured.set(text, card)
const imageOf = (word: string) => {
  const card = pictured.get(word)
  return card && picture(card).slice(1)
}

/** Polite words that change nothing about an answer. */
const extras = new Set(course.bank.extras.split(" "))
/**
 * Compare an answer with a pattern of words in any order, because the word order is free.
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
  solution: "text" in options[0] ? options[0].text : options[0],
  accepts: (answer: string) => answer === "0",
})
const texts = (options: string[]) => options.map((text) => ({ text }))
const bare = (text: string) => text.replace(/[.,!?]/g, "")

type Word = { text: string; meaning: Text; sentence?: string }
/** The four ways to practice a word, one after the other as in Vocabulary. */
function wordQuestions(list: Word[], count: number, draw: Draw): Question[] {
  const mixed = draw.mixed(list)
  return mixed.slice(0, count).map((word, i): Question => {
    const { text, meaning, sentence } = word
    const others = draw.mixed(list.filter((other) => other !== word)).slice(0, 3)
    const area = "words"
    // The words of level A0 have no sentence. Their questions are about reading and spelling.
    const cloze = sentence && withGap(sentence, text)
    // The sentence may have another article than the card.
    const right = (answer: string) => typedMatches(answer, text, sentence) || (!!sentence && typedMatches(answer, target.headword(text)))
    switch (i % 4) {
      case 0:
        return { id: "choice-" + text, area, how: how.choice, meaning, image: imageOf(text), mute: !sentence, ...choose(texts([word, ...others].map((entry) => entry.text)), draw) }
      case 1:
        return sentence
          ? { id: "type-" + text, area, input: "type", how: how.type, meaning, text: cloze, solution: text, accepts: right }
          : { id: "type-" + text, area, input: "type", how: how.dictation, image: imageOf(text), audio: text, hidden: true, solution: text, accepts: right }
      case 2:
        return {
          id: "speak-" + text,
          area,
          input: "speak",
          ...(sentence ? { how: how.speak, meaning, text: cloze } : { how: how.aloud, text, mute: true }),
          solution: text,
          accepts: (answer, spoken) => (spoken ? isRight("speak", answer, text, sentence) : right(answer)),
        }
      default:
        return { id: "read-" + text, area, how: sentence ? how.read : how.meaning, text: sentence ?? text, marked: text, ...choose([word, ...others].map((entry) => entry.meaning), draw) }
    }
  })
}
const replies = (text: string, count: number, draw: Draw) =>
  draw.some(text, count).map(([line, ...answers]): Question => ({ id: "reply-" + line, area: "dialogue", how: how.reply, text: line, audio: line, ...choose(texts(answers), draw) }))

function letterQuestions(draw: Draw): Question[] {
  const words = letters.words.split(" ").map((text): Word => ({ text, meaning: say(pictured.get(text)!.key ?? text) }))
  return [
    ...wordQuestions(words, 8, draw),
    ...draw.some(letters.listen, 2).map((heard): Question => ({ id: "listen-" + heard[0], area: "dialogue", how: how.heard, audio: heard[0], hidden: true, mute: true, ...choose(texts(heard), draw) })),
    ...replies(letters.reply, 2, draw),
    ...draw.some(letters.sound, 3).map(([letter, ...sounds]): Question => ({ id: "sound-" + letter, area: "exercise", how: how.sound, text: letter, mute: true, ...choose(sounds.map(say), draw) })),
    ...draw.some(letters.first, 3).map(([word, ...starts]): Question => ({ id: "first-" + word, area: "exercise", how: how.first, audio: word, hidden: true, image: imageOf(word), mute: true, ...choose(texts(starts), draw) })),
    ...draw.some(letters.spell.replaceAll(" ", "\n"), 2).map(([word]): Question => ({ id: "spell-" + word, area: "exercise", input: "order", how: how.spell, audio: word, hidden: true, image: imageOf(word), tiles: draw.mixed([...word]), solution: word, accepts: (answer) => answer.replaceAll(" ", "") === word })),
  ]
}
function sentenceQuestions(level: Exclude<LevelId, "A0">, draw: Draw): Question[] {
  const from = levels[level]
  const words = rows(from.words).map(([text, meaning, sentence]): Word => ({ text, meaning: say(meaning), sentence }))
  return [
    ...wordQuestions(words, 8, draw),
    ...draw.some(from.listen, 2).map(([text, ...meanings]): Question => ({ id: "listen-" + text, area: "dialogue", how: how.listen, audio: text, hidden: true, ...choose(meanings.map(say), draw) })),
    ...replies(from.reply, 2, draw),
    ...draw.some(from.say, 1).map(([line, meaning, solution, pattern]): Question => ({ id: "say-" + line, area: "dialogue", input: "speak", how: how.say, text: line, audio: line, meaning: say(meaning), solution, accepts: (answer, spoken) => (spoken || !/\d/.test(answer)) && fits(pattern, answer) })),
    ...draw.some(from.gap, 2).map(([text, meaning]): Question => {
      const [gap, forms] = /\{(.*)\}/.exec(text)!
      return { id: "gap-" + text, area: "exercise", how: how.gap, text: text.replace(gap, "___"), meaning: say(meaning), ...choose(texts(forms.split(",")), draw) }
    }),
    ...draw.some(from.form, 2).map(([text, base, meaning]): Question => {
      const [gap, forms] = /\{(.*)\}/.exec(text)!
      const right = forms.split("/")
      return { id: "form-" + text, area: "exercise", input: "type", how: how.form, text: text.replace(gap, "___"), base, meaning: say(meaning), solution: right[0], accepts: (answer) => right.some((form) => typedMatches(answer, form, text.replace(gap, form))) }
    }),
    ...draw.some(from.order, 2).map(([right, meaning]): Question => {
      const orders = right.split("/")
      const tiles = bare(orders[0]).split(" ")
      // A capital letter would show which word comes first.
      tiles[0] = target.inside(tiles[0])
      return { id: "order-" + orders[0], area: "exercise", input: "order", how: how.order, meaning: say(meaning), tiles: draw.mixed(tiles), solution: orders[0], accepts: (answer) => orders.some((order) => speechMatches(answer, order)) }
    }),
    ...draw.some(from.text, 1).map(([text, ask, ...answers]): Question => ({ id: "text-" + text, area: "exercise", how: how.text, text, ask: say(ask), ...choose(answers.map(say), draw) })),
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
    ? { ...question, input: "type", how: how.dictation, text: undefined, image: undefined, audio: question.text, hidden: true }
    : { ...question, input: "type" }
/** Question `at` of a test as the learner answers it. */
export const asked = (questions: Question[], run: Run, at: number) => (run.written.includes(at) ? inWriting(questions[at]) : questions[at])
