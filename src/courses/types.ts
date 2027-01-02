import type { Analyzer } from "defuss-lexicalsearch"
import type { Gender } from "../dialogues/script"
import type { Part, Text } from "../exercises/sheet"
import type { Language, Native } from "../languages"
import type { Idioms } from "../learning/idioms"
import type { Level } from "../learning/level"

/** How the language of a course works. Nothing outside the course looks at its letters. */
export type Target = {
  /** The text cut up: every second part is a word, the others stand between them. A word with a hyphen stays whole. */
  split(text: string): string[]
  /** Whether a text has letters of this language. */
  knows(text: string): boolean
  /** The name of a word in storage and in the file names of the pictures. It never changes. */
  wordId(word: string): string
  /** The word of a card without the article that belongs to it, as a sentence has it. Elsewhere the text stays as it is. */
  headword(text: string): string
  /** In lower case and without marks for the stress. */
  plain(text: string): string
  /** The same, and spellings that count as one are alike, such as ё and е. */
  loose(text: string): string
  /** Number words become digits, as recognizers write them. */
  inDigits(words: string[]): string[]
  /** How a word sounds. Words that sound the same have the same result. */
  sound(word: string): string
  /** The same, with sounds alike that recognizers and learners mix up. */
  rough(word: string): string
  /** What a voice reads for single letters. Other texts stay as they are. */
  spelled(text: string): string
  /** The text before a gap without the small word that belongs to the gap. */
  beforeGap(text: string): string
  /** The first word of a sentence as it stands inside one. */
  inside(word: string): string
  /** A translated sentence as a woman says it about herself, and as one says it to a woman. */
  byWoman(text: string): string
  toWoman(text: string): string
}

export type Tutor = {
  /** Their name in storage, on buttons and in the names of their own lines. */
  id: string
  /** In the language of the course. Its translations stand with the other words. */
  name: string
  /** The model and the portrait in avatar/. */
  files: string
  /** Higher teeth in metres, a lower camera in pixels, and a smile that the model lacks. */
  look: { teeth: number; lower: number; warmth: number }
  /** What the chat model hears about them, in English. */
  about: string
}

/** Rows of words that no dialogue teaches, each with the sign for its picture. */
export type Cards = { entries: string; pictures?: string; scenes?: string }
/** The meaning of single words under a text, in one language. */
export type Notes = {
  /** What an ambiguous word usually means, and what else it means in which lines. */
  senses: Record<string, [usual: string, inLines?: Record<string, string>]>
  /** Two words that mean something else together. `…` at the end asks for a third one. */
  idioms: Record<string, string>
  /** Short words that a dictionary explains badly. */
  everyday: string
}

export type Exchange = [said: string, reply: string]
/** The first pattern that fits decides. The answers are names of lines in dialogues/. */
export type Replies = [pattern: RegExp, line: string][]
export type Chat = {
  /** For a browser without a translator: the instruction, and examples if the model hardly speaks the language. */
  system(tutor: Tutor, gender: Gender, level: Level, scene?: string): string
  examples: Exchange[]
  /** A greeting at the start of an answer. The model likes to say hello again in the middle of a chat. */
  hello?: RegExp
  /** The model speaks this language itself, so long answers make sense without a translator too. */
  fluent?: boolean
  /** How the model is asked to translate, with an example and letters that no translation has. */
  translate: Partial<Record<Native, { instruction: string; example: Exchange; foreign: RegExp }>>
  /** What the teacher answers to greetings and thanks. */
  greetings: Replies
  /** The teacher asked how the learner is. Then these answers count. Only a model that hardly speaks the language needs them. */
  asksHow?: RegExp
  feelings?: Replies
  /** What the teacher says about a few topics when the model has no answer, and what fits everywhere. */
  topics: Replies
  again: string
  /** What the learner can answer: to a whole message, to a farewell, to its last sentence, to a statement and to a question. */
  answers: { whole: Replies; farewell: Replies; last: Replies; statement: string[]; question: string }
  /** The small model sometimes announces an answer. */
  announcement: RegExp
  /** Signs that end a sentence of this language, and letters that its voice cannot read. */
  foreign: RegExp
  unreadable: RegExp
  /** The translator of the browser mixes "ты" and "вы". The hint tells it that friends talk. `lead` is what it makes of the hint. `informal` corrects the translation of the text `english`. `idioms` are ready, see learning/idioms.ts. */
  friendly?: { hint: string; lead: RegExp; idioms: Idioms; informal(text: string, english?: string): string }
}

export type SheetId = "numbers" | "clock" | "prices"
export type Rows = Record<"words" | "listen" | "reply" | "say" | "gap" | "form" | "order" | "text", string>
/** The questions of the tests. */
export type Bank = {
  letters: Record<"words" | "listen" | "reply" | "sound" | "first" | "spell", string>
  levels: Record<Level, Rows>
  /** Polite words that change nothing about an answer. */
  extras: string
}
/** One language to learn. All of it is data. The modules in learning/ turn it into cards, tables and questions. */
export type Course = {
  language: Language
  target: Target
  /** A woman and a man. */
  tutors: Record<Gender, Tutor>
  /** Lines of the dialogues that differ in this course, such as the one that names its language: the name of the line and its text in each language. */
  changes?: Record<string, Record<Language, string>>
  /** Words to learn with each dialogue. */
  highlights: string
  lexicon: Cards[]
  /** Every card has a drawing of its own. Otherwise words with the same sign share one. */
  ownPictures?: true
  /** The symbol of the prices. */
  currency: "RussianRuble" | "Euro" | "DollarSign"
  firstWords: [group: string, rows: string][]
  letters: string
  rules: string
  tables: Record<SheetId, string>
  bank: Bank
  chat: Chat
  /** The keys in rows, in small letters. ⌫ erases. */
  keyboard: string[]
  /** In an empty text field: "In Russian…" in the language itself. */
  placeholder: string
  /** The same for a word whose article has to be written too. */
  withArticle?: string
  /** The card whose picture celebrates a passed test. */
  winner: string
  /** For the pictures of a sentence: how to find the stem of a word, and words such as "and" or "not" whose pictures would hide the others. */
  search: { analyzer: Analyzer; silent: ReadonlySet<string> }
  /** The worksheets load with the first visit of their view. */
  sheets(): Promise<{ title: Text; parts: Part[] }>
  /** What the texts of the course mean. The explanations are written in one language, whose file only has the meanings. Every other file has both. */
  told: Partial<Record<Native, () => Promise<{ default: Record<string, string> }>>>
  notes: Partial<Record<Native, () => Promise<{ default: Notes }>>>
}
