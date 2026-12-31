type Exchange = [said: string, reply: string]
type Rules = {
  sentences: number
  instruction: string
  /** Said after each statement of the learner. With a longer chat behind it, the model otherwise only comments at A1. */
  nudge?: string
  /** Replies to a statement and to a question, and what the learner could answer. */
  examples?: { said?: Exchange[]; asked?: Exchange[]; learner: Exchange[] }
}
/**
 * How well the learner speaks, and what that means for the chat model: how many sentences it may say and one more instruction.
 * The instruction is Russian, as a friend would put it. The model still answers in the language of the conversation.
 * The small model does not know which words are easy, and it cannot count them. It copies how others speak, so A1 has examples.
 * They have to differ in topic and form. From examples that resemble each other it takes the content too.
 * At A2 examples made the teacher comment more and ask less, so only the suggested answers have some.
 */
export const levels = {
  A1: {
    sentences: 1,
    instruction: "Он учит русский всего три дня. Пиши только одно короткое предложение, простыми словами, в настоящем времени.",
    nudge: "Ask me about it.",
    examples: {
      said: [
        ["I like soup.", "Good, what soup do you like?"],
        ["I live in Rome.", "Nice, is Rome big?"],
        ["I am cold.", "Oh no, where are you?"],
        ["I learn English.", "Good, is English hard?"],
        ["I have a sister.", "Nice, how old is she?"],
        ["I worked a lot.", "Good, are you tired now?"],
        ["I have a cat.", "Nice, is the cat big?"],
      ],
      asked: [
        ["What do you drink?", "I drink tea, and you?"],
        ["Do you have a car?", "No, and you?"],
        ["Who are you?", "I am a friend, and you?"],
        ["What do you do now?", "I read a book, and you?"],
        ["Where is your cat?", "It is at home, and your cat?"],
      ],
      learner: [
        ["Good, do you like your work?", "Yes, I like my work."],
        ["I drink tea, and you?", "I drink coffee."],
        ["Nice, what is her name?", "Her name is Anna."],
        ["Where are you?", "I am at home."],
        ["You are a good friend.", "Thank you, you too!"],
      ],
    },
  },
  A2: {
    sentences: 2,
    instruction: "Он учит русский две недели. Пиши не больше двух коротких предложений, самыми простыми словами. Простое прошедшее и будущее время уже можно.",
    examples: {
      learner: [
        ["Good! What did you do there?", "I wrote a letter."],
        ["I ate soup. And what did you eat?", "I ate bread and cheese."],
        ["Great! Where will you go?", "I will go to the sea."],
        ["Do you like your work?", "Yes, I like it very much."],
      ],
    },
  },
  B1: {
    sentences: 2,
    instruction: "Он учит русский уже месяц. Пиши не больше двух предложений, иногда бери слова посложнее. Говори о настоящем, прошлом и будущем.",
  },
  B2: {
    sentences: 3,
    instruction: "Он учит русский уже три месяца. Пиши живо и подробно, до трёх предложений, с интересными словами и сложной грамматикой.",
  },
} satisfies Record<string, Rules>
export type Level = keyof typeof levels
export const rules = (level: Level): Rules => levels[level]
export const readLevel = (stored: string | null): Level => (stored !== null && Object.hasOwn(levels, stored) ? (stored as Level) : "A1")
