import type { Level } from "../learning/level"
import type { Tutor } from "./types"

/** What a level means for the chat model when it writes English. */
const write: Record<Level, string> = {
  A1: "one short sentence with very easy words",
  A2: "one or two short sentences with easy words",
  B1: "two short sentences, as in a text message",
  B2: "two or three sentences, as in a text message to a friend",
}
/**
 * All that the model hears before the chat itself, in English.
 * VERIFIED: No order may stand beside the messages of the learner. An earlier version had sample dialogues, a hidden "Ask me about it."
 * after each statement and the order to end with a question. With them "How was your day?" got the answer "Your day was good".
 * Without "Say I" some tutors spoke about themselves by name ("Masha is tired."). Without the sentence about questions they repeated
 * what the learner had said. The learner is "me": called "your friend", they became a third person, and the tutor asked about "your friend's day".
 * Hobbies for the tutor made answers worse. The model then spoke about coffee in every second answer and said "I'm just a cat".
 */
export const persona = (name: string, { about }: Tutor, level: Level, scene?: string) =>
  `Your name is ${name}. You are ${about}. You are chatting with me. Say "I" about yourself and "you" about me. Answer my questions, and ask about what I tell you. When I say hello, say hello and ask how I am.${scene ? ` The scene is: ${scene}.` : ""} Write ${write[level]}.`
