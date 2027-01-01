import type { Exchange } from "../courses/types"

type Rules = {
  sentences: number
  /** What a learner of this level could answer, for the suggested answers. */
  learner?: Exchange[]
}
/** How well the learner speaks: how many sentences the chat model may say. The course adds an instruction in words. */
export const levels = {
  A1: {
    sentences: 2,
    learner: [
      ["Good, do you like your work?", "Yes, I like my work."],
      ["I drink tea, and you?", "I drink coffee."],
      ["Nice, what is her name?", "Her name is Anna."],
      ["Where are you?", "I am at home."],
      ["You are a good friend.", "Thank you, you too!"],
    ],
  },
  A2: {
    sentences: 2,
    learner: [
      ["Good! What did you do there?", "I wrote a letter."],
      ["I ate soup. And what did you eat?", "I ate bread and cheese."],
      ["Great! Where will you go?", "I will go to the sea."],
      ["Do you like your work?", "Yes, I like it very much."],
    ],
  },
  B1: {
    sentences: 2,
  },
  B2: {
    sentences: 3,
  },
} satisfies Record<string, Rules>
export type Level = keyof typeof levels
export const rules = (level: Level): Rules => levels[level]
export const readLevel = (stored: string | null): Level => (stored !== null && Object.hasOwn(levels, stored) ? (stored as Level) : "A1")
